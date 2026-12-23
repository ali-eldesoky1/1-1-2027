/* =========================================
   ALI × TOTA
   PARTICLES SYSTEM
========================================= */

/* =========================================
   01 - CANVAS
========================================= */

const canvas = document.getElementById("particlesCanvas");

const ctx = canvas.getContext("2d");

/* =========================================
   02 - SETTINGS
========================================= */

const particleSettings = {
  count: window.innerWidth < 600 ? 45 : 85,

  minSize: 0.5,

  maxSize: 1.8,

  minSpeed: 0.08,

  maxSpeed: 0.3,

  mouseRadius: 100,

  mouseStrength: 0.015,

  colors: [
    "rgba(158, 64, 88, 0.55)",
    "rgba(216, 180, 122, 0.35)",
    "rgba(180, 160, 165, 0.35)",
    "rgba(100, 30, 50, 0.65)",
  ],
};

/* =========================================
   03 - VARIABLES
========================================= */

let particles = [];

let mouse = {
  x: null,

  y: null,
};

let animationFrame;

/* =========================================
   04 - CANVAS SIZE
========================================= */

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;

  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";

  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  particleSettings.count = window.innerWidth < 600 ? 45 : 85;

  createParticles();
}

window.addEventListener("resize", resizeCanvas);

/* =========================================
   05 - RANDOM VALUES
========================================= */

function randomNumber(min, max) {
  return Math.random() * (max - min) + min;
}

/* =========================================
   06 - CREATE PARTICLE
========================================= */

class Particle {
  constructor() {
    this.x = randomNumber(0, window.innerWidth);

    this.y = randomNumber(0, window.innerHeight);

    this.size = randomNumber(
      particleSettings.minSize,
      particleSettings.maxSize,
    );

    this.speedX = randomNumber(
      -particleSettings.maxSpeed,
      particleSettings.maxSpeed,
    );

    this.speedY = randomNumber(
      -particleSettings.maxSpeed,
      particleSettings.maxSpeed,
    );

    this.color =
      particleSettings.colors[
        Math.floor(Math.random() * particleSettings.colors.length)
      ];

    this.opacity = randomNumber(0.25, 0.8);

    this.opacityChange = randomNumber(0.002, 0.008);

    this.direction = Math.random() > 0.5 ? 1 : -1;
  }

  /* =====================================
       DRAW PARTICLE
    ===================================== */

  draw() {
    ctx.beginPath();

    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

    ctx.globalAlpha = this.opacity;

    ctx.fillStyle = this.color;

    ctx.fill();

    ctx.globalAlpha = 1;
  }

  /* =====================================
       UPDATE PARTICLE
    ===================================== */

  update() {
    this.x += this.speedX;

    this.y += this.speedY;

    /* SCREEN BOUNDARIES */

    if (this.x < 0) {
      this.x = window.innerWidth;
    }

    if (this.x > window.innerWidth) {
      this.x = 0;
    }

    if (this.y < 0) {
      this.y = window.innerHeight;
    }

    if (this.y > window.innerHeight) {
      this.y = 0;
    }

    /* SOFT OPACITY MOVEMENT */

    this.opacity += this.opacityChange * this.direction;

    if (this.opacity >= 0.8) {
      this.direction = -1;
    }

    if (this.opacity <= 0.2) {
      this.direction = 1;
    }

    /* MOUSE INTERACTION */

    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;

      const dy = this.y - mouse.y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < particleSettings.mouseRadius) {
        this.x += dx * particleSettings.mouseStrength;

        this.y += dy * particleSettings.mouseStrength;
      }
    }
  }
}

/* =========================================
   07 - CREATE PARTICLES
========================================= */

function createParticles() {
  particles = [];

  for (let i = 0; i < particleSettings.count; i++) {
    particles.push(new Particle());
  }
}

/* =========================================
   08 - ANIMATION LOOP
========================================= */

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.update();

    particle.draw();
  });

  animationFrame = requestAnimationFrame(animateParticles);
}

/* =========================================
   09 - MOUSE MOVEMENT
========================================= */

window.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;

  mouse.y = event.clientY;
});

/* =========================================
   10 - MOUSE LEAVE
========================================= */

document.addEventListener("mouseleave", () => {
  mouse.x = null;

  mouse.y = null;
});

/* =========================================
   11 - TOUCH SUPPORT
========================================= */

window.addEventListener(
  "touchmove",
  (event) => {
    if (event.touches.length > 0) {
      mouse.x = event.touches[0].clientX;

      mouse.y = event.touches[0].clientY;
    }
  },
  { passive: true },
);

window.addEventListener("touchend", () => {
  mouse.x = null;

  mouse.y = null;
});

/* =========================================
   12 - START SYSTEM
========================================= */

resizeCanvas();

animateParticles();

/* =========================================
   END PARTICLES SYSTEM
========================================= */
