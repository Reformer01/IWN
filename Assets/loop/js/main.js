// Native <details> dropdowns stay open on same-page links and history restores.
(function () {
  const nav = document.querySelector(".iwn-mainnav");
  if (!nav) return;
  function closeDropdowns() {
    nav.querySelectorAll("details").forEach(function (d) { d.open = false; });
  }
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeDropdowns();
  });
  window.addEventListener("pageshow", closeDropdowns);
})();

window.addEventListener("resize", switchMobile);

function switchMobile() {
  if (window.innerWidth < 768) {
  }
}

const mobilemenu = document.querySelector(".mobile-menu");
const menuwrapper = document.querySelector(".menu-container");
var mobilebutton = document.querySelector(".mobile-button");

mobilebutton.addEventListener("click", () => {
  if (menuwrapper.classList.contains("open")) {
    menuwrapper.classList.remove("open");
    mobilemenu.classList.remove("visible");
    mobilebutton.innerHTML = "☰";
  } else {
    menuwrapper.classList.add("open");
    mobilemenu.classList.add("visible");
    mobilebutton.innerHTML = "x";
  }
});

class Tooltip {
  constructor(element, content, manager) {
    this.element = element;
    this.content = content;
    this.manager = manager;
    this.init();
  }

  init() {
    this.element.addEventListener("mouseenter", this.showTooltip.bind(this));
    this.element.addEventListener("mouseleave", this.hideTooltip.bind(this));
  }

  showTooltip() {
    this.manager.showTooltip(this.content);
  }

  hideTooltip() {
    this.manager.hideTooltip();
  }
}

class MouseFollow {
  constructor(options) {
    this.options = {
      easing: options.easing || 0.1,
    };
    this.x = 0;
    this.y = 0;

    this.current = {
      x: 0,
      y: 0,
    };

    this.subscribers = [];
    this.init();
  }

  init() {
    window.addEventListener("mousemove", this.move.bind(this));
    this.update();
  }

  move(event) {
    this.x = event.clientX;
    this.y = event.clientY;
  }

  update() {
    this.current.x += (this.x - this.current.x) * this.options.easing;
    this.current.y += (this.y - this.current.y) * this.options.easing;

    this.subscribers.forEach((callback) => {
      callback(this.current);
    });

    requestAnimationFrame(this.update.bind(this));
  }

  subscribe(callback) {
    this.subscribers.push(callback);
  }

  getCurrent() {
    return this.current;
  }
}

class LoopTooltips {
  constructor(options = {}) {
    this.options = {
      selector: options.selector || "[loop-tooltip]",
      tooltip: options.tooltip || null,
      easing: options.easing || 0.1,
    };
    this.tooltips = [];
    this.init();
  }

  init() {
    this.tooltipTriggers = document.querySelectorAll(this.options.selector);
    this.tooltipTriggers.forEach((trigger) => {
      const content = trigger.getAttribute("loop-tooltip");
      const tooltipInstance = new Tooltip(trigger, content, this);
      this.tooltips.push(tooltipInstance);
    });

    this.tooltipElement = document.createElement("div");
    this.tooltipElement.classList.add("loop-tooltip");

    this.tooltipInner = document.createElement("span");
    this.tooltipInner.classList.add("loop-tooltip-inner");

    this.tooltipElement.appendChild(this.tooltipInner);
    document.body.appendChild(this.tooltipElement);

    this.mouseFollow = new MouseFollow({ easing: this.options.easing });
    this.mouseFollow.subscribe(this.moveTooltip.bind(this));
  }

  showTooltip(content) {
    this.tooltipInner.innerHTML = content;
    this.tooltipElement.classList.add("is-visible");
  }

  hideTooltip() {
    this.tooltipElement.classList.remove("is-visible");
  }

  moveTooltip({ x, y }) {
    this.tooltipElement.style.translate = `${x}px ${y}px`;
  }
}

document.addEventListener("DOMContentLoaded", initGlobal);

const SITE_COVER = document.querySelector(".site-cover");

function initGlobal() {
  const videos = document.querySelectorAll("video[loop-tooltip]");
  videos.forEach((video) => {
    video.volume = 0.4;
    video.addEventListener("click", () => {
      // Ease in / out volume
      const fadeVolume = (targetVolume, step) => {
        const adjustVolume = () => {
          if (
            (step > 0 && video.volume < targetVolume) ||
            (step < 0 && video.volume > targetVolume)
          ) {
            video.volume = Math.min(Math.max(video.volume + step, 0), 1);
            requestAnimationFrame(adjustVolume);
          } else {
            if (targetVolume === 0) video.muted = true;
          }
        };
        requestAnimationFrame(adjustVolume);
      };

      if (video.muted) {
        video.muted = false;
        fadeVolume(0.4, 0.05);
      } else {
        fadeVolume(0, -0.05);
      }
    });
  });
  gsap.registerPlugin(ScrollTrigger);

  setTimeout(() => {
    SITE_COVER.classList.add("is-hidden");
  }, 100);

  setTimeout(() => {
    SITE_COVER.remove();
  }, 1100);

  const carousels = document.querySelectorAll(
    ".carousel-wrapper:has(.carousel), .carousel-container:has(.carousel)",
  );
  carousels.forEach(initCarousel);

  const boxes = document.querySelectorAll(
    ".box:has(.text-overlay), .image-container:has(.text-overlay), .partner:has(.text-overlay), .highlight:has(.text-overlay)",
  );
  boxes.forEach(initBox);

  initLoadedPages();
  initEqualHeights();

  const loopTooltips = new LoopTooltips({
    selector: "[loop-tooltip]",
    easing: 0.1,
  });
}

function easeOutCubic(t) {
  return --t * t * t + 1;
}

/**
 * Carousels
 */

function initCarousel(carousel) {
  const carouselContainer = carousel.querySelector(".carousel");
  const carouselElements = carouselContainer.querySelectorAll(".carousel-item");
  const carouselSlides = carousel.querySelectorAll(".carousel-slide");

  const navCurrent = carousel.querySelector(".carousel-current");
  let currentIndex = 0;
  let startScroll = 0;
  let targetScroll = 0;
  let currentScroll = 0;
  let maxIndex = 0;

  let startTime = Date.now();
  let scrolling = false;

  var navPrev = carousel.querySelector(".carousel-left");
  var navNext = carousel.querySelector(".carousel-right");

  if (navPrev == null || navNext == null) {
    navPrev = carousel.parentElement.querySelector(".carousel-left");
    navNext = carousel.parentElement.querySelector(".carousel-right");
  }

  if (carouselSlides.length > 0) {
    maxIndex = carouselSlides.length - 1;
    updateNav();
    navNext.addEventListener("click", slideNext);
    navPrev.addEventListener("click", slidePrev);
    return;
  } else {
    navNext.addEventListener("click", scrollNext);
    navPrev.addEventListener("click", scrollPrev);
  }

  if (
    carouselContainer.hasAttribute("loop-tooltip") &&
    carouselContainer.getAttribute("loop-tooltip") === "Drag"
  ) {
    let isDragging = false;
    let startX = 0;
    let deltaX = 0;

    const onDragStart = (event) => {
      isDragging = true;
      startX =
        event.type === "touchstart" ? event.touches[0].clientX : event.clientX;
      carouselContainer.style.cursor = "grabbing";
    };

    const onDragMove = (event) => {
      if (!isDragging) return;
      const currentX =
        event.type === "touchmove" ? event.touches[0].clientX : event.clientX;
      deltaX = currentX - startX;
    };

    const onDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      carouselContainer.style.cursor = "grab";

      if (deltaX > 50) {
        scrollPrev();
      } else if (deltaX < -50) {
        scrollNext();
      }

      deltaX = 0;
    };

    carouselContainer.addEventListener("mousedown", onDragStart);
    carouselContainer.addEventListener("mousemove", onDragMove);
    carouselContainer.addEventListener("mouseup", onDragEnd);
    carouselContainer.addEventListener("mouseleave", onDragEnd);

    carouselContainer.addEventListener("touchstart", onDragStart);
    carouselContainer.addEventListener("touchmove", onDragMove);
    carouselContainer.addEventListener("touchend", onDragEnd);
  }

  // Recompute the end of the carousel when the layout changes (resize, images loading,
  // or a hidden parent like a product tab being shown).
  const resizeObserver = new ResizeObserver(() => scrollTo(currentIndex, false));
  resizeObserver.observe(carouselContainer);
  resizeObserver.observe(carouselContainer.parentElement);
  window.addEventListener("load", () => scrollTo(currentIndex, false));
  scrollTo(0, false);

  requestAnimationFrame(loop);

  function loop() {
    if (!scrolling) {
      requestAnimationFrame(loop);
      return;
    }

    // get elapsed time in seconds
    const elapsed = (Date.now() - startTime) / 1000;

    const progress = easeOutCubic(Math.min(elapsed / 1, 1));
    currentScroll = startScroll + (targetScroll - startScroll) * progress;

    carouselContainer.style.transform = `translateX(-${currentScroll}px)`;

    if (elapsed > 1) {
      onScrollEnd();
    }

    requestAnimationFrame(loop);
  }

  function onScrollEnd() {
    startScroll = targetScroll;
    scrolling = false;
  }

  function scrollNext() {
    if (currentIndex >= maxIndex) return;
    scrollTo(currentIndex + 1);
  }

  function scrollPrev() {
    if (currentIndex <= 0) return;
    scrollTo(currentIndex - 1);
  }

  function scrollTo(index, animate = true) {
    if (carouselElements.length === 0) return;

    // get gap value of carouselContainer
    const gap = parseFloat(getComputedStyle(carouselContainer).gap) || 0;
    const scrollWidth = carouselElements[0].getBoundingClientRect().width + gap;

    // Furthest scroll that still keeps the last item flush with the right edge.
    const first = carouselElements[0];
    const last = carouselElements[carouselElements.length - 1];
    const contentWidth = last.offsetLeft + last.offsetWidth - first.offsetLeft;
    const visibleWidth = carouselContainer.parentElement.clientWidth;
    const maxScroll = Math.max(0, contentWidth - visibleWidth);

    maxIndex = scrollWidth > 0 ? Math.ceil(maxScroll / scrollWidth - 0.01) : 0;
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    targetScroll = Math.min(currentIndex * scrollWidth, maxScroll);

    if (animate) {
      startScroll = currentScroll;
      startTime = Date.now();
      scrolling = true;
    } else if (!scrolling) {
      currentScroll = startScroll = targetScroll;
      carouselContainer.style.transform = `translateX(-${currentScroll}px)`;
    }

    updateNav();
  }

  function slideNext() {
    if (currentIndex >= maxIndex) return;
    showSlide(currentIndex + 1);
  }

  function slidePrev() {
    if (currentIndex <= 0) return;
    showSlide(currentIndex - 1);
  }

  function showSlide(index) {
    currentIndex = index;

    // set elem to be active
    carouselSlides.forEach((slide, index) => {
      slide.classList.remove("Active");
      if (index === currentIndex) {
        slide.classList.add("Active");
      }
    });

    updateNav();
  }

  // "Active" is the enabled style of the nav buttons.
  function updateNav() {
    navPrev.classList.toggle("Active", currentIndex > 0);
    navNext.classList.toggle("Active", currentIndex < maxIndex);
    navPrev.setAttribute("aria-disabled", currentIndex <= 0);
    navNext.setAttribute("aria-disabled", currentIndex >= maxIndex);

    if (navCurrent) {
      navCurrent.textContent = String(currentIndex + 1).padStart(2, "0");
    }

    // Everything fits: hide the controls (re-checked on resize).
    navPrev.closest(".carousel-nav")?.classList.toggle("is-hidden", maxIndex === 0);
  }
}

/**
 * Open more boxes (used in technology page)
 */

function initBox(box) {
  const textOverlay = box.querySelector(".text-overlay");
  const button = box.querySelector(".overlay-button");

  button.addEventListener("click", () => {
    textOverlay.classList.toggle("Open");
    button.classList.toggle("Active");
    if (button.classList.contains("Active")) {
      button.querySelector("span").textContent = "–";
    } else {
      button.querySelector("span").textContent = "+";
    }
  });
}

/**
 * Technology page gsap animations
 */

function initTechnologyPage() {
  document.querySelectorAll(".switch-image").forEach((switchButton) => {
    switchButton.addEventListener("click", (e) => {
      console.log(e);

      var father = e.target.parentElement;
      if (!father.classList.contains("right")) {
        father = father.parentElement;
      }
      const imgs = father.querySelectorAll(".feedstock-image");
      imgs.forEach((img) => {
        img.classList.toggle("active");
      });
    });
  });

  const feedstockImages = document.querySelectorAll(".feedstock-image");

  function initGSAP() {
    feedstockImages.forEach((image) => {
      gsap.from(image, {
        scrollTrigger: {
          trigger: image,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none none",
        },
        y: "3rem",
        rotation: "5deg",
        duration: 1,
        ease: "power2.out",
      });
    });
  }

  subscribe(PUB_SUB_EVENTS.SITE_READY, initGSAP);

  const videos = document.querySelectorAll("video[loop-tooltip]");
  videos.forEach((video) => {
    video.volume = 0.4;
    video.addEventListener("click", () => {
      // Ease in / out volume
      const fadeVolume = (targetVolume, step) => {
        const adjustVolume = () => {
          if (
            (step > 0 && video.volume < targetVolume) ||
            (step < 0 && video.volume > targetVolume)
          ) {
            video.volume = Math.min(Math.max(video.volume + step, 0), 1);
            requestAnimationFrame(adjustVolume);
          } else {
            if (targetVolume === 0) video.muted = true;
          }
        };
        requestAnimationFrame(adjustVolume);
      };

      if (video.muted) {
        video.muted = false;
        fadeVolume(0.4, 0.05);
      } else {
        fadeVolume(0, -0.05);
      }
    });
  });
}

/**
 * Infinite loot page gsap animations / factories tabs
 */

function initInfiniteLoopPage() {
  const factories = document.querySelectorAll(".factories-wrapper .se-section");
  const factoriesBtns = document.querySelectorAll(".factory-tab-btn");

  if (factories.length < 1) return;

  factoriesBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      factoriesBtns.forEach((btn) => {
        btn.classList.remove("Active");
      });
      btn.classList.add("Active");
      factories.forEach((factory) => {
        factory.classList.remove("Active");
      });
      factories[index].classList.add("Active");
    });
  });

  const servicesSections = document.querySelectorAll(".services");

  servicesSections.forEach((section) => {
    const lightboxTriggers = section.querySelectorAll(".overlay-button");
    const lighboxes = section.querySelectorAll(".lightbox-overlay");

    lighboxes.forEach((lightbox, i) => {
      const close = lightbox.querySelector(".lightbox-close");
      close.addEventListener("click", () => {
        lightbox.classList.remove("lightbox-open");
        lightboxTriggers[i].classList.remove("Active");
      });

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
          lightbox.classList.remove("lightbox-open");
          lightboxTriggers[i].classList.remove("Active");
        }
      });
    });

    lightboxTriggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => {
        lightboxTriggers.forEach((trigger) => {
          trigger.classList.remove("Active");
        });
        trigger.classList.add("Active");
        lighboxes.forEach((lightbox) => {
          lightbox.classList.remove("lightbox-open");
        });
        lighboxes[index].classList.add("lightbox-open");
      });
    });
  });
}

/**
 * Infinite career page gsap animations and tabs
 */

function initCareersPage() {
  const accordions = document.querySelectorAll(".accordion-item");

  accordions.forEach((accordion) => {
    const collapse = accordion.querySelector(".accordion-collapse");
    const button = accordion.querySelector(".accordion-button");

    subscribe(PUB_SUB_EVENTS.SITE_READY, () => {
      let height = collapse
        .querySelector(".accordion-content")
        .getBoundingClientRect().height;
      accordion.style.setProperty("--height", `${height}px`);
    });

    button.addEventListener("click", () => {
      accordion.classList.toggle("accordion-open");

      accordions.forEach((item) => {
        if (item !== accordion) {
          item.classList.remove("accordion-open");
        }
      });
    });

    window.addEventListener("resize", () => {
      height = collapse
        .querySelector(".accordion-content")
        .getBoundingClientRect().height;
      accordion.style.setProperty("--height", `${height}px`);
    });
  });
}

/**
 * Infinite career page gsap animations and tabs
 */

function initProductPage() {
  const tabs = document.querySelectorAll(".tab-content");
  const tabButtons = document.querySelectorAll(".tab-button");

  var lightbox = document.querySelector(".lightbox");
  var closeButton = document.querySelector("#close_lightbox");
  var lightboxBg = document.querySelector(".lightbox-bg");

  // IWN content has no product lightbox/tabs — skip rather than throw.
  if (!lightbox || !closeButton || !lightboxBg) return;

  const productButtons = document.querySelectorAll(".specs-btn");

  productButtons.forEach((el) => {
    el.addEventListener("click", (e) => {
      lightbox.style.display = "block";
      lightboxBg.style.display = "block";

      if (e.target.id === "p2p-btn") {
        document.querySelector(".p2p-form").classList.add("hidden");
        document.querySelector(".t2t-form").classList.remove("hidden");
      } else if (e.target.id === "t2t-btn") {
        document.querySelector(".p2p-form").classList.remove("hidden");
        document.querySelector(".t2t-form").classList.add("hidden");
      } else {
        return;
      }
    });
  });

  lightboxBg.addEventListener("click", () => {
    lightbox.style.display = "none";
    lightboxBg.style.display = "none";
  });
  closeButton.addEventListener("click", () => {
    lightbox.style.display = "none";
    lightboxBg.style.display = "none";
  });

  tabButtons.forEach((btn, id) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((btn) => {
        btn.classList.remove("tab-active");
      });
      btn.classList.add("tab-active");

      tabs.forEach((tab) => {
        if (tab.classList.contains("tab-active")) {
          tab.classList.add("tab-inactive");
          tab.classList.remove("tab-active");

          setTimeout(() => {
            tab.classList.remove("tab-inactive");
          }, 500);
        }
      });

      setTimeout(() => {
        tabs[id].classList.add("tab-active");
        tabs[id].classList.add("tab-inactive");
        replayEntryAnimations(tabs[id]);

        setTimeout(() => {
          tabs[id].classList.remove("tab-inactive");
        }, 10);
      }, 500);
    });
  });
}

// Restart the scroll-triggered entry animations (appear-fiu, text-split...) inside `container`,
// as if the page had just loaded: the ones already on screen replay now, the ones
// further down replay when scrolled to.
function replayEntryAnimations(container) {
  // The container was display:none, so trigger positions must be recomputed first.
  ScrollTrigger.refresh();

  ScrollTrigger.getAll().forEach((trigger) => {
    if (!trigger.animation || !container.contains(trigger.trigger)) return;

    if (window.scrollY >= trigger.start) {
      trigger.animation.restart(true); // true = keep the original delay
    } else {
      trigger.animation.progress(0).pause();
    }
  });
}

/**
 * About page gsap animations
 */
function initAboutPage() {}

/**
 * Front page gsap animations
 */
function initFrontPage() {
  // hero intro animation
  const menu = document.querySelector("header nav");

  const hero = document.querySelector("#template-front-page .hero");
  const heroInner = hero.querySelector(".hero-inner");

  // if they like it, store in local storage si it doesn't become tedious maybe
  if (hero && window.scrollY < 20) {
    window.scrollTo(0, 0); // scroll to top

    // lock scroll
    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";
    document.body.style.paddingRight = "0.5rem";
    menu.style.paddingRight = "0.5rem";

    heroInner.style.position = "fixed";
    heroInner.style.top = "0";
    heroInner.style.left = "0";
    heroInner.style.width = window.innerWidth + "px";
    heroInner.style.height = window.innerHeight + "px";
    heroInner.style.zIndex = "1000";
    heroInner.style.borderRadius = "0rem";

    const button = hero.querySelector(".loop-button");
    const card = hero.querySelector(".post-card");
    const title = hero.querySelector("h1");

    const bounding = hero.getBoundingClientRect();

    function initGSAP() {
      gsap.to(heroInner, {
        delay: 1,
        duration: 1,
        width: bounding.width,
        height: bounding.height,
        top: bounding.top,
        left: bounding.left,
        borderRadius: "0.5rem",
        ease: "power2.out",
        onComplete: () => {
          heroInner.style.position = "relative";
          heroInner.style.top = "0";
          heroInner.style.left = "0";
          heroInner.style.width = "100%";
          heroInner.style.height = "100%";

          menu.style.paddingRight = "0";
          document.body.style.paddingRight = "0";
          document.body.style.overflow = "auto";
          document.body.style.height = "auto";
          heroInner.style.zIndex = "0";
        },
      });

      gsap.from(menu, {
        duration: 0.8,
        delay: 1.2,
        opacity: 0,
        y: "-100%",
        ease: "power2.out",
      });

      gsap.from(card, {
        duration: 0.8,
        delay: 1.8,
        opacity: 0,
        y: "1rem",
        ease: "power2.out",
      });
      gsap.from(button, {
        duration: 0.8,
        delay: 1.9,
        opacity: 0,
        y: "1rem",
        ease: "power2.out",
      });
      gsap.from(title, {
        duration: 0.8,
        delay: 2,
        opacity: 0,
        y: "1rem",
        ease: "power2.out",
      });
    }

    initGSAP();

    //subscribe(PUB_SUB_EVENTS.SITE_READY, initGSAP);
  }

  const frontPageHalf = document.querySelectorAll("#front-page-half");

  frontPageHalf.forEach((half) => {
    const box = half.querySelector(".box");
    const titles = half.querySelectorAll("h2");
    const content = half.querySelectorAll(".content");

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: half,
        start: "top 80%",
        end: "top 50%",
        toggleActions: "play none none none",
      },
    });

    timeline
      .from(box, {
        duration: 0.8,
        filter: "blur(1rem)",
        opacity: 0,
        ease: "power2.out",
      })
      .from(
        titles,
        {
          duration: 0.8,
          y: "1rem",
          opacity: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          ease: "power2.out",
          stagger: 0.1,
        },
        "-=0.6",
      );
  });
}

/**
 * Initialize loaded pages
 */

function initLoadedPages() {
  // get all elements with id containing "template-"
  const loadedPages = document.querySelectorAll('[id*="template-"]');

  loadedPages.forEach((page) => {
    const pageId = page.id;
    const pageName = pageId.split("emplate-")[1];

    switch (pageName) {
      case "technology":
        initTechnologyPage();
        break;
      case "infinite-loop":
        initInfiniteLoopPage();
        break;
      case "careers":
        initCareersPage();
        break;
      case "product":
        initProductPage();
        break;
      case "about":
        initAboutPage();
        break;
      case "front-page":
        initFrontPage();
        break;
      default:
        break;
    }
  });
}

function initEqualHeights() {
  const parents = document.querySelectorAll(".equal-height-parent");

  parents.forEach((parent) => {
    const children = parent.querySelectorAll(".equal-height");
    let maxHeight = 0;

    children.forEach((child) => {
      child.style.height = "auto";
      const height = child.getBoundingClientRect().height;
      if (height > maxHeight) {
        maxHeight = height;
      }
    });

    children.forEach((child) => {
      child.style.height = `${maxHeight}px`;
    });

    window.addEventListener("resize", () => {
      let maxHeight = 0;

      children.forEach((child) => {
        child.style.height = "auto";
        const height = child.getBoundingClientRect().height;
        if (height > maxHeight) {
          maxHeight = height;
        }
      });

      children.forEach((child) => {
        child.style.height = `${maxHeight}px`;
      });
    });
  });
}

/**
 * UTILS
 */

function debounce(callback, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

function initGeneralGSAP() {
  const fiu = document.querySelectorAll(".appear-fiu");
  const fiuGroup = document.querySelectorAll(".appear-fiu-group");
  const pop = document.querySelectorAll(".appear-pop");

  fiu.forEach((item) => {
    gsap.from(item, {
      duration: 0.8,
      y: "2rem",
      opacity: 0,
      ease: "power2.out",
      stagger: 0.1,
      delay: 0.2,
      scrollTrigger: {
        trigger: item,
        scrub: false,
        start: "top 80%",
        markers: false,
      },
    });
  });

  fiuGroup.forEach((item) => {
    const children = item.querySelectorAll(".appear-fiu-group-item");
    gsap.from(children, {
      duration: 0.8,
      y: "2rem",
      opacity: 0,
      ease: "power2.out",
      delay: 0.2,
      stagger: 0.2,
      scrollTrigger: {
        trigger: item,
        scrub: false,
        start: "top 80%",
        markers: false,
      },
    });
  });

  gsap.from(".appear-pop", {
    duration: 1,
    scale: 0,
    ease: "elastic.out(1, 0.55)",
    stagger: 0.03,
    scrollTrigger: {
      trigger: ".appear-pop",
      scrub: false,
      start: "top 80%",
      markers: false,
    },
  });
}

subscribe(PUB_SUB_EVENTS.SITE_READY, initGeneralGSAP);
