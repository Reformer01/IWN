class SplitText {
    constructor(element, mode = SplitText.MODES.LINE) {
      this.parent = element;
      this.mode = mode;
      this.text = element.textContent;
  
      this.fontSize = parseFloat(getComputedStyle(element).fontSize);
      this.fontFamily = getComputedStyle(element).fontFamily;
  
      this.segments = [];
  
      this.init();
    }
  
    init() {
      this.parent.innerHTML = "";
  
      switch (this.mode) {
        case SplitText.MODES.CHAR:
          this.initChar();
          break;
        case SplitText.MODES.WORD:
          this.initWord();
          break;
        case SplitText.MODES.LINE:
          this.initLine();
          break;
        default:
          break;
      }
    }
  
    initLine() {
      this.segments = [];
  
      fontsCtx.font = `${this.fontSize}px ${this.fontFamily}`;
      const lines = wrapText(fontsCtx, this.text, 0, 0, this.parent.clientWidth);
  
      lines.forEach((line) => {
        const span = document.createElement("span");
        span.textContent = line;
        span.style.display = "inline-block";
        span.classList.add("Split--line");
        this.parent.appendChild(span);
        this.segments.push(span);
      });
    }
  
    initWord() {
      this.segments = [];
  
      const words = this.text.split(" ");
      words.forEach((word) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.classList.add("Split--word");
        this.parent.appendChild(span);
        this.segments.push(span);
      });
    }
  
    initChar() {
      this.segments = [];
  
      const chars = this.text.split("");
      chars.forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.classList.add("Split--char");
        if (char === " ") {
          span.classList.add("Split--space");
        }
        this.parent.appendChild(span);
        this.segments.push(span);
      });
    }
  
    static get MODES() {
      return {
        CHAR: "char",
        WORD: "word",
        LINE: "line",
      };
    }
  }

/* dependencies */
function wrapText(ctx, text, x, y, maxWidth) {
    let words = text.split(" ");
    let line = "";
    const lines = [];

    for (let i = 0; i < words.length; i++) {
    let testLine = line + words[i] + " ";
    let metrics = ctx.measureText(testLine);
    let testWidth = metrics.width;

    if (testWidth > maxWidth && i > 0) {
        ctx.fillText(line, x, y);
        lines.push(line);
        line = words[i] + " ";
    } else {
        line = testLine;
    }
    }

    lines.push(line);

    return lines;
}

let fontsCanvas = document.createElement("canvas");
let fontsCtx = fontsCanvas.getContext("2d");

fontsCtx.font = "16px Arial";
fontsCtx.fillStyle = "black";
fontsCtx.textRendering = "geometricPrecision";

function initTextEffects(){
    const allTargets = document.querySelectorAll("[text-split]");
    let splits = [];

    allTargets.forEach((target) => {
        const mode = target.getAttribute("text-split") || SplitText.MODES.LINE;
        const splitText = new SplitText(target, mode);
        target.classList.add("Split--ready");
        splits.push(splitText);
    });

    function animateSegments() {
        splits.forEach((splitText) => {
            const isHero = !!(splitText.parent.closest(
                '.hero, .about-hero, .technology-hero, .hero-product, .contact-hero'
            ));
            splitText.segments.forEach((segment, i) => {
                gsap.fromTo(segment,
                    { yPercent: 100, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
                    {
                        yPercent: 0,
                        opacity: 1,
                        clipPath: "inset(0% 0% 0% 0%)",
                        duration: 1.05,
                        delay: isHero ? (0.18 + i * 0.09) : (i * 0.12),
                        ease: isHero ? "expo.out" : "power3.out",
                        overwrite: 'auto',
                        scrollTrigger: isHero ? null : {
                            trigger: segment,
                            start: "top 80%",
                            end: "bottom 20%",
                            scrub: false,
                            markers: false,
                            once: true,
                        },
                    },
                );
            });
        });
        // fail-safe: nothing may stay masked if a trigger never fires
        setTimeout(() => {
            splits.forEach((splitText) => splitText.segments.forEach((s) => {
                if (parseFloat(getComputedStyle(s).opacity) < 0.05) {
                    gsap.set(s, { yPercent: 0, opacity: 1, clearProps: 'clipPath' });
                }
            }));
        }, 3500);
    }

    function initGSAP(){
        animateSegments();
    }

    subscribe(PUB_SUB_EVENTS.SITE_READY, initGSAP);

    window.addEventListener("resize", debounce(onResize, ON_CHANGE_DEBOUNCE_TIMER));
        
    function onResize() {
        splits.forEach((splitText) => splitText.init());
        animateSegments();
    }
}

document.addEventListener("DOMContentLoaded", initTextEffects);