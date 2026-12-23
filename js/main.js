/* =========================================
   ALI × TOTA
   MAIN WEBSITE SYSTEM
========================================= */

/* =========================================
   01 - ELEMENTS
========================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navigationLinks = document.querySelectorAll(".nav-links a");

const backToTop = document.getElementById("backToTop");

const progressBar = document.getElementById("progressBar");

/* =========================================
   02 - MOBILE NAVIGATION
========================================= */

function toggleNavigation() {
  if (!menuToggle || !navLinks) return;

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

if (menuToggle) {
  menuToggle.addEventListener("click", toggleNavigation);
}

/* =========================================
   03 - CLOSE NAVIGATION
========================================= */

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("active");

    menuToggle?.classList.remove("active");

    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

/* =========================================
   04 - SMOOTH SCROLL
========================================= */

navigationLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",

      block: "start",
    });
  });
});

/* =========================================
   05 - SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          revealObserver.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.12,

      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("active");
  });
}

/* =========================================
   06 - SCROLL PROGRESS
========================================= */

function updateProgressBar() {
  if (!progressBar) return;

  const scrollTop = window.scrollY;

  const documentHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  if (documentHeight <= 0) {
    progressBar.style.width = "0%";

    return;
  }

  const progress = (scrollTop / documentHeight) * 100;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateProgressBar, { passive: true });

/* =========================================
   07 - BACK TO TOP
========================================= */

function updateBackToTop() {
  if (!backToTop) return;

  backToTop.classList.toggle("show", window.scrollY > 450);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

/* =========================================
   08 - ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navigationLinks.forEach((link) => {
          const linkTarget = link.getAttribute("href");

          link.classList.toggle("active", linkTarget === `#${currentId}`);
        });
      });
    },

    {
      rootMargin: "-35% 0px -55% 0px",
    },
  );

  pageSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

/* =========================================
   09 - CLOSE MENU OUTSIDE
========================================= */

document.addEventListener("click", (event) => {
  if (!navLinks || !menuToggle) return;

  const clickedInsideMenu = navLinks.contains(event.target);

  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    navLinks.classList.remove("active");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* =========================================
   10 - CURRENT YEAR
========================================= */

const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

/* =========================================
   11 - ESCAPE KEY
========================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks?.classList.remove("active");

    menuToggle?.classList.remove("active");

    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

/* =========================================
   12 - INITIAL UPDATE
========================================= */

updateProgressBar();

updateBackToTop();

/* =========================================
   13 - LOADER SCREEN
========================================= */

const loaderScreen = document.getElementById("loaderScreen");

window.addEventListener("load", () => {
  setTimeout(() => {
    loaderScreen.classList.add("loader-hidden");
  }, 1200);
});
/* =========================================
   END MAIN SYSTEM
========================================= */
