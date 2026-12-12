<?php
/**
 * Enquiry endpoint for the React site.
 * Receives JSON from src/lib/submitEnquiry.ts and delivers it through the
 * existing PHPMailer/SMTP setup (mailer.php + config.php).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(bool $status, string $message, int $code = 200): void {
    http_response_code($code);
    echo json_encode(['status' => $status, 'message' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Invalid request method.', 405);
}

// --- Rate limit: max 6 submissions per IP per 15 minutes --------------------
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
if (!filter_var($ip, FILTER_VALIDATE_IP)) {
    $ip = '0.0.0.0';
}
$rateFile = sys_get_temp_dir() . '/iwn_rate_' . md5($ip) . '.json';
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = json_decode((string)@file_get_contents($rateFile), true) ?: [];
}
$hits = array_values(array_filter($hits, fn ($t) => is_int($t) && $now - $t < 900));
if (count($hits) >= 6) {
    respond(false, 'Too many submissions from this connection. Please try again in a few minutes or call 0800 003 3000.', 429);
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

// --- Parse and validate the payload -----------------------------------------
$raw = (string)file_get_contents('php://input', false, null, 0, 65537);
if (strlen($raw) > 65536) {
    respond(false, 'Submission too large.', 413);
}
$input = json_decode($raw, true);
if (!is_array($input)) {
    $input = $_POST;
}
if (!is_array($input) || !$input) {
    respond(false, 'Invalid submission.', 400);
}

// Honeypot: real visitors never fill this hidden field; pretend success.
if (!empty($input['website_url'])) {
    respond(true, 'Your request has been received.');
}

// --- reCAPTCHA (same key as the legacy iworld site) ---------------------------
$captchaToken = isset($input['g-recaptcha-response']) && is_string($input['g-recaptcha-response'])
    ? trim($input['g-recaptcha-response'])
    : '';
unset($input['g-recaptcha-response']);
if ($captchaToken === '') {
    respond(false, 'Security verification required. Please complete the captcha and try again.', 422);
}
$verifyUrl = 'https://www.google.com/recaptcha/api/siteverify?' . http_build_query([
    'secret' => '6LfqtsAsAAAAAOQjyONu0V38RORZ_GfUn7-8pfij',
    'response' => $captchaToken,
    'remoteip' => $ip,
]);
$ch = curl_init($verifyUrl);
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
$verifyRaw = curl_exec($ch);
curl_close($ch);
$verifyData = is_string($verifyRaw) ? json_decode($verifyRaw, true) : null;
if (!is_array($verifyData) || ($verifyData['success'] ?? false) !== true) {
    respond(false, 'Security verification failed. Please try again.', 422);
}

$fields = [];
foreach ($input as $key => $value) {
    if (!is_string($value) || !is_string($key)) {
        continue;
    }
    $key = trim(preg_replace('/[^a-z0-9_ ]/i', '', $key));
    $value = trim($value);
    if ($key === '' || $value === '' || $key === 'website_url') {
        continue;
    }
    if (strlen($value) > 2000) {
        $value = substr($value, 0, 2000) . '…';
    }
    $fields[ucwords(str_replace('_', ' ', $key))] = $value;
}
if (count($fields) < 2) {
    respond(false, 'Please complete the form and try again.', 422);
}
foreach ($fields as $value) {
    if (preg_match_all('/[\w.+-]+@[\w-]+\.[\w.-]+/', $value, $matches)) {
        foreach ($matches[0] as $email) {
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                respond(false, 'Please check the email address you entered.', 422);
            }
        }
    }
}
if (isset($fields['Email']) && !filter_var($fields['Email'], FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please check the email address you entered.', 422);
}

$form = $fields['Form'] ?? 'Website Enquiry';
unset($fields['Form']);
$form = trim(preg_replace('/[^A-Za-z0-9 &\-™®.\/]/u', '', $form)) ?: 'Website Enquiry';

// --- Recipient routing -------------------------------------------------------
// Change inboxes here. `default` catches every form without its own entry.
$routes = [
    'EdgeFiber' => [
        'to' => 'sales@iworldnetworks.net',
        'cc' => ['lukmon.obasa@iworldnetworks.net', 'reformer.ejembi@iworldnetworks.net'],
    ],
    'Google Cloud' => [
        'to' => 'sales@iworldnetworks.net',
        'cc' => ['kolade.adegelu@iworldnetworks.net'],
    ],
    'Ijapo Estate EdgeFiber Trial' => [
        'to' => 'ruth.suleimon@iworldnetworks.net',
        'cc' => ['lukmon.obasa@iworldnetworks.net', 'reformer.ejembi@iworldnetworks.net'],
    ],
    'default' => [
        'to' => 'sales@iworldnetworks.net',
        'cc' => ['reformer.ejembi@iworldnetworks.net'],
    ],
];
$route = $routes[$form] ?? $routes['default'];

// --- Send --------------------------------------------------------------------
require __DIR__ . '/mailer.php';

$subject = 'Website Enquiry: ' . $form;
$body = [];
foreach ($fields as $label => $value) {
    $body[] = ['label' => htmlspecialchars($label), 'value' => nl2br(htmlspecialchars($value))];
}
$body[] = ['label' => 'Submitted', 'value' => htmlspecialchars(date('c') . ' from ' . $ip)];
if (!empty($_SERVER['HTTP_REFERER'])) {
    $body[] = ['label' => 'Page', 'value' => htmlspecialchars((string)$_SERVER['HTTP_REFERER'])];
}

$result = sendMail($route['to'], $route['cc'], $subject, mailbody($subject, $body));
if ($result === 'success') {
    respond(true, 'Your request has been received. An agent will reach out to you shortly.');
}
error_log(date('c') . ' IWN form mail failed: ' . $result);
respond(false, 'We could not send your request right now. Please call 0800 003 3000 or try again.', 502);
