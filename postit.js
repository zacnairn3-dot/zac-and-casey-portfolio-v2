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
      <dl><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Discipline</dt><dd>${esc(p.role)}</dd></div><div><dt>Results</dt>${p.results.map((a) => `<dd>${esc(a)}</dd>`).join("")}</div>
        <div><dt>Awards</dt>${p.awards.map((a) => `<dd>${esc(a)}</dd>`).join("")}</div></dl>`),
    note("orange", "film", `<div class="note-film">${mediaVideoFile(film)}</div>`),
    ...screens.map((s, i) => note(art[i], "art", `<img src="${s.src}" alt="${esc(s.title)}" decoding="async" draggable="false" />`)),
    note("blush", "line", `<a href="#${next.id}" data-go="${next.id}">Next: ${esc(next.client)} →</a>`) // closes as quietly as it opened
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
  let W = 0, H = 0, step = 1, now = -1, timer = 0, raf = 0, grow = 0, grown = 0, growing = 0, moving = false, target = 0;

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

  /* ---- turning notes. One scroll, swipe or key press turns one note, however hard it is thrown ---- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function halt() { cancelAnimationFrame(raf); clearTimeout(timer); moving = false; done = 1; }
  function glide(to) {
    halt();
    target = to = clamp(to, 0, last);
    const from = stage.scrollTop, end = to * step, far = Math.abs(end - from) / step;
    if (far * step < 1) return;
    if (still.matches) { stage.scrollTop = end; return; }
    const ms = 220 + 260 * Math.min(1, far), t0 = performance.now(), whole = far > 0.9;
    moving = true; done = 0;
    const go = (t) => {
      const q = done = clamp((t - t0) / ms, 0, 1), e = whole ? (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2) : 1 - Math.pow(1 - q, 3);
      stage.scrollTop = from + (end - from) * e;
      if (q < 1 && page.isConnected) raf = requestAnimationFrame(go); else moving = false;
    };
    raf = requestAnimationFrame(go);
  }
  const turn = (dir) => glide((moving ? target : Math.round(place())) + dir);

  // wheel and trackpad. A gentle scroll moves the fold by hand; a push turns the note. What is left of the push is ignored
  let hand = null, quiet = 0, low = 0, rise = 0, spent = 0, done = 1; // spent: the way of a push that has already turned a note. done: how far a turn has got
  function follow() { // ease towards the hand, so the steps of a wheel never show
    const y = stage.scrollTop, to = hand.at * step;
    if (Math.abs(to - y) > 0.5) stage.scrollTop = y + (to - y) * 0.35;
    raf = requestAnimationFrame(follow);
  }
  function letGo(dir) {
    const { home, at } = hand, by = at - home;
    hand = null;
    glide(home + (dir || (Math.abs(by) > 0.22 ? Math.sign(by) : 0)));
  }
  const onWheel = (e) => {
    if (still.matches || e.ctrlKey) return;
    e.preventDefault();
    const d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? step : 1);
    if (!d) return;
    const size = Math.abs(d), dir = Math.sign(d), pause = e.timeStamp - quiet > 200;
    quiet = e.timeStamp;
    if (spent) {
      // one scroll, one note: the rest of it is ignored, however hard or long it is. The next note needs a stop,
      // or a fresh push: the scroll has almost died away and then clearly builds again, several steps in a row
      low = Math.min(low, size);
      rise = low <= 4 && size >= 20 ? rise + 1 : 0;
      if (dir === spent && !(moving ? pause && done > 0.55 : pause || rise >= 3)) return;
      if (dir !== spent && size < 4) return;
      spent = 0;
    }
    low = size; rise = 0;
    if (!hand) { const home = moving ? target : Math.round(place()); halt(); hand = { home, at: place() }; raf = requestAnimationFrame(follow); }
    clearTimeout(timer);
    hand.at = clamp(hand.at + d / step, Math.max(0, hand.home - 1), Math.min(last, hand.home + 1));
    if (size >= 40 || (hand.at - hand.home) * dir > 0.5) { spent = dir; letGo(dir); return; }
    timer = setTimeout(() => { if (hand) letGo(0); }, 260);
  };

  // touch: the fold follows the finger, and a flick or a fair pull turns the note
  let finger = null;
  const onDown = (e) => {
    if (still.matches || e.touches.length > 1) { if (finger?.on) glide(finger.home); finger = null; return; }
    const p = e.touches[0];
    finger = { x: p.clientX, y: p.clientY, home: moving ? target : Math.round(place()), on: false, trail: [[e.timeStamp, p.clientY]] };
  };
  const onMove = (e) => {
    if (!finger) return;
    const p = e.touches[0], dx = p.clientX - finger.x, dy = p.clientY - finger.y;
    if (!finger.on) {
      if (Math.hypot(dx, dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) { finger = null; return; } // sideways belongs to the film's timeline
      halt(); finger.on = true; finger.y = p.clientY; finger.from = place();
    }
    if (e.cancelable) e.preventDefault();
    finger.trail = [...finger.trail.filter(([t]) => e.timeStamp - t < 90), [e.timeStamp, p.clientY]];
    stage.scrollTop = step * clamp(finger.from - (p.clientY - finger.y) / (step * 0.72), Math.max(0, finger.home - 1), Math.min(last, finger.home + 1));
  };
  const onUp = (e) => {
    if (!finger?.on) { finger = null; return; }
    const { trail, home } = finger, [t0, y0] = trail[0], [t1, y1] = trail.at(-1), by = place() - home;
    const speed = e.timeStamp - t1 > 80 || t1 === t0 ? 0 : (y0 - y1) / (t1 - t0); // pixels a millisecond, up is on
    finger = null;
    if (Math.abs(speed) > 0.3) glide(home + (Math.sign(speed) === Math.sign(by) ? Math.sign(by) : 0));
    else glide(home + (Math.abs(by) > 0.3 ? Math.sign(by) : 0));
  };
  const onCancel = () => { if (finger?.on) glide(Math.round(place())); finger = null; };

  // anything else that scrolls (the scroll bar, find on page): follow it, then tidy to the nearest note
  const onScroll = () => {
    draw();
    if (still.matches || moving || hand || finger) return;
    clearTimeout(timer);
    timer = setTimeout(() => { if (page.isConnected && !moving && !hand && !finger && Math.abs(place() - Math.round(place())) > 0.002) glide(Math.round(place())); }, 400);
  };
  const onKey = (e) => {
    if (still.matches || e.altKey || e.ctrlKey || e.metaKey || /^(VIDEO|INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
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
