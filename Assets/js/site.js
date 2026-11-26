/* I-World Networks — shared chrome behaviour.
   Loaded at the end of body on every page. Replaces seven copies of the
   same inline block: stuck nav, mobile drawer, brand mega menu (gated to
   hover-capable pointers) and the scroll reveal. */
(function () {
  'use strict';

  var year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();

  var nav = document.getElementById('nav');
  if (nav) {
    // Loop-style header: hide on scroll-down, reveal on scroll-up.
    // Uses the exact master curve from the reference (--loop-curve) in CSS.
    var lastY = window.scrollY;
    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle('is-stuck', y > 8);
      var menuOpen = !!document.querySelector('[data-menu].is-open, #drawer.is-open');
      if (y < 80 || menuOpen) {
        nav.classList.remove('is-scroll-hidden');
      } else if (y > lastY + 6) {
        nav.classList.add('is-scroll-hidden');
      } else if (y < lastY - 6) {
        nav.classList.remove('is-scroll-hidden');
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  // Hover-to-open only where the pointer can hover. On touch the tap already
  // toggles via click; running both made the menu open and close in one tap.
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  Array.prototype.forEach.call(document.querySelectorAll('[data-menu]'), function (menu) {
    var btn = menu.querySelector('button');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    if (canHover) {
      menu.addEventListener('mouseenter', function () {
        menu.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      });
      menu.addEventListener('mouseleave', function () {
        menu.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('click', function (e) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-menu].is-open'), function (menu) {
      if (!menu.contains(e.target)) {
        menu.classList.remove('is-open');
        var btn = menu.querySelector('button');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.reveal');

  // Anything already in view is shown straight away, so above-the-fold copy
  // never depends on the observer having fired. Repeated on load because
  // images settling above the fold can pull elements up into view.
  function sweep() {
    Array.prototype.forEach.call(targets, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
  }
  sweep();
  window.addEventListener('load', sweep);

  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
  }
})();

/* Entrance motion: one gentle rise, once */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('.band > .wrap, .phero__kicker, .door');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('rise');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
