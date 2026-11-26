class Pellet {
  constructor(pellet, follow) {
    this.pellet = pellet;
    this.follow = follow;
    this.bounding = pellet.getBoundingClientRect();

    window.addEventListener("scroll", this.onScroll.bind(this), {
      passive: true,
    });

    follow.subscribe(this.onMouseEvent.bind(this));
  }

  onMouseEvent({ x, y }) {
    // get distance from mouse to pellet
    const pelletX = this.bounding.left + this.bounding.width / 2;
    const pelletY = this.bounding.top + this.bounding.height / 2;

    const distanceX = x - pelletX;
    const distanceY = y - pelletY;

    // get distance from mouse to pellet
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const scale = Math.max(Math.min(1.15, 1.15 - distance / 1800), 0.75);

    // get distance angle
    const angle = Math.atan2(distanceY, distanceX);
    const angleDeg = (angle * 180) / Math.PI;

    this.pellet.style.transform = `scale(${scale}) rotate(${angleDeg}deg)`;
  }

  onScroll() {
    this.bounding = this.pellet.getBoundingClientRect();
  }
}

function initPellets() {
  const pelletsContainer = document.querySelectorAll(".intro-pellets-grid");

  pelletsContainer.forEach((pelletContainer) => {
    const follow = new MouseFollow({
      easing: 0.02,
    });
    const pellets = pelletContainer.querySelectorAll(".intro-pellet");

    pellets.forEach((pellet, i) => {
      const pelletInstance = new Pellet(pellet, follow);
    });
  });
}

document.addEventListener("DOMContentLoaded", initPellets);
