/* ==========================================================================
   IWN motion engine — GSAP + ScrollTrigger + CustomEase (Loop's exact stack)
   Uses Loop's exact values: power2/3.out, expo.out, elastic.out(1,0.55),
   stagger 0.1/0.2, start "top 80%", curves var(--curve).
   ========================================================================== */
(function () {
  'use strict';

  var READY = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function boot() {
    if (READY || typeof window.gsap === 'undefined') return;
    READY = true;
    var ST = window.ScrollTrigger;
    if (ST) gsap.registerPlugin(ST);
    if (ST && window.CustomEase) gsap.registerPlugin(window.CustomEase);

    initSmoothScroll(ST);
    initHeroLoad();
    initScrollReveals(ST);
    initMediaMotion(ST);
    initNavbar(ST);
    initFailSafe(ST);
  }

  /* 1 — smooth scroll: GSAP normalizeScroll momentum 2.8 (Loop's exact stack) */
  function initSmoothScroll(ST) {
    document.documentElement.classList.add('iwn-smooth');
    if (!ST || !ST.normalizeScroll || reduce) return;
    var touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    if (touch) return;
    try {
      ST.normalizeScroll({
        allowNestedScroll: true,
        momentum: 2.8,
        debounce: true,
        type: 'wheel,touch'
      });
    } catch (e) { /* normalizeScroll is optional; native scroll is the fallback */ }
  }

  /* 2 — hero load choreography */
  function initHeroLoad() {
    var heroes = document.querySelectorAll(
      'main .hero, main .about-hero, main .technology-hero, main .hero-product, main .contact-hero'
    );
    heroes.forEach(function (hero) {
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // background image / video scale-in 1.12 -> 1.0
      var media = hero.querySelector(
        '.hero-inner, .image-container, video, .bgi, [style*="background-image"]'
      );
      if (media) {
        tl.fromTo(media,
          { scale: 1.12 },
          { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
      }

      // masked line-by-line upward slide
      // Split--line / Split--word are owned by texts.js to avoid double tweens
      var lines = hero.querySelectorAll('h1, h2:not([text-split]), .reveal-mask > *');
      if (lines.length) {
        tl.fromTo(lines,
          { yPercent: 100, clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
          {
            yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1,
            duration: 1.05, ease: 'expo.out', stagger: 0.09
          }, 0.12);
      }

      // staggered eyebrow / CTA / postcard entrance
      var bits = hero.querySelectorAll('.mini-title, .hero-eyebrow, .loop-button, .button, article, .postcard, p');
      if (bits.length) {
        tl.fromTo(bits,
          { y: '1.5rem', opacity: 0, filter: 'blur(6px)' },
          {
            y: 0, opacity: 1, filter: 'blur(0px)',
            duration: 0.9, ease: 'power3.out', stagger: 0.1
          }, 0.35);
      }
    });
  }

  /* 3 — viewport scroll reveals: headings, counters, rules, paragraphs */
  function initScrollReveals(ST) {
    if (!ST) return;

    // hairline divider draw, inserted before editorial headings
    var headings = document.querySelectorAll('main section > .wrapper > h2, main section > h2, main .section-top > h1');
    headings.forEach(function (h) {
      if (h.previousElementSibling && h.previousElementSibling.classList.contains('reveal-rule')) return;
      var rule = document.createElement('span');
      rule.className = 'reveal-rule';
      rule.setAttribute('aria-hidden', 'true');
      h.parentNode.insertBefore(rule, h);
      gsap.to(rule, {
        scaleX: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: rule, start: 'top 92%', once: true }
      });
    });

    // section headings that are not already split/animated by texts.js
    gsap.utils.toArray(headings).forEach(function (h) {
      if (h.hasAttribute('text-split')) return;
      gsap.fromTo(h,
        { y: '2rem', opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
        {
          y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 82%', once: true }
        });
    });

    // 01 / 02 index counters
    gsap.utils.toArray('.reveal-index, h3 > span, .carousel-progress, .carousel-current').forEach(function (el) {
      if (!/^\s*\d/.test(el.textContent || '')) return;
      gsap.fromTo(el,
        { y: '1rem', opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
    });

    // editorial paragraphs
    gsap.utils.toArray('.reveal-copy, main section > .wrapper > p, main section > p').forEach(function (p) {
      if (p.querySelector('img, video, .loop-button')) return;
      // texts.js owns split paragraphs — animating both leaves the parent at opacity 0
      if (p.hasAttribute('text-split') || p.classList.contains('Split--ready')) return;
      if (p.closest('.hero, .about-hero, .technology-hero, .hero-product')) return;
      gsap.fromTo(p,
        { y: '2rem', opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, delay: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: p, start: 'top 85%', once: true }
        });
    });
  }

  /* 4 — image curtain + scroll-scrubbed inner parallax */
  function initMediaMotion(ST) {
    if (!ST || reduce) return;

    // curtain reveal on media blocks
    gsap.utils.toArray('main .bgi, main .about-block, main .carousel-container, main .media-curtain').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.fromTo(el,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        });
    });

    // scrubbed parallax: scale(1.1) images translating inside overflow:hidden frames
    gsap.utils.toArray('.box-media img, .image-container img, .feedstock-image, .slide-inner img').forEach(function (img) {
      var frame = img.parentElement;
      if (!frame) return;
      var ov = getComputedStyle(frame).overflow;
      if (ov !== 'hidden' && getComputedStyle(frame).position !== 'relative') return;
      gsap.set(img, { scale: 1.1, transformOrigin: 'center center' });
      gsap.fromTo(img,
        { yPercent: -6 },
        {
          yPercent: 6, ease: 'none',
          scrollTrigger: {
            trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6
          }
        });
    });

    // background-image parallax on full-bleed blocks
    gsap.utils.toArray('main section > .bgi[style*="background-image"], main .hero-inner[style*="background-image"]').forEach(function (el) {
      gsap.fromTo(el,
        { backgroundPositionY: '40%' },
        {
          backgroundPositionY: '60%', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        });
    });
  }

  /* 5 — signature hovers are in motion.css (exact Loop curves). Here we wire
        the label/arrow fly-out for any element carrying .link-fly. */
  function initNavbar(ST) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      var active = a.getAttribute('href');
      if (active && active === location.pathname) a.classList.add('is-active');
    });

    var wrapper = document.querySelector('.header-wrapper');
    if (!wrapper) return;
    var last = window.scrollY;
    var ticking = false;
    function update() {
      var y = window.scrollY;
      wrapper.classList.toggle('is-scrolled', y > 24);
      if (y > 220 && y > last + 6) wrapper.classList.add('is-hidden');
      else if (y < last - 6 || y < 120) wrapper.classList.remove('is-hidden');
      last = y;
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    // staggered full-screen mobile menu
    var button = document.querySelector('.mobile-button');
    var menu = document.querySelector('.mobile-menu');
    if (button && menu) {
      var items = menu.querySelectorAll('li, a, .loop-button');
      var open = false;
      gsap.set(items, { y: '1.5rem', opacity: 0 });
      button.addEventListener('click', function () {
        open = !open;
        if (open) {
          menu.style.display = 'block';
          gsap.to(menu, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(items, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
        } else {
          gsap.to(items, { y: '-1rem', opacity: 0, duration: 0.35, stagger: 0.03, ease: 'power2.in' });
          gsap.to(menu, { autoAlpha: 0, duration: 0.4, delay: 0.15, ease: 'power2.in',
            onComplete: function () { menu.style.display = ''; } });
        }
      });
    }
  }

  /* 7 — fail-safe: refresh after fonts/images and on route changes */
  function initFailSafe(ST) {
    function refresh() { if (ST) ST.refresh(); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    window.addEventListener('hashchange', refresh);
    window.addEventListener('popstate', refresh);
    if (window.SITE_READY_REFRESH) window.SITE_READY_REFRESH(refresh);

    var SELECTOR = [
      '.Split--ready .Split--line', '.Split--ready .Split--word', '.Split--ready .Split--char',
      '.reveal-copy', '.reveal-index', '.reveal-rule',
      '.hero-eyebrow', '.hero-cta', '.hero-postcard',
      '.appear-fiu', '.appear-fiu-group-item', '.appear-pop',
      'main section', 'main .box', 'main .about-block', 'main .se-block'
    ].join(', ');

    // never force-reveal intentionally hidden carousel slides / overlays
    function exempt(el) {
      return el.closest('.carousel-slide:not(.Active), .lightbox, .lightbox-bg, .mobile-menu, .site-cover, .hp-field') ||
             el.getAttribute('aria-hidden') === 'true';
    }

    function enforceVisibility() {
      document.querySelectorAll(SELECTOR).forEach(function (el) {
        if (exempt(el)) return;
        var cs = getComputedStyle(el);
        if (parseFloat(cs.opacity) < 0.05 || cs.clipPath.indexOf('100%') > -1) {
          // kill the from-tween and its trigger so a refresh cannot re-hide it
          gsap.killTweensOf(el);
          if (ST) ST.getAll().forEach(function (t) {
            if (t.trigger === el || t.animation && t.animation.targets && t.animation.targets().indexOf(el) > -1) t.kill();
          });
          gsap.set(el, { opacity: 1, y: 0, yPercent: 0, clearProps: 'clipPath' });
        }
        if (el.classList.contains('reveal-rule')) gsap.set(el, { scaleX: 1 });
      });
    }

    [1500, 3500, 6000].forEach(function (ms) {
      setTimeout(function () { enforceVisibility(); refresh(); }, ms);
    });

    var idle;
    window.addEventListener('scroll', function () {
      clearTimeout(idle);
      idle = setTimeout(enforceVisibility, 900);
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
