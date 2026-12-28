/* =============================================================
   POST-IT: a blank note to write on, with a corner to peel. Styles in postit.css.
   postitPad() draws it (called from caseMarkup in script.js); the watcher at the bottom starts it when the project opens.
   ============================================================= */
const PAD_COLOURS = ["#e5e33f", "#ff6f8d", "#4fc8bd", "#ffa92b"]; // the campaign's yellow, pink, teal, orange

function postitPad(p, bar) {
  const line = "A little space to think";
  return `<div class="pad" data-pad>
        <div class="pad-sheet" data-under aria-hidden="true"><p class="pad-line">${line}</p></div>
        <div class="pad-sheet pad-sheet--top" data-top><h2 class="pad-line">${line}</h2><canvas class="pad-ink" aria-hidden="true"></canvas></div>
        <div class="pad-flap" aria-hidden="true"></div>
        <button class="pad-corner" type="button" aria-label="Peel off this note for a clean one"></button>
        <button class="pad-write" type="button" aria-pressed="false">Write</button>
        ${bar}
      </div>
      <div class="pad-foot"><p class="case-sub">${p.client}</p><button class="pad-down" type="button">The work<i aria-hidden="true">↓</i></button></div>`;
}

function startPad(pad, stage) {
  const $ = (q) => pad.querySelector(q);
  const under = $("[data-under]"), top = $("[data-top]"), flap = $(".pad-flap"), corner = $(".pad-corner"), ink = $(".pad-ink");
  const panel = pad.closest(".stage-panel"), ctx = ink.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 0, H = 0, lift = 0, sheet = 0, strokes = [], stroke = null, raf = 0, busy = false, hover = false, writing = false;

  const rest = () => Math.max(44, Math.min(84, Math.min(W, H) * 0.12));
  const colour = (n) => PAD_COLOURS[n % PAD_COLOURS.length];
  // pointer position inside the note, whatever the page is scaled to
  const at = (e) => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };

  /* the peel: a flat 45 degree fold from the bottom right corner. d is how far it has travelled */
  function fold(d) {
    lift = d;
    const k = W + H - d, inside = [], cut = [];
    const box = [[0, 0], [W, 0], [W, H], [0, H]];
    box.forEach((a, i) => {
      const b = box[(i + 1) % 4], sa = a[0] + a[1] - k, sb = b[0] + b[1] - k;
      (sa <= 0 ? inside : cut).push(a);
      if (sa * sb < 0) { const t = sa / (sa - sb), m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; inside.push(m); cut.push(m); }
    });
    const poly = (pts) => pts.length > 2 ? `polygon(${pts.map((q) => `${q[0].toFixed(2)}px ${q[1].toFixed(2)}px`).join(",")})` : "polygon(0 0)";
    top.style.clipPath = d > 0 ? poly(inside) : "none";
    flap.style.clipPath = poly(cut.map(([x, y]) => [k - y, k - x])); // the lifted piece, mirrored over the fold
  }
  function paint() {
    const c = colour(sheet);
    top.style.background = c;
    under.style.background = colour(sheet + 1);
    flap.style.background = `color-mix(in srgb, ${c} 72%, #fff)`;
    panel.style.setProperty("--sheet", c);
    // bouncing past the top shows the note's colour, past the bottom shows white
    stage.style.backgroundImage = `linear-gradient(${c} 50%, #fff 50%)`;
  }
  function glide(to, ms, ease, done) {
    cancelAnimationFrame(raf);
    const from = lift;
    if (still.matches) { fold(to); done?.(); return; }
    let t0;
    const step = (now) => {
      if (!pad.isConnected) return;
      t0 ??= now;
      const t = Math.min(1, (now - t0) / ms);
      fold(from + (to - from) * ease(t));
      if (t < 1) raf = requestAnimationFrame(step); else done?.();
    };
    raf = requestAnimationFrame(step);
  }
  const out = (t) => 1 - Math.pow(1 - t, 4), both = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const settle = () => glide(rest() * (hover ? 1.35 : 1), 520, out);
  function peel() {
    if (busy) return;
    busy = true; stroke = null;
    glide(W + H, lift > rest() * 2 ? 700 : 950, lift > rest() * 2 ? out : both, () => {
      sheet += 1; strokes = []; busy = false;
      paint(); redraw(); fold(0); settle();
    });
  }

  /* the pen. Points are kept from the middle of the note, so a drawing stays put when the window changes size */
  function trace(s, from = 1) {
    ctx.beginPath();
    const p = s.map(([x, y]) => [x + W / 2, y + H / 2]);
    if (p.length === 1) { ctx.arc(p[0][0], p[0][1], ctx.lineWidth / 2, 0, 7); ctx.fill(); return; }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    ctx.moveTo(...(from < 2 ? p[0] : mid(p[from - 2], p[from - 1])));
    for (let i = from; i < p.length; i += 1) ctx.quadraticCurveTo(...p[i - 1], ...mid(p[i - 1], p[i]));
    ctx.stroke();
  }
  function redraw() {
    const r = pad.getBoundingClientRect(), k = Math.min(3, (devicePixelRatio || 1) * (r.width / W || 1));
    ink.width = Math.round(W * k); ink.height = Math.round(H * k);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.lineCap = ctx.lineJoin = "round"; ctx.strokeStyle = ctx.fillStyle = "#111"; ctx.lineWidth = W < 700 ? 3 : 3.5;
    strokes.forEach((s) => trace(s));
  }
  const spot = (e) => { const [x, y] = at(e); return [x - W / 2, y - H / 2]; };
  top.addEventListener("pointerdown", (e) => {
    if (busy || stroke || e.button || !e.isPrimary) return;
    if (e.pointerType !== "mouse" && !writing) return; // on a touch screen a finger scrolls, until "Write" is on
    stroke = [spot(e)]; stroke.id = e.pointerId;
    top.setPointerCapture(e.pointerId);
  });
  top.addEventListener("pointermove", (e) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    const n = stroke.length, more = e.getCoalescedEvents?.() || [];
    (more.length ? more : [e]).forEach((m) => stroke.push(spot(m)));
    if (n === 1) strokes.push(stroke);
    trace(stroke, n);
  });
  const lift_ = (e) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    if (stroke.length === 1 && e.type === "pointerup") { strokes.push(stroke); trace(stroke); }
    stroke = null;
  };
  top.addEventListener("pointerup", lift_);
  top.addEventListener("pointercancel", lift_);

  const write = $(".pad-write");
  write.addEventListener("click", () => {
    writing = !writing;
    pad.classList.toggle("is-writing", writing);
    write.setAttribute("aria-pressed", writing);
    write.textContent = writing ? "Done" : "Write";
  });

  /* the corner: click it, press Enter on it, or drag it */
  let drag = null, dragged = false;
  corner.addEventListener("pointerenter", (e) => { if (e.pointerType === "touch") return; hover = true; if (!busy && !drag) settle(); });
  corner.addEventListener("pointerleave", () => { hover = false; if (!busy && !drag) settle(); });
  corner.addEventListener("pointerdown", (e) => { if (busy || e.button || !e.isPrimary) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; dragged = false; corner.setPointerCapture(e.pointerId); });
  corner.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!dragged && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    dragged = true; cancelAnimationFrame(raf);
    const [x, y] = at(e);
    fold(Math.max(rest() * 0.5, (W - x + H - y) / 2));
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    if (!dragged) return;
    hover = false;
    if (e.type === "pointerup" && lift > Math.min(W, H) * 0.3) peel(); else settle();
  };
  corner.addEventListener("pointerup", drop);
  corner.addEventListener("pointercancel", drop);
  corner.addEventListener("click", () => { if (dragged) dragged = false; else peel(); });

  panel.querySelector(".pad-down").addEventListener("click", () => {
    const foot = panel.querySelector(".pad-foot"), y = foot.getBoundingClientRect().top - stage.getBoundingClientRect().top + stage.scrollTop;
    stage.scrollTo({ top: y, behavior: still.matches ? "auto" : "smooth" });
  });

  const measure = () => {
    if (!pad.isConnected || !pad.offsetWidth) return;
    const first = !W;
    W = pad.offsetWidth; H = pad.offsetHeight;
    pad.style.setProperty("--grab", `${Math.round(rest() * 1.3)}px`);
    redraw();
    if (first) { fold(0); setTimeout(() => { if (!busy && !drag) settle(); }, still.matches ? 0 : 900); }
    else if (!busy && !drag) { cancelAnimationFrame(raf); fold(rest()); }
  };
  paint(); measure();
  const watch = new ResizeObserver(measure);
  watch.observe(pad);
  return () => { watch.disconnect(); cancelAnimationFrame(raf); stage.style.backgroundImage = ""; };
}

(() => {
  const stage = document.querySelector("[data-stage]");
  let pad = null, stop = null;
  new MutationObserver(() => {
    const now = stage.querySelector("[data-pad]");
    if (now === pad) return;
    stop?.(); stop = null; pad = now;
    if (pad) stop = startPad(pad, stage);
  }).observe(stage, { childList: true });
})();
