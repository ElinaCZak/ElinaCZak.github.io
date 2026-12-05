/* =====================================================================
   main.js: the interactive extras. All the page's text lives in
   index.html, so the site still reads fine if this file never runs.
   This file only adds:
     • rendered math (KaTeX)
     • the phone menu
     • the highlight on the section you're reading
     • gentle fade-ins as you scroll
   ===================================================================== */

(function () {
  "use strict";

  const byId = function (id) { return document.getElementById(id); };

  /* ---------- Render the LaTeX written between $$ ... $$ ---------- */
  function renderMath() {
    if (typeof renderMathInElement !== "function") return; // KaTeX didn't load: the LaTeX source stays visible
    renderMathInElement(byId("main"), {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }

  /* ---------- Phone menu ---------- */
  function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = byId("nav-links");
    if (!toggle || !links) return;
    function setOpen(open) {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () { setOpen(!links.classList.contains("open")); });
    links.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Header border + highlight the section you're reading ---------- */
  function setupScrollSpy() {
    const header = document.querySelector(".site-header");
    const navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    const sections = navLinks
      .map(function (a) { return byId(a.getAttribute("href").slice(1)); })
      .filter(Boolean);
    let current = null, ticking = false;

    function update() {
      ticking = false;
      header.classList.toggle("scrolled", window.scrollY > 10);

      // The active section is the last one whose top has passed 35% down the screen
      const line = window.innerHeight * 0.35;
      let active = null;
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= line) active = s;
      });
      // At the very bottom, the last section wins (Contact is short)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1];
      }
      if (active === current) return;
      current = active;
      navLinks.forEach(function (a) {
        const on = active && a.getAttribute("href") === "#" + active.id;
        a.classList.toggle("active", !!on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Fade each section in, once, as you scroll to it ---------- */
  function setupReveal() {
    const items = document.querySelectorAll("main .section");
    items.forEach(function (n) { n.classList.add("reveal"); });
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Start ---------- */
  renderMath();
  setupNav();
  setupReveal();

  // Opened with a link like index.html#projects? Re-jump now that the math has rendered.
  if (location.hash.length > 1) {
    const target = byId(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      target.classList.add("visible");
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }
  setupScrollSpy();
  window.__siteReady = true; // tells the safety timer in index.html that all is well
})();
