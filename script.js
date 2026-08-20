/* =====================================================
   DHANUSREE PORTFOLIO
   JavaScript
===================================================== */

/* =========================
   LOADER
========================= */

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  setTimeout(function () {
    loader.classList.add("hide");
  }, 700);
});

/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

/* Close mobile menu after clicking */

const navItems = document.querySelectorAll(".nav-link");

navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

/* =========================
   HEADER ON SCROLL
========================= */

const header = document.getElementById("header");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
  let currentSection = "";

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 180;

    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach(function (item) {
    item.classList.remove("active");

    const target = item.getAttribute("href");

    if (target === "#" + currentSection) {
      item.classList.add("active");
    }
  });
});

/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }
    });
  },

  {
    threshold: 0.12,
  },
);

revealElements.forEach(function (element) {
  revealObserver.observe(element);
});

/* =========================
   CUSTOM CURSOR
========================= */

const cursorDot = document.querySelector(".cursor-dot");

const cursorOutline = document.querySelector(".cursor-outline");

let mouseX = 0;
let mouseY = 0;

let outlineX = 0;
let outlineY = 0;

document.addEventListener("mousemove", function (event) {
  mouseX = event.clientX;
  mouseY = event.clientY;

  cursorDot.style.left = mouseX + "px";

  cursorDot.style.top = mouseY + "px";
});

function animateCursor() {
  outlineX += (mouseX - outlineX) * 0.15;

  outlineY += (mouseY - outlineY) * 0.15;

  cursorOutline.style.left = outlineX + "px";

  cursorOutline.style.top = outlineY + "px";

  requestAnimationFrame(animateCursor);
}

animateCursor();

/* Cursor hover effect */

const hoverElements = document.querySelectorAll(
  "a, button, .skill-card, .project-card, .cert-card",
);

hoverElements.forEach(function (element) {
  element.addEventListener("mouseenter", function () {
    cursorOutline.classList.add("hover");
  });

  element.addEventListener("mouseleave", function () {
    cursorOutline.classList.remove("hover");
  });
});

/* =========================
   BACK TO TOP
========================= */

const backTop = document.getElementById("backTop");

backTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

/* =========================
   HERO PARALLAX
========================= */

const heroVisual = document.querySelector(".hero-visual");

document.addEventListener("mousemove", function (event) {
  if (window.innerWidth <= 850 || !heroVisual) {
    return;
  }

  const x = (event.clientX / window.innerWidth - 0.5) * 10;

  const y = (event.clientY / window.innerHeight - 0.5) * 10;

  heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});

/* =========================
   PROJECT MOCKUP TILT
========================= */

const browserWindow = document.querySelector(".browser-window");

if (browserWindow) {
  browserWindow.addEventListener("mousemove", function (event) {
    if (window.innerWidth <= 850) {
      return;
    }

    const rect = browserWindow.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;

    const centerY = rect.top + rect.height / 2;

    const rotateX = (event.clientY - centerY) / 35;

    const rotateY = (centerX - event.clientX) / 35;

    browserWindow.style.transform = `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.01)`;
  });

  browserWindow.addEventListener("mouseleave", function () {
    browserWindow.style.transform = "rotate(-2deg)";
  });
}

/* =========================
   CURRENT YEAR
========================= */

const footerText = document.querySelector("footer p");

if (footerText) {
  footerText.innerHTML = `© ${new Date().getFullYear()} Dhanusree. Designed & built with HTML, CSS & JavaScript.`;
}
