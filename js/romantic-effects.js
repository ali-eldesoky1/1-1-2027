/* =========================================
   ALI × TOTA
   ROMANTIC FLOATING EFFECTS
========================================= */

const romanticContainer = document.createElement("div");

romanticContainer.className = "romantic-floating-container";
romanticContainer.setAttribute("aria-hidden", "true");

document.body.appendChild(romanticContainer);

/* =========================================
   01 - CREATE FLOATING HEARTS
========================================= */

function createFloatingHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.innerHTML = "♥";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 7 + Math.random() * 8 + "s";
  heart.style.fontSize = 8 + Math.random() * 12 + "px";
  heart.style.opacity = 0.15 + Math.random() * 0.35;

  romanticContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 15000);
}

/* =========================================
   02 - CREATE FALLING ROSE PETALS
========================================= */

function createRosePetal() {
  const petal = document.createElement("span");

  petal.className = "falling-petal";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 8 + Math.random() * 9 + "s";
  petal.style.animationDelay = Math.random() * 2 + "s";

  romanticContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 19000);
}

/* =========================================
   03 - START EFFECTS
========================================= */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!reducedMotion) {
  setInterval(createFloatingHeart, 1400);

  setInterval(createRosePetal, 1100);
}
