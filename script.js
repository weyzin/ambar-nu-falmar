/* Ambar-nu-Falmar — interações da página */
(function () {
  "use strict";

  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  var progress = document.getElementById("scrollProgress");

  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", y > 40);
    if (progress) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = max > 0 ? (y / max) * 100 + "%" : "0";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    function closeMenu() {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  // vitrine de temas
  var showcase = document.getElementById("showcase");
  if (showcase) {
    var tabs = showcase.querySelectorAll(".sc-tab");
    var panels = showcase.querySelectorAll(".sc-panel");
    function activate(theme) {
      tabs.forEach(function (t) { t.classList.toggle("active", t.getAttribute("data-theme") === theme); });
      panels.forEach(function (p) { p.classList.toggle("active", p.getAttribute("data-panel") === theme); });
    }
    tabs.forEach(function (t) {
      var theme = t.getAttribute("data-theme");
      t.addEventListener("click", function () { activate(theme); });
      t.addEventListener("mouseenter", function () { activate(theme); });
    });
  }

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function () { entry.target.classList.add("visible"); }, i * 60);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }
})();
