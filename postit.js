/* =============================================================
   POST-IT: the whole page is a pad. Every note fills the screen with one flat colour and holds one thing.
   Scrolling peels each note off to show the next, the same fold as the film.
   postitPage() builds it (called from caseMarkup in script.js); the watcher at the bottom starts it when the project opens.
   Reduced motion: the notes simply stack, one full screen each. Styles in postit.css.
   ============================================================= */
const PAD = { yellow: "#e5e340", pink: "#ff6e8d", teal: "#4fc9be", orange: "#fea92a", blush: "#ffa6c9" };

function postitPage(p) {
  const pos = order.indexOf(p), next = order[(pos + 1) % order.length];
  const film = p.media.find((m) => m.type === "video"), screens = p.media.find((m) => m.type === "screens").items;
  const art = ["pink", "orange", "teal"]; // each mockup sits on its own background colour, so it has no edges
  const note = (colour, cls, body) => `<section class="note note--${cls}" style="--sheet:${PAD[colour]}" data-colour="${PAD[colour]}">${body}</section>`;
  // the campaign line on a mockup, placed on the picture's own grid
  const line = (t) => t ? `<svg viewBox="0 0 ${t.w} ${t.h}" aria-hidden="true"><text x="${t.x}" y="${t.y + t.size * 0.35}" font-size="${t.size}">A little space to think</text></svg>` : "";
  const notes = [
    ...(reduceMotion ? [note("yellow", "line", `<h2>A little space to think</h2>`)] : []), // otherwise it is the loading page (loadingArt in script.js), which fades to the write-up
    note("teal", "story", `${reduceMotion ? "" : `<h2 class="sr-only">${esc(p.title)}</h2>`}<p class="note-big">${esc(p.line)}</p>
      <dl><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Discipline</dt><dd>${esc(p.role)}</dd></div><div><dt>Results</dt>${p.results.map((a) => `<dd>${esc(a)}</dd>`).join("")}</div>
        <div><dt>Awards</dt>${p.awards.map((a) => `<dd>${esc(a)}</dd>`).join("")}</div></dl>`),
    note("orange", "film", `<div class="note-film">${mediaVideoFile(film)}</div>`),
    ...screens.map((s, i) => note(art[i], "art", `<img src="${s.src}" alt="${esc(s.title)}" decoding="async" draggable="false" />${line(s.words)}`)),
    note("blush", "line", `<a href="#${next.id}" data-go="${next.id}" aria-label="Next: ${esc(next.client)}">${esc(next.short || next.client)} →</a>`) // closes as quietly as it opened
  ];
  return `
    <section class="case panel stage-panel pad-page" data-project="${p.id}" data-layout="pad" style="--bg:${reduceMotion ? PAD.yellow : PAD.teal};--fg:#111;--accent:#111;--tone:${tones[p.id]};--sheet:${reduceMotion ? PAD.yellow : PAD.teal};--notes:${notes.length}" data-pad>
      <div class="pad">
        ${caseBar(`(${pad2(pos + 1)} / ${TOTAL})`)}
        ${notes.join("")}
        <div class="pad-flap" aria-hidden="true"></div>
        <button class="pad-corner" type="button" aria-label="Next note"></button>
      </div>
    </section>`;
}

function startPad(page, stage) {
  const $ = (q) => page.querySelector(q);
  const pad = $(".pad"), flap = $(".pad-flap"), corner = $(".pad-corner"), notes = [...page.querySelectorAll(".note")];
  const still = matchMedia("(prefers-reduced-motion: reduce)"), last = notes.length - 1;
  let W = 0, H = 0, step = 1, now = -1, timer = 0, raf = 0, grow = 0, grown = 0, growing = 0, moving = false, target = 0;

  notes.forEach((n, i) => { n.style.zIndex = notes.length - i; });
  const ends = () => { stage.style.backgroundImage = still.matches || flowing() ? "" : `linear-gradient(${notes[0].dataset.colour} 50%, ${notes[last].dataset.colour} 50%)`; };

  /* a flat 45 degree fold from the bottom right corner. d is how far it has travelled */
  function fold(note, d) {
    const k = W + H - d, inside = [], cut = [], box = [[0, 0], [W, 0], [W, H], [0, H]];
    box.forEach((a, i) => {
      const b = box[(i + 1) % 4], sa = a[0] + a[1] - k, sb = b[0] + b[1] - k;
      (sa <= 0 ? inside : cut).push(a);
      if (sa * sb < 0) { const t = sa / (sa - sb), m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; inside.push(m); cut.push(m); }
    });
    const poly = (pts) => pts.length > 2 ? `polygon(${pts.map((q) => `${q[0].toFixed(2)}px ${q[1].toFixed(2)}px`).join(",")})` : "polygon(0 0)";
    note.style.clipPath = d > 0 ? poly(inside) : "none";
    flap.style.clipPath = d > 0 ? poly(cut.map(([x, y]) => [k - y, k - x])) : "polygon(0 0)"; // the lifted piece, mirrored over the fold
  }
  // phones: the project is the page itself, so its height is whatever the browser's bars leave right now
  const tall = () => flowing() ? innerHeight : stage.clientHeight;
  const resolve = (n) => n?.querySelectorAll(".is-unresolved:not([data-on])").forEach((m) => { m.dataset.on = ""; pixelIn(m); });
  const place = () => Math.max(0, Math.min(last, stage.scrollTop / step));
  function draw() {
    if (still.matches || !W) return;
    const at = place(), i = Math.min(last, Math.floor(at + 0.001)), f = Math.max(0, at - i);
    const rest = Math.max(40, Math.min(84, Math.min(W, H) * 0.12));
    if (i !== now) {
      now = i;
      notes.forEach((n, j) => {
        n.style.clipPath = j < i ? "polygon(0 0)" : "none"; // already peeled, or still waiting underneath
        n.classList.toggle("is-under", j > i + 1);
        if (j === i) return;
        n.querySelector("video")?.pause();
        if (n.contains(document.activeElement)) stage.focus({ preventScroll: true }); // keys turn the notes again, instead of playing a film that is out of sight
      });
      flap.style.background = `color-mix(in srgb, ${notes[i].dataset.colour} 72%, #fff)`;
      flap.style.zIndex = notes[i].style.zIndex;
      if (i === last && document.activeElement === corner) stage.focus({ preventScroll: true }); // it is about to go
      corner.hidden = i === last;
    }
    const sheet = notes[Math.min(last, f > 0.8 ? i + 1 : i)].dataset.colour;
    page.style.setProperty("--sheet", sheet);
    if (f > 0.12) resolve(notes[i + 1]);
    if (i || f) resolve(notes[i]);
    if (flowing()) { // whatever a sliding bar uncovers is the note's own colour
      page.style.setProperty("--bg", sheet);
      ["--above", "--below"].forEach((k) => stageBack.style.setProperty(k, sheet));
      stageBack.dataset.ends = `${sheet}|${sheet}`;
    }
    pad.style.setProperty("--amp", sheet === PAD.teal ? PAD.yellow : "#168079"); // the "&" is teal, so on the teal note it turns lime
    // the corner starts lifted; each new note's corner lifts as it lands
    const lifted = i === last ? 0 : rest * grown;
    fold(notes[i], i === last ? 0 : lifted + f * (W + H - lifted));
  }
  function lift(to) {
    grow = to; cancelAnimationFrame(growing);
    const go = () => { grown += (grow - grown) * 0.16; if (Math.abs(grow - grown) < 0.004) grown = grow; else growing = requestAnimationFrame(go); draw(); };
    go();
  }

  /* ---- turning notes. One scroll, swipe or key press turns one note, however hard it is thrown ---- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function halt() { cancelAnimationFrame(raf); clearTimeout(timer); moving = false; done = 1; }
  function glide(to) {
    halt();
    target = to = clamp(to, 0, last);
    const from = stage.scrollTop, end = to * step, far = Math.abs(end - from) / step;
    if (far * step < 1) return;
    if (still.matches) { stage.scrollTop = end; return; }
    const ms = 170 + 170 * Math.min(1, far), t0 = performance.now();
    moving = true; done = 0;
    const go = (t) => {
      const q = done = clamp((t - t0) / ms, 0, 1), e = 1 - Math.pow(1 - q, 3); // sets off at once, lands softly
      stage.scrollTop = from + (end - from) * e;
      if (q < 1 && page.isConnected) raf = requestAnimationFrame(go); else moving = false;
    };
    raf = requestAnimationFrame(go);
  }
  const turn = (dir) => glide((moving ? target : Math.round(place())) + dir);

  // wheel and trackpad: a clear push turns one note. A nudge does nothing, and the rest of that scroll is ignored.
  // The next note needs a short stop, or a fresh push: the scroll dies down, then clearly builds again
  let done = 1, seen = 0, sum = 0, spent = 0, peak = 0, low = 0, rise = 0; // done: how far a turn has got. spent: the way of a scroll that has had its turn
  const onWheel = (e) => {
    if (still.matches || e.ctrlKey || zoomedIn()) return;
    e.preventDefault();
    const d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? step : 1);
    if (!d) return;
    const size = Math.abs(d), dir = Math.sign(d), gap = e.timeStamp - seen;
    seen = e.timeStamp;
    if (spent) {
      if (size > peak) { peak = low = size; rise = 0; }
      low = Math.min(low, size);
      rise = low < peak * 0.45 && size >= low * 2.5 + 16 ? rise + 1 : 0;
      const back = dir !== spent && size >= 10, notch = size >= 80 && gap > 90; // notch: one click of a mouse wheel
      if (!back && !(done === 1 && (gap > 150 || notch || rise >= 3))) return;
      spent = 0; sum = 0;
    }
    if (gap > 240 || sum * dir < 0) sum = 0;
    sum += d;
    if (Math.abs(sum) < 60) return;
    spent = dir; peak = low = size; rise = 0; sum = 0;
    turn(dir);
  };

  // touch: the fold follows the finger, and a flick or a fair pull turns the note
  let finger = null;
  const onDown = (e) => {
    if (still.matches || e.touches.length > 1 || zoomedIn()) { if (finger?.on) glide(finger.home); finger = null; return; }
    const p = e.touches[0];
    finger = { x: p.clientX, y: p.clientY, home: moving ? target : Math.round(place()), on: false, trail: [[e.timeStamp, p.clientY]] };
  };
  const onMove = (e) => {
    if (!finger) return;
    const p = e.touches[0], dx = p.clientX - finger.x, dy = p.clientY - finger.y;
    if (!finger.on) {
      if (Math.hypot(dx, dy) < 14) return;
      if (Math.abs(dx) > Math.abs(dy)) { finger = null; return; } // sideways belongs to the film's timeline
      halt(); finger.on = true; finger.y = p.clientY; finger.from = place();
    }
    if (e.cancelable) e.preventDefault();
    finger.trail = [...finger.trail.filter(([t]) => e.timeStamp - t < 90), [e.timeStamp, p.clientY]];
    stage.scrollTop = step * clamp(finger.from - (p.clientY - finger.y) / (step * 0.85), Math.max(0, finger.home - 1), Math.min(last, finger.home + 1));
  };
  const onUp = (e) => {
    if (!finger?.on) { finger = null; return; }
    const { trail, home } = finger, [t0, y0] = trail[0], [t1, y1] = trail.at(-1), by = place() - home;
    const speed = e.timeStamp - t1 > 80 || t1 === t0 ? 0 : (y0 - y1) / (t1 - t0); // pixels a millisecond, up is on
    finger = null;
    if (Math.abs(speed) > 0.45 && Math.abs(by) > 0.06) glide(home + (Math.sign(speed) === Math.sign(by) ? Math.sign(by) : 0));
    else glide(home + (Math.abs(by) > 0.27 ? Math.sign(by) : 0));
  };
  const onCancel = () => { if (finger?.on) glide(Math.round(place())); finger = null; };

  // anything else that scrolls (the scroll bar, find on page): follow it, then tidy to the nearest note
  const onScroll = () => {
    draw();
    if (still.matches || moving || finger) return;
    clearTimeout(timer);
    timer = setTimeout(() => { if (page.isConnected && !zoomedIn() && !moving && !finger && Math.abs(place() - Math.round(place())) > 0.002) glide(Math.round(place())); }, 250);
  };
  const onKey = (e) => {
    if (loading.matches(".is-up") || still.matches || e.altKey || e.ctrlKey || e.metaKey || /^(VIDEO|INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === " " && e.target.closest?.("button, a, [role=button]")) return;
    const dir = { ArrowDown: 1, PageDown: 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1, " ": e.shiftKey ? -1 : 1 }[e.key];
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    if (e.repeat && moving) return;
    if (dir) turn(dir); else glide(e.key === "Home" ? 0 : last);
  };
  const live = [["scroll", onScroll], ["wheel", onWheel], ["touchstart", onDown], ["touchmove", onMove], ["touchend", onUp], ["touchcancel", onCancel], ["keydown", onKey]];
  live.forEach(([n, f]) => stage.addEventListener(n, f, { passive: !["wheel", "touchmove", "keydown"].includes(n) }));
  // tabbing to something on another note turns to that note
  page.addEventListener("focusin", (e) => { const i = notes.indexOf(e.target.closest(".note")); pad.scrollTop = 0; if (i >= 0 && !moving && i !== Math.round(place()) && !still.matches) glide(i); });
  corner.addEventListener("click", () => turn(1));
  corner.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") lift(1.35); });
  corner.addEventListener("pointerleave", () => lift(1));

  // pinched in, a finger moves around the picture and the notes hold still. Zoomed back out, they turn again
  const onZoom = () => { pad.classList.toggle("is-zoomed", zoomedIn()); if (!zoomedIn()) onScroll(); };
  window.visualViewport?.addEventListener("resize", onZoom);

  const measure = () => {
    if (!page.isConnected || !pad.offsetWidth || stage.matches(".is-pinned")) return; // pinned: closing, so it holds still
    const keep = now < 0 ? 0 : Math.round(place()), wide = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--wide")) || 1;
    page.classList.toggle("is-flat", still.matches);
    page.style.setProperty("--h", `${tall() / wide}px`);
    W = pad.offsetWidth; H = still.matches ? tall() / wide : pad.offsetHeight; step = tall();
    ends();
    if (still.matches) { notes.forEach((n) => { n.style.clipPath = "none"; n.classList.remove("is-under"); }); return; }
    halt();
    if (now >= 0) stage.scrollTop = keep * step;
    now = -1; draw();
  };
  measure();
  setTimeout(() => { if (page.isConnected) lift(1); }, loading.classList.contains("is-up") ? LOADING_HOLD + 800 : 900); // once the page can be seen
  const watch = new ResizeObserver(measure);
  watch.observe(stage);
  window.addEventListener("resize", measure);
  still.addEventListener?.("change", measure);
  return () => {
    watch.disconnect(); window.removeEventListener("resize", measure); window.visualViewport?.removeEventListener("resize", onZoom); still.removeEventListener?.("change", measure); clearTimeout(timer);
    [raf, growing].forEach(cancelAnimationFrame);
    live.forEach(([n, f]) => stage.removeEventListener(n, f));
    stage.style.backgroundImage = "";
  };
}

(() => {
  const stage = document.querySelector("[data-stage]");
  let page = null, stop = null;
  new MutationObserver(() => {
    const now = stage.querySelector("[data-pad]");
    if (now === page) return;
    stop?.(); stop = null; page = now;
    if (page) stop = startPad(page, stage);
  }).observe(stage, { childList: true });
})();
