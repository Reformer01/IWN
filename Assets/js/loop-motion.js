/* I-World × Loop motion engine — exact curves/timings from the reference theme.
   Loaded after GSAP + ScrollTrigger. Fails open: no element is hidden by CSS. */
(function () {
  'use strict';
  if (!document.body || !document.body.classList.contains('lp')) return;
  if (!window.gsap || !window.ScrollTrigger || !window.CustomEase) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // Exact reference curve cubic-bezier(0.2,0.03,0.02,0.99) expressed as SVG path.
  var CURVE = 'M0,0 C0.2,0.03 0.02,0.99 1,1';
  CustomEase.create('loopCurve', CURVE);
  var EASE = 'loopCurve';

  // ---- Assign editorial structure to canonical page markup
  document.querySelectorAll('.hm-brands, .door-grid, .k12-list, .one-highlights, .hm-sectors, .grid12').forEach(function (g) {
    if (!g.hasAttribute('data-lp-index-group')) g.setAttribute('data-lp-index-group', '');
  });
  document.querySelectorAll('.hero h1, .ghero h1, .hm-hero h1, .phero h1, .band .h2').forEach(function (h) {
    if (!h.hasAttribute('text-split')) h.setAttribute('text-split', 'line');
  });

  // ---- Editorial indices on card groups (Loop's 01 / 02 / 03 hierarchy)
  var groups = document.querySelectorAll('[data-lp-index-group]');
  groups.forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.setAttribute('data-lp-index', String(i + 1).padStart(2, '0'));
    });
  });

  // ---- Media reveal targets (clip-path curtain + scrubbed scale)
  document.querySelectorAll('.card-media, figure, .k12-c, .g-video').forEach(function (el) {
    el.setAttribute('data-lp-reveal', '');
  });

  // ---- Masked line split (ported from the reference SplitText, LINE mode)
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');
  function wrapLines(el) {
    var cs = getComputedStyle(el);
    var fontSize = parseFloat(cs.fontSize);
    var family = cs.fontFamily;
    var text = (el.textContent || '').trim().replace(/\s+/g, ' ');
    ctx.font = fontSize + 'px ' + family;
    var width = el.clientWidth || el.parentElement.clientWidth || 600;
    var words = text.split(' ');
    var lines = [];
    var line = '';
    words.forEach(function (word) {
      var test = line + word + ' ';
      if (ctx.measureText(test).width > width && line) {
        lines.push(line.trim());
        line = word + ' ';
      } else {
        line = test;
      }
    });
    if (line.trim()) lines.push(line.trim());
    return lines;
  }
  var splits = [];
  document.querySelectorAll('[text-split]').forEach(function (el) {
    var lines = wrapLines(el);
    if (!lines.length) return;
    el.innerHTML = '';
    var spans = lines.map(function (line) {
      var wrap = document.createElement('span');
      wrap.style.display = 'block';
      wrap.style.overflow = 'hidden';
      var span = document.createElement('span');
      span.textContent = line;
      span.style.display = 'block';
      span.style.clipPath = 'inset(0 0 100% 0)';
      span.style.transform = 'translateY(100%)';
      wrap.appendChild(span);
      el.appendChild(wrap);
      return span;
    });
    splits.push(spans);
  });

  function lineReveal() {
    splits.forEach(function (spans) {
      spans.forEach(function (span, i) {
        gsap.to(span, {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          duration: 0.8,
          delay: i * 0.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: span, start: 'top 80%', toggleActions: 'play none none none' }
        });
      });
    });
  }

  // ---- Hero entrance choreography (exact delays from reference main.js)
  function heroIntro() {
    if (window.scrollY >= 20) return;
    var hero = document.querySelector('.hero, .ghero, .hm-hero, .phero');
    if (!hero) return;
    var title = hero.querySelector('h1');
    var kicker = hero.querySelector('.g-eyebrow, .phero__kicker');
    var actions = hero.querySelector('.btn-row, .g-btn-row');
    if (kicker) gsap.from(kicker, { duration: 0.8, delay: 1.2, opacity: 0, y: '-100%', ease: 'power2.out' });
    if (title) gsap.from(title, { duration: 0.8, delay: 2, opacity: 0, y: '1rem', ease: 'power2.out' });
    if (actions) gsap.from(actions, { duration: 0.8, delay: 1.9, opacity: 0, y: '1rem', ease: 'power2.out' });
  }

  // ---- General scroll reveals (exact values from reference)
  function generalReveals() {
    document.querySelectorAll('.appear-fiu').forEach(function (el) {
      gsap.from(el, {
        duration: 0.8, y: '2rem', opacity: 0, ease: 'power2.out', delay: 0.2,
        scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
      });
    });
    document.querySelectorAll('.appear-fiu-group').forEach(function (group) {
      gsap.from(group.querySelectorAll('.appear-fiu-group-item'), {
        duration: 0.8, y: '2rem', opacity: 0, ease: 'power2.out', delay: 0.2, stagger: 0.2,
        scrollTrigger: { trigger: group, start: 'top 80%', toggleActions: 'play none none none' }
      });
    });
    gsap.from('.appear-pop', {
      duration: 1, scale: 0, ease: 'elastic.out(1, 0.55)', stagger: 0.03,
      scrollTrigger: { trigger: '.appear-pop', start: 'top 80%', toggleActions: 'play none none none' }
    });
  }

  // ---- Media curtain + scrubbed inner scale
  function mediaReveals() {
    document.querySelectorAll('[data-lp-reveal]').forEach(function (frame) {
      var media = frame.querySelector('img, video');
      var tl = gsap.timeline({
        scrollTrigger: { trigger: frame, start: 'top 85%', end: 'top 50%', toggleActions: 'play none none none' }
      });
      tl.from(frame, { duration: 0.8, clipPath: 'inset(100% 0 0 0)', ease: EASE });
      if (media) {
        gsap.fromTo(media, { scale: 1.1 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
    });
  }

  function init() {
    heroIntro();
    lineReveal();
    generalReveals();
    mediaReveals();
    ScrollTrigger.refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { ScrollTrigger.refresh(); }, 300);
  }, { passive: true });
})();
