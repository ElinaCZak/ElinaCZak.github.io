/* =====================================================================
   taylor.js: the Taylor Series Visualizer

   The Taylor polynomial of degree n for f, centred at a, is
       T_n(x) = sum_{k=0}^{n} c_k (x - a)^k,   where c_k = f^(k)(a) / k!
   For each function below we know the k-th derivative exactly, so the
   coefficients are computed from closed forms (no numerical guessing).
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- 1. The math ---------- */

  // k! for k = 0..20 (20! still fits exactly in a JavaScript number)
  const FACT = [1];
  for (let k = 1; k <= 20; k++) FACT[k] = FACT[k - 1] * k;

  const FUNCS = {
    sin: {
      tex: "\\sin x",
      f: Math.sin,
      // derivatives of sin cycle: sin, cos, -sin, -cos, ... = sin(a + kπ/2)
      coef: function (k, a) { return Math.sin(a + (k * Math.PI) / 2) / FACT[k]; },
      view: { x: [-10, 10], y: [-3, 3] },
      aRange: [-6, 6],
    },
    cos: {
      tex: "\\cos x",
      f: Math.cos,
      coef: function (k, a) { return Math.cos(a + (k * Math.PI) / 2) / FACT[k]; },
      view: { x: [-10, 10], y: [-3, 3] },
      aRange: [-6, 6],
    },
    exp: {
      tex: "e^x",
      f: Math.exp,
      // every derivative of e^x is e^x
      coef: function (k, a) { return Math.exp(a) / FACT[k]; },
      view: { x: [-6, 4], y: [-2, 12] },
      aRange: [-4, 2.5],
    },
    ln: {
      tex: "\\ln(1+x)",
      f: function (x) { return x > -1 ? Math.log1p(x) : NaN; },
      // f^(k)(a) = (-1)^(k+1) (k-1)! / (1+a)^k, so c_k = (-1)^(k+1) / (k (1+a)^k)
      coef: function (k, a) {
        if (k === 0) return Math.log1p(a);
        return ((k % 2 ? 1 : -1) / k) / Math.pow(1 + a, k);
      },
      view: { x: [-1.5, 6], y: [-4, 3] },
      aRange: [-0.75, 4],
      // the series only converges for |x - a| < 1 + a (distance to the problem at x = -1)
      radius: function (a) { return 1 + a; },
    },
  };

  function coefficients(fn, n, a) {
    const c = [];
    for (let k = 0; k <= n; k++) c.push(FUNCS[fn].coef(k, a));
    return c;
  }

  // Horner's method: c0 + t(c1 + t(c2 + ...)), with t = x - a
  function evalPoly(c, x, a) {
    const t = x - a;
    let s = 0;
    for (let k = c.length - 1; k >= 0; k--) s = s * t + c[k];
    return s;
  }

  /* ---------- 2. The formula as LaTeX ---------- */

  // Round to 4 significant figures, written nicely for LaTeX
  function num(v) {
    const abs = Math.abs(v);
    if (abs >= 1e-3 && abs < 1e5) return String(parseFloat(abs.toPrecision(4)));
    const parts = abs.toExponential(3).split("e");
    return parseFloat(parts[0]) + " \\times 10^{" + parseInt(parts[1], 10) + "}";
  }

  // One term (without its sign) and its sign
  function termsAtZero(fn, n) {
    // Exact forms when the centre is 0 (Maclaurin series)
    const out = [];
    for (let k = 0; k <= n; k++) {
      let sign = 0, body = "";
      const xk = k === 1 ? "x" : "x^{" + k + "}";
      if (fn === "sin" && k % 2 === 1) {
        sign = ((k - 1) / 2) % 2 ? -1 : 1;
        body = k === 1 ? "x" : "\\frac{" + xk + "}{" + k + "!}";
      } else if (fn === "cos" && k % 2 === 0) {
        sign = (k / 2) % 2 ? -1 : 1;
        body = k === 0 ? "1" : "\\frac{" + xk + "}{" + k + "!}";
      } else if (fn === "exp") {
        sign = 1;
        body = k === 0 ? "1" : k === 1 ? "x" : "\\frac{" + xk + "}{" + k + "!}";
      } else if (fn === "ln" && k >= 1) {
        sign = k % 2 ? 1 : -1;
        body = k === 1 ? "x" : "\\frac{" + xk + "}{" + k + "}";
      }
      if (sign) out.push({ sign: sign, body: body });
    }
    return out;
  }

  function termsGeneral(c, a) {
    const base = a < 0 ? "(x + " + num(-a) + ")" : "(x - " + num(a) + ")";
    const out = [];
    c.forEach(function (v, k) {
      if (Math.abs(v) < 1e-12) return; // skip zero terms (e.g. sin(a + kπ/2) = 0)
      const coefStr = num(v);
      const power = k === 0 ? "" : k === 1 ? base : base + "^{" + k + "}";
      let body;
      if (k === 0) body = coefStr;
      else if (coefStr === "1") body = power;
      else body = coefStr + "\\," + power;
      out.push({ sign: v < 0 ? -1 : 1, body: body });
    });
    return out;
  }

  function polyTex(fn, n, a, c) {
    const terms = a === 0 ? termsAtZero(fn, n) : termsGeneral(c, a);
    let s = "";
    // Each term is wrapped in { } so long formulas only wrap *between* terms
    terms.forEach(function (t, i) {
      const body = "{" + t.body.replace(/\\frac/g, "\\dfrac") + "}";
      if (i === 0) s += (t.sign < 0 ? "-" : "") + body;
      else s += (t.sign < 0 ? " - " : " + ") + body;
    });
    if (!s) s = "0";
    return FUNCS[fn].tex + " \\approx T_{" + n + "}(x) = " + s;
  }

  /* ---------- 3. Drawing the graph ---------- */

  const canvas = document.getElementById("graph");
  const ctx = canvas.getContext("2d");
  const ACCENT = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#5FD3BC";
  let W = 0, H = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // A tidy grid spacing: 1, 2 or 5 times a power of ten
  function niceStep(range, targetLines) {
    const raw = range / targetLines;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : 5) * p;
  }

  function draw() {
    const F = FUNCS[state.fn];
    const v = F.view;
    const x0 = v.x[0], x1 = v.x[1], y0 = v.y[0], y1 = v.y[1];
    // math coordinates → pixels
    const px = function (x) { return ((x - x0) / (x1 - x0)) * W; };
    const py = function (y) { return H - ((y - y0) / (y1 - y0)) * H; };

    ctx.clearRect(0, 0, W, H);

    // Interval of convergence (ln only)
    if (F.radius) {
      const r = F.radius(state.a);
      ctx.fillStyle = "rgba(95, 211, 188, 0.06)";
      ctx.fillRect(px(state.a - r), 0, px(state.a + r) - px(state.a - r), H);
      ctx.fillStyle = "rgba(95, 211, 188, 0.7)";
      ctx.font = "12px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("interval of convergence", Math.max(6, px(state.a - r) + 6), 18);
    }

    // Grid
    const sx = niceStep(x1 - x0, Math.max(4, W / 70));
    const sy = niceStep(y1 - y0, Math.max(4, H / 60));
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(245, 247, 250, 0.05)";
    ctx.beginPath();
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) { ctx.moveTo(Math.round(px(x)) + 0.5, 0); ctx.lineTo(Math.round(px(x)) + 0.5, H); }
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) { ctx.moveTo(0, Math.round(py(y)) + 0.5); ctx.lineTo(W, Math.round(py(y)) + 0.5); }
    ctx.stroke();

    // Axes
    ctx.strokeStyle = "rgba(245, 247, 250, 0.3)";
    ctx.beginPath();
    const ax = Math.round(py(0)) + 0.5, ay = Math.round(px(0)) + 0.5;
    ctx.moveTo(0, ax); ctx.lineTo(W, ax);
    ctx.moveTo(ay, 0); ctx.lineTo(ay, H);
    ctx.stroke();

    // Tick labels
    ctx.fillStyle = "rgba(163, 175, 196, 0.75)";
    ctx.font = "11px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const labelY = Math.min(Math.max(ax + 5, 4), H - 16);
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) {
      if (Math.abs(x) < 1e-9 || px(x) < 14 || px(x) > W - 14) continue; // skip 0 and clipped edge labels
      ctx.fillText(+x.toFixed(6), px(x), labelY);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const labelX = Math.min(Math.max(ay - 6, 26), W - 4);
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) {
      if (Math.abs(y) < 1e-9 || py(y) < 10 || py(y) > H - 10) continue;
      ctx.fillText(+y.toFixed(6), labelX, py(y));
    }

    // Vertical guide at the centre
    ctx.strokeStyle = "rgba(95, 211, 188, 0.35)";
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(Math.round(px(state.a)) + 0.5, 0);
    ctx.lineTo(Math.round(px(state.a)) + 0.5, H);
    ctx.stroke();
    ctx.setLineDash([]);

    // A curve: sample every ~1.5px, skip where undefined, clamp far-off values
    function plot(g, color, width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.beginPath();
      let pen = false;
      const n = Math.ceil(W / 1.5);
      for (let i = 0; i <= n; i++) {
        const x = x0 + (i / n) * (x1 - x0);
        const y = g(x);
        if (!isFinite(y)) { pen = false; continue; }
        const Y = Math.max(-H, Math.min(2 * H, py(y))); // keep coordinates sane off-screen
        if (pen) ctx.lineTo(px(x), Y); else { ctx.moveTo(px(x), Y); pen = true; }
      }
      ctx.stroke();
    }

    plot(F.f, "rgba(245, 247, 250, 0.85)", 2);
    const c = state.c;
    plot(function (x) { return evalPoly(c, x, state.a); }, ACCENT, 2.25);

    // The point (a, f(a)) where polynomial and function agree
    const fa = F.f(state.a);
    if (isFinite(fa)) {
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.arc(px(state.a), py(fa), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ---------- 4. Controls ---------- */

  const centre = document.getElementById("centre");
  const terms = document.getElementById("terms");
  const centreVal = document.getElementById("centre-val");
  const termsVal = document.getElementById("terms-val");
  const buttons = Array.prototype.slice.call(document.querySelectorAll(".segmented button"));
  const polyEl = document.getElementById("poly");
  const generalEl = document.getElementById("general");

  // Start state, optionally from the address bar: taylor.html?f=ln&a=0&n=8
  const q = new URLSearchParams(location.search);
  const state = {
    fn: FUNCS[q.get("f")] ? q.get("f") : "sin",
    a: parseFloat(q.get("a")) || 0,
    n: q.has("n") ? Math.max(0, Math.min(20, parseInt(q.get("n"), 10) || 0)) : 5,
    c: [],
  };

  function tex(str, el, display) {
    if (window.katex) katex.render(str, el, { displayMode: !!display, throwOnError: false });
    else el.textContent = str;
  }

  function clampCentre() {
    const r = FUNCS[state.fn].aRange;
    state.a = Math.max(r[0], Math.min(r[1], Math.round(state.a * 4) / 4));
    centre.min = r[0];
    centre.max = r[1];
    centre.value = state.a;
  }

  function update() {
    state.c = coefficients(state.fn, state.n, state.a);
    centreVal.textContent = state.a.toFixed(2).replace(/\.?0+$/, "") || "0";
    termsVal.textContent = state.n;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.fn === state.fn)); });
    tex(polyTex(state.fn, state.n, state.a, state.c), polyEl, false);
    tex(FUNCS[state.fn].tex, document.getElementById("legend-f"), false);
    tex("T_{" + state.n + "}(x)", document.getElementById("legend-t"), false);
    draw();
  }

  buttons.forEach(function (b) {
    tex(b.dataset.tex, b, false);
    b.addEventListener("click", function () {
      state.fn = b.dataset.fn;
      clampCentre();
      update();
    });
  });
  centre.addEventListener("input", function () { state.a = parseFloat(centre.value); update(); });
  terms.addEventListener("input", function () { state.n = parseInt(terms.value, 10); update(); });

  // Click or tap the graph to move the centre there
  canvas.addEventListener("pointerdown", function (e) {
    const rect = canvas.getBoundingClientRect();
    const v = FUNCS[state.fn].view.x;
    state.a = v[0] + ((e.clientX - rect.left) / rect.width) * (v[1] - v[0]);
    clampCentre();
    update();
  });

  tex("T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}\\,(x-a)^k", generalEl, true);

  if ("ResizeObserver" in window) {
    new ResizeObserver(function () { resize(); draw(); }).observe(canvas);
  } else {
    window.addEventListener("resize", function () { resize(); draw(); });
  }

  terms.value = state.n;
  clampCentre();
  resize();
  update();

  // Exposed for testing in the browser console, e.g. Taylor.evalPoly(...)
  window.Taylor = { FUNCS: FUNCS, coefficients: coefficients, evalPoly: evalPoly, polyTex: polyTex };
})();
