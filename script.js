const siteHeader = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-panel a");
const heroReveals = document.querySelectorAll(".hero-reveal");
const sectionReveals = document.querySelectorAll(".reveal:not(.hero-reveal)");
const desktopNav = window.matchMedia("(min-width: 64rem)");

function syncMenu() {
  if (!menuButton || !menuPanel || !siteHeader) {
    return;
  }

  if (desktopNav.matches) {
    menuPanel.hidden = false;
    siteHeader.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    return;
  }

  const isOpen = siteHeader.classList.contains("is-open");
  menuPanel.hidden = !isOpen;
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

function toggleMenu() {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-open");
  syncMenu();
}

if (menuButton) {
  menuButton.addEventListener("click", toggleMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!desktopNav.matches && siteHeader) {
      siteHeader.classList.remove("is-open");
      syncMenu();
    }
  });
});

document.addEventListener("click", (event) => {
  if (!siteHeader || desktopNav.matches) {
    return;
  }

  if (!siteHeader.contains(event.target)) {
    siteHeader.classList.remove("is-open");
    syncMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteHeader && siteHeader.classList.contains("is-open")) {
    siteHeader.classList.remove("is-open");
    syncMenu();
    menuButton?.focus();
  }
});

if (typeof desktopNav.addEventListener === "function") {
  desktopNav.addEventListener("change", syncMenu);
} else if (typeof desktopNav.addListener === "function") {
  desktopNav.addListener(syncMenu);
}

document.getElementById("current-year").textContent = String(new Date().getFullYear());

requestAnimationFrame(() => {
  heroReveals.forEach((element) => {
    element.classList.add("is-visible");
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -6% 0px",
    }
  );

  sectionReveals.forEach((element) => observer.observe(element));
} else {
  sectionReveals.forEach((element) => element.classList.add("is-visible"));
}

syncMenu();
