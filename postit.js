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
  const art = ["pink", "orange", "teal", "yellow"]; // each mockup sits on its own background colour, so it has no edges
  const note = (colour, cls, body) => `<section class="note note--${cls}" style="--sheet:${PAD[colour]}" data-colour="${PAD[colour]}">${body}</section>`;
  const notes = [
    note("yellow", "line", `<h2>A little space to think</h2>`),
    note("teal", "story", `<p class="note-big">${esc(p.line)}</p>
      <dl><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Discipline</dt><dd>${esc(p.role)}</dd></div><div><dt>Result</dt><dd>${esc(p.result)}</dd></div></dl>`),
    note("orange", "film", `<div class="note-film">${mediaVideoFile(film)}</div>`),
    ...screens.map((s, i) => note(art[i], "art", `<img src="${s.src}" alt="${esc(s.title)}" decoding="async" draggable="false" />`)),
    note("blush", "end", `<ul class="note-big" aria-label="Awards">${p.awards.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      <div class="note-links"><button type="button" data-close>Back to home</button><a href="#${next.id}" data-go="${next.id}">Next: ${esc(next.client)} →</a></div>`)
  ];
  return `
    <section class="case panel stage-panel pad-page" data-project="${p.id}" data-layout="pad" style="--bg:${PAD.yellow};--fg:#111;--accent:#111;--tone:${tones[p.id]};--sheet:${PAD.yellow};--notes:${notes.length}" data-pad>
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
  let W = 0, H = 0, step = 1, now = -1, way = 1, before = 0, touching = false, timer = 0, raf = 0, grow = 0, grown = 0, growing = 0, moving = false;

  notes.forEach((n, i) => { n.style.zIndex = notes.length - i; });
  const ends = () => { stage.style.backgroundImage = still.matches ? "" : `linear-gradient(${notes[0].dataset.colour} 50%, ${notes[last].dataset.colour} 50%)`; };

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
        if (j !== i) n.querySelector("video")?.pause();
      });
      flap.style.background = `color-mix(in srgb, ${notes[i].dataset.colour} 72%, #fff)`;
      flap.style.zIndex = notes[i].style.zIndex;
      corner.hidden = i === last;
    }
    page.style.setProperty("--sheet", notes[Math.min(last, f > 0.8 ? i + 1 : i)].dataset.colour);
    // the corner starts lifted; each new note's corner lifts as it lands
    const lifted = i === last ? 0 : rest * grown;
    fold(notes[i], i === last ? 0 : lifted + f * (W + H - lifted));
  }
  function lift(to) {
    grow = to; cancelAnimationFrame(growing);
    const go = () => { grown += (grow - grown) * 0.16; if (Math.abs(grow - grown) < 0.004) grown = grow; else growing = requestAnimationFrame(go); draw(); };
    go();
  }

  /* never rest halfway through a fold: carry on the way you were going */
  function glide(to) {
    cancelAnimationFrame(raf);
    const from = stage.scrollTop, end = Math.round(to * step), far = Math.abs(end - from) / step;
    if (far * step < 2) return;
    if (still.matches) { stage.scrollTop = end; return; }
    const ms = 420 + 480 * Math.min(1, far), t0 = performance.now();
    moving = true;
    const go = (t) => {
      const q = Math.min(1, Math.max(0, (t - t0) / ms)), e = far > 0.9 ? (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2) : 1 - Math.pow(1 - q, 3);
      stage.scrollTop = from + (end - from) * e;
      if (q < 1 && page.isConnected) raf = requestAnimationFrame(go); else { moving = false; }
    };
    raf = requestAnimationFrame(go);
  }
  const halt = () => { if (moving) { cancelAnimationFrame(raf); moving = false; } };
  function settle() {
    clearTimeout(timer);
    if (still.matches || moving || touching) return;
    timer = setTimeout(() => {
      if (moving || touching || !page.isConnected) return;
      const at = place(), i = Math.floor(at), f = at - i;
      if (f < 0.004 || f > 0.996) return;
      glide(way > 0 ? (f > 0.06 ? i + 1 : i) : (f < 0.94 ? i : i + 1));
    }, 130);
  }
  const onScroll = () => { const y = stage.scrollTop; if (y !== before) way = y > before ? 1 : -1; before = y; draw(); settle(); };
  const onWheel = () => { halt(); settle(); };
  const down = () => { touching = true; halt(); }, up = (e) => { if (!e.touches?.length) { touching = false; settle(); } };
  const onKey = (e) => {
    if (still.matches || e.altKey || e.ctrlKey || e.metaKey || !page.isConnected || /^(VIDEO|INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const press = e.key === " " && e.target.closest?.("button, a, [role=button]");
    const go = { ArrowDown: 1, PageDown: 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1, " ": e.shiftKey ? -1 : 1 }[e.key];
    const to = e.key === "Home" ? 0 : e.key === "End" ? last : go ? Math.max(0, Math.min(last, Math.round(place()) + go)) : null;
    if (to === null || press) return;
    e.preventDefault(); if (!moving) glide(to);
  };
  stage.addEventListener("scroll", onScroll, { passive: true });
  stage.addEventListener("wheel", onWheel, { passive: true });
  stage.addEventListener("touchstart", down, { passive: true });
  stage.addEventListener("touchend", up, { passive: true });
  stage.addEventListener("touchcancel", up, { passive: true });
  stage.addEventListener("keydown", onKey);
  // tabbing to something on another note turns to that note
  page.addEventListener("focusin", (e) => { const i = notes.indexOf(e.target.closest(".note")); pad.scrollTop = 0; if (i >= 0 && i !== Math.round(place()) && !still.matches) glide(i); });
  corner.addEventListener("click", () => { if (!moving) glide(Math.min(last, Math.floor(place() + 0.01) + 1)); });
  corner.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") lift(1.35); });
  corner.addEventListener("pointerleave", () => lift(1));

  const measure = () => {
    if (!page.isConnected || !pad.offsetWidth) return;
    const keep = now < 0 ? 0 : Math.round(place()), wide = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--wide")) || 1;
    page.classList.toggle("is-flat", still.matches);
    page.style.setProperty("--h", `${stage.clientHeight / wide}px`);
    W = pad.offsetWidth; H = still.matches ? stage.clientHeight / wide : pad.offsetHeight; step = stage.clientHeight;
    ends();
    if (still.matches) { notes.forEach((n) => { n.style.clipPath = "none"; n.classList.remove("is-under"); }); return; }
    halt();
    if (now >= 0) stage.scrollTop = keep * step;
    now = -1; draw();
  };
  measure();
  setTimeout(() => { if (page.isConnected) lift(1); }, 900);
  const watch = new ResizeObserver(measure);
  watch.observe(stage);
  still.addEventListener?.("change", measure);
  return () => {
    watch.disconnect(); still.removeEventListener?.("change", measure); clearTimeout(timer);
    [raf, growing].forEach(cancelAnimationFrame);
    [["scroll", onScroll], ["wheel", onWheel], ["touchstart", down], ["touchend", up], ["touchcancel", up], ["keydown", onKey]].forEach(([n, f]) => stage.removeEventListener(n, f));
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
