/* Google tag bootstrap shared by every page that sends analytics.
   Usage:
     <script async src="https://www.googletagmanager.com/gtag/js?id=AW-..."></script>
     <script src="Assets/js/gtag.js" data-id="AW-..."></script>
   The old inline copy was repeated once per tracking ID on each page. */
(function () {
  window.dataLayer = window.dataLayer || [];

  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());

  var id = document.currentScript && document.currentScript.getAttribute('data-id');
  if (id) gtag('config', id);
})();
