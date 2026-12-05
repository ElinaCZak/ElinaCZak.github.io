/* =====================================================================
   main.js: takes the text from content.js and puts it on the page.
   You normally won't need to edit this file.
   ===================================================================== */

(function () {
  "use strict";

  // Create an element with an optional class and text
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  const byId = function (id) { return document.getElementById(id); };

  // A link, or a muted "(link coming soon)" label if url is empty
  function linkOrPending(label, url) {
    if (url) {
      const a = el("a", null, label + " →");
      a.href = url;
      // Outside websites and PDFs open in a new tab
      if (/^https?:/.test(url) || /\.pdf$/i.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
      return a;
    }
    return el("span", "pending", label + " (link coming soon)");
  }

  function shortUrl(url) {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }

  // Render a LaTeX string as display math
  function formula(tex) {
    const box = el("div", "result-formula");
    if (window.katex) {
      katex.render(tex, box, { displayMode: true, throwOnError: false });
    } else {
      box.textContent = tex; // KaTeX didn't load (offline?)
    }
    return box;
  }

  /* ---------- Build the page ---------- */
  function build(site) {
    // Simple fields: elements with data-field="name" etc.
    document.querySelectorAll("[data-field]").forEach(function (node) {
      const value = site[node.dataset.field];
      if (typeof value === "string") node.textContent = value;
    });

    // Favourite results
    const results = byId("results-list");
    (site.results || []).forEach(function (r) {
      const item = el("div", "result");
      item.appendChild(formula(r.formula));
      item.appendChild(el("h3", null, r.name));
      item.appendChild(el("p", null, r.note));
      results.appendChild(item);
    });

    // Research
    const res = site.research;
    if (res) {
      const box = byId("research-entry");
      box.appendChild(el("p", "cite-status", res.status));
      box.appendChild(el("h3", "cite-title", res.title));
      box.appendChild(el("p", "cite-author", res.author));
      box.appendChild(el("p", "cite-summary", res.summary));
      const row = el("div", "link-row");
      (res.links || []).forEach(function (l) { row.appendChild(linkOrPending(l.label, l.url)); });
      box.appendChild(row);
    }

    // Projects
    const projects = byId("projects-list");
    (site.projects || []).forEach(function (p) {
      const item = el("article", "project");
      item.appendChild(el("p", "project-date", p.date));
      const body = el("div");
      body.appendChild(el("h3", null, p.title));
      body.appendChild(el("p", "project-desc", p.description));
      const meta = el("div", "project-meta");
      meta.appendChild(el("span", "tags", (p.tags || []).join(" · ")));
      if (p.link) {
        const label = p.button || "Try the app";
        const btn = el("a", "btn-outline", label + " →");
        btn.href = p.link;
        if (/^https?:/.test(p.link)) {
          btn.target = "_blank";
          btn.rel = "noopener noreferrer";
          btn.setAttribute("aria-label", label + ": " + p.title + " (opens in a new tab)");
        } else {
          btn.setAttribute("aria-label", label + ": " + p.title);
        }
        meta.appendChild(btn);
      }
      body.appendChild(meta);
      item.appendChild(body);
      projects.appendChild(item);
    });

    // Building next
    const next = byId("next-list");
    (site.buildingNext || []).forEach(function (n) {
      const li = el("li");
      li.appendChild(el("strong", null, n.title));
      li.appendChild(el("span", "note", " — " + n.note));
      next.appendChild(li);
    });

    // Coursework
    const terms = byId("terms");
    (site.coursework || []).forEach(function (t) {
      const col = el("div", "term");
      col.appendChild(el("h3", null, t.term));
      const list = el("ul");
      t.courses.forEach(function (c) {
        const li = el("li");
        li.appendChild(el("span", "course-code", c.code));
        li.appendChild(el("span", null, c.name));
        list.appendChild(li);
      });
      col.appendChild(list);
      terms.appendChild(col);
    });

    // Beyond math
    const beyond = byId("beyond-list");
    (site.beyond || []).forEach(function (b) {
      const li = el("li");
      li.appendChild(el("strong", null, b.name));
      if (b.role) li.appendChild(el("span", "role", " (" + b.role + ")"));
      li.appendChild(el("span", "note", " — " + b.text));
      beyond.appendChild(li);
    });

    // Contact
    const c = site.contact || {};
    byId("contact-line").textContent = c.line || "";
    const list = byId("contact-list");
    function addContact(label, text, href) {
      const li = el("li");
      li.appendChild(el("span", "contact-label", label));
      const a = el("a", null, text);
      a.href = href;
      if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
      li.appendChild(a);
      list.appendChild(li);
    }
    if (c.email) addContact("Email", c.email, "mailto:" + c.email);
    if (c.linkedin) addContact("LinkedIn", shortUrl(c.linkedin), c.linkedin);
    if (c.github) addContact("GitHub", shortUrl(c.github), c.github);
    if (c.orcid) addContact("ORCID", shortUrl(c.orcid), c.orcid);
    if (c.resume) byId("resume-link").href = c.resume;

    // Footer
    const f = site.footer || {};
    byId("footer-line").textContent = f.line || "";
    byId("footer-copy").textContent = f.copyright || "";
  }

  /* ---------- Inline LaTeX anywhere else ($...$) ---------- */
  function renderInlineMath() {
    if (typeof renderMathInElement !== "function") return;
    renderMathInElement(byId("main"), {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
      ],
      ignoredClasses: ["result-formula"],
      throwOnError: false,
    });
  }

  /* ---------- Mobile menu + header border ---------- */
  function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = byId("nav-links");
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

      // The active section is the last one whose top has passed 35% down the screen.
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
  if (typeof SITE === "undefined") {
    console.error("content.js didn't load. Check it for a typo (a missing comma or quote).");
    document.documentElement.classList.remove("js"); // show whatever is there
    return;
  }
  build(SITE);
  renderInlineMath();
  setupNav();
  setupReveal();

  // Opened with a link like index.html#projects? Jump there now that content exists.
  if (location.hash.length > 1) {
    const target = byId(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      target.classList.add("visible");
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }
  setupScrollSpy();
})();
