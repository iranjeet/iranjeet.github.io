(() => {
  "use strict";

  const preloader = document.getElementById("preloader");
  const nav = document.querySelector(".nav-wrapper");
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']")];

  window.addEventListener("load", () => {
    window.setTimeout(() => preloader?.classList.add("loaded"), 250);
  });

  const updateNav = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuToggle.classList.toggle("active", open);
    mainNav?.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.classList.remove("active");
      mainNav?.classList.remove("open");
      document.body.classList.remove("menu-open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(element);
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-40% 0px -55%", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
