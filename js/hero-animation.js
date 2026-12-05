/* =====================================================================
   hero-animation.js: the curve and tangent line behind your name

   A smooth function f (a sum of three sine waves) is traced slowly
   from left to right. A point rides along the leading edge, carrying
   its tangent line, whose slope is the exact derivative f'(x).
   When the curve is finished, it fades and a new one is drawn.
   ===================================================================== */

(function () {
  "use strict";

  const canvas = document.querySelector(".hero-canvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const content = hero.querySelector(".hero-content"); // the name + tagline block
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Colours come from the CSS, so changing --accent changes the tangent too
  const ACCENT = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#5FD3BC";

  // Tuning knobs
  const TRACE_TIME = 16;   // seconds to draw one curve
  const HOLD_TIME = 2.5;   // seconds to rest on the finished curve
  const FADE_TIME = 2.5;   // seconds to fade out
  const CURVE_ALPHA = 0.16; // faintness of the curve (it passes behind the text, so keep it low)
  const TANGENT_ALPHA = 0.5;

  // f(u) = Σ a_k sin(2π w_k u + p_k), for u in [0, 1]
  const WAVES = [
    { a: 1.0, w: 1.1, p: 0 },
    { a: 0.45, w: 2.3, p: 0 },
    { a: 0.2, w: 3.7, p: 0 },
  ];
  const NORM = WAVES.reduce(function (s, k) { return s + k.a; }, 0);

  let W, H, dpr, x0, span, cy, amp, tanLen, small, stepPx, frameGap, sinceDraw = 0;
  let t, phase, alpha;
  let running = false, visible = true, lastT = 0, rafId = null;

  function randomizePhases() {
    WAVES.forEach(function (k) { k.p = Math.random() * Math.PI * 2; });
  }

  function f(u) {
    let s = 0;
    for (let i = 0; i < WAVES.length; i++) {
      const k = WAVES[i];
      s += k.a * Math.sin(2 * Math.PI * k.w * u + k.p);
    }
    return s / NORM;
  }
  // exact derivative df/du
  function df(u) {
    let s = 0;
    for (let i = 0; i < WAVES.length; i++) {
      const k = WAVES[i];
      s += k.a * 2 * Math.PI * k.w * Math.cos(2 * Math.PI * k.w * u + k.p);
    }
    return s / NORM;
  }

  // u ∈ [0,1] → screen coordinates
  const X = function (u) { return x0 + u * span; };
  const Y = function (u) { return cy - amp * f(u); };
  const slope = function (u) { return (-amp * df(u)) / span; }; // dy/dx on screen

  /* ---------- Geometry ---------- */
  function setup() {
    W = hero.clientWidth;
    H = hero.clientHeight;
    small = W < 700;
    // Phones: fewer pixels to fill and fewer frames. It's slow, so it looks the same.
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    stepPx = small ? 4 : 3;
    frameGap = small ? 0.028 : 0; // just under 1/30 s, so 60Hz screens draw every 2nd frame
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    x0 = -0.04 * W;          // start just off the left edge
    span = 1.08 * W;         // end just off the right edge, so it fills the full width
    // The curve weaves through the middle of the name + tagline block
    cy = H * 0.45;
    if (content) {
      const h = hero.getBoundingClientRect(), c = content.getBoundingClientRect();
      if (c.height > 0) cy = c.top - h.top + c.height * 0.45;
    }
    amp = Math.min(H * 0.2, W * 0.3, 190); // big enough to pass above and below the text
    tanLen = Math.max(140, Math.min(W * 0.24, 300));
  }

  function restart() {
    randomizePhases();
    t = 0;
    phase = "trace";
    alpha = 1;
  }

  /* ---------- Drawing ---------- */
  function drawCurve(uEnd) {
    if (uEnd <= 0) return;
    ctx.strokeStyle = "rgba(245, 247, 250, " + CURVE_ALPHA + ")";
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    const steps = Math.max(2, Math.ceil((uEnd * span) / stepPx)); // one point every few pixels
    for (let i = 0; i <= steps; i++) {
      const u = (i / steps) * uEnd;
      if (i === 0) ctx.moveTo(X(u), Y(u)); else ctx.lineTo(X(u), Y(u));
    }
    ctx.stroke();
  }

  function drawTangent(u) {
    const px = X(u), py = Y(u), m = slope(u);
    const len = Math.sqrt(1 + m * m);
    const dx = (tanLen / 2) / len, dy = (tanLen / 2) * m / len;

    // line fades out toward both ends
    const g = ctx.createLinearGradient(px - dx, py - dy, px + dx, py + dy);
    g.addColorStop(0, "rgba(95, 211, 188, 0)");
    g.addColorStop(0.5, ACCENT);
    g.addColorStop(1, "rgba(95, 211, 188, 0)");
    ctx.globalAlpha = alpha * TANGENT_ALPHA;
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(px - dx, py - dy);
    ctx.lineTo(px + dx, py + dy);
    ctx.stroke();

    // the point of tangency
    ctx.globalAlpha = alpha * 0.9;
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // gentle ease-in-out so each curve starts and ends slowly
  function ease(s) { return 0.5 - 0.5 * Math.cos(Math.PI * s); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const s = phase === "trace" ? ease(Math.min(1, t / TRACE_TIME)) : 1;
    ctx.globalAlpha = alpha;
    drawCurve(s);
    ctx.globalAlpha = 1;
    if (phase === "trace" || phase === "hold") drawTangent(s);
  }

  /* ---------- Main loop ---------- */
  function step(dt) {
    t += dt;
    if (phase === "trace" && t >= TRACE_TIME) { phase = "hold"; t = 0; }
    else if (phase === "hold" && t >= HOLD_TIME) { phase = "fade"; t = 0; }
    else if (phase === "fade") {
      alpha = Math.max(0, 1 - t / FADE_TIME);
      if (alpha === 0) restart();
    }
  }

  function frame(now) {
    const dt = Math.max(0, Math.min(0.05, (now - lastT) / 1000 || 0)); // cap jumps after tab switches
    lastT = now;
    step(dt);
    sinceDraw += dt;
    if (sinceDraw >= frameGap) { sinceDraw = 0; draw(); } // ~30fps on phones
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduceMotion) return;
    running = true;
    lastT = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }
  function updateRunning() {
    if (visible && !document.hidden) start(); else stop();
  }

  // Reduced motion: one finished curve with a single tangent, no movement
  function drawStatic() {
    ctx.clearRect(0, 0, W, H);
    alpha = 1;
    drawCurve(1);
    drawTangent(0.62);
  }

  /* ---------- Start up ---------- */
  setup();
  restart();
  if (reduceMotion) {
    WAVES[0].p = 0.6; WAVES[1].p = 2.1; WAVES[2].p = 4.0; // a pleasant fixed shape
    drawStatic();
  } else {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        updateRunning();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", updateRunning);
    updateRunning();
  }

  // Resize the canvas whenever the hero changes size
  let resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      setup();
      if (reduceMotion) drawStatic(); else draw();
    }, 150);
  }
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(onResize);
    ro.observe(hero);
    if (content) ro.observe(content); // e.g. when the web fonts finish loading
  } else window.addEventListener("resize", onResize);
})();
