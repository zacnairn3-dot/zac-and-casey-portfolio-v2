/* =============================================================
   Project pages built around one idea (styles in campaigns.css):
   wwfMarkup         the pictures rise out of a torn paper ocean
   noUglyMarkup      the work, and the bacteria enormous
   initCampaigns() sets the moving parts going and returns its own clean-up.
   ============================================================= */
const campaignNext = (next) => `<div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button>
        <a href="#${next.id}" data-go="${next.id}">Next: ${esc(next.client)} →</a>
      </div>`;
const awardsLine = (p) => p.awards.map((a) => `<span>${esc(a)}</span>`).join(" ");

/* ---------- WWF: the finger rises out of a torn paper sea, then the work comes up over the water ----------
   The words scroll away first. The sea holds still behind them until the whole finger is out. */
/* The emails people sent. The words are theirs, from the real ones; names are left off. Each row: left, top, width, tilt, then left, top, width on phones */
const ASK = "Until you commit to protecting 30% of our ocean by 2030, New Zealand is committed to giving you the finger.";
const MAIL = [
  ["", "I know the fisheries are your buds but MATE we need to make sure they've got fish to catch at the least!", 3, 4, 27, -4, 3, 6, 64],
  [ASK, "COME ON OLD MAN!", 70, 2, 26, 3.5, 33, 56, 64],
  [ASK, "Just stop, think about it for a second and maybe, just maybe try to be a good person.", 5, 41, 27, 3, 0, 0, 0],
  [ASK, "You deserve a box of them. You don't deserve the title of Minister for Oceans.", 68, 39, 28, -3, 31, 249, 66],
  ["", "Kia Ora Shane! I hope this finger finds you well. Actually, I hope it finds you badly as you don't seem to have enough empathy to care what the average Kiwi thinks anyway. " + ASK, 30.5, 9, 39, -1.2, 5, 112, 90],
  [ASK, "Chur", 38, 61, 23, 5, 4, 313, 58]
];
const HEAP = [
  [8.7, 3.0, 20.5, -10.6, 40.9, 4.0, 52.1],
  [82.5, 14.7, 23.0, -5.1, 57.7, 112.8, 52.8],
  [61.0, 4.7, 21.5, 4.2, 30.2, 39.2, 48.6],
  [-4.4, 48.3, 19.3, -7.1, -17.2, 180.9, 49.6],
  [29.9, 46.5, 21.9, -9.6, 68.8, 197.7, 47.6],
  [-9.3, 2.5, 21.5, 2.3, -9.8, -2.7, 45.8],
  [62.8, 36.5, 23.4, 2.7, 27.0, 162.9, 48.2],
  [10.8, 62.3, 21.9, 3.2, 40.9, 252.6, 47.8],
  [-7.6, 64.6, 20.8, 4.8, -11.1, 243.0, 53.0],
  [84.4, 48.6, 21.7, 6.2, 65.0, 225.1, 53.0],
  [27.4, -1.7, 22.3, 3.0, 76.8, 22.1, 45.6],
  [26.7, 63.9, 24.0, 9.9, 67.8, 260.6, 51.3],
  [77.7, 6.0, 22.5, -4.8, 65.0, 51.1, 46.3],
  [49.3, 13.9, 19.3, 7.7, -12.5, 84.5, 45.8],
  [40.9, 2.2, 20.2, -12.2, -14.4, 24.9, 48.6],
  [62.5, 53.3, 19.1, 3.5, 32.0, 223.4, 48.8],
  [76.6, 29.3, 22.5, -6.3, 64.6, 166.3, 52.2],
  [14.7, 50.9, 20.0, -12.6, 35.8, 192.7, 46.7],
  [7.1, 35.2, 19.4, -10.7, 36.3, 126.6, 49.8],
  [-6.3, 13.6, 23.2, -3.0, -11.3, 57.1, 53.6],
  [27.6, 18.0, 19.4, -4.4, 74.8, 76.0, 53.6],
  [43.1, 64.9, 23.2, -10.8, -9.2, 268.7, 51.5],
  [-10.7, 32.2, 19.5, 12.7, -10.5, 119.7, 46.1],
  [81.5, 61.0, 22.4, -7.7, 55.1, 287.6, 45.7],
  [14.7, 13.0, 21.3, 12.5, 35.1, 72.0, 48.0],
  [46.0, 30.5, 23.1, -6.5, -13.5, 152.5, 45.9],
  [24.7, 33.8, 23.8, -0.4, 70.7, 138.1, 49.7],
  [50.1, 53.8, 21.9, -9.4, -8.4, 210.7, 44.4],
  [65.8, 16.6, 19.7, 3.7, 26.9, 100.5, 45.2],
  [58.6, 63.8, 22.5, -0.1, 29.8, 276.8, 50.1]
];
function mailHeap() {
  const at = ([x, y, w, r, px, py, pw]) => `--x:${x};--y:${y};--w:${w};--r:${r}deg;--px:${px};--py:${py};--pw:${pw}`;
  const mail = (ask, own, spot, n, cls, top) => `
    <div class="ml ${cls}" style="${at(spot)};--n:${n}"${spot[6] ? "" : " data-wide"}${cls === "ml--back" ? ' aria-hidden="true"' : ""}><div class="ml-win">
      <div class="ml-bar"><b>New Message</b><span>${top ? "1 of 40,000+" : ""}</span></div>
      <div class="ml-to">To <b><i>S</i>Shane Jones</b></div>
      <div class="ml-paper">
        <p class="ml-hey">Hey Shane Jones,</p>
        <p class="ml-says">${ask ? `<span>${ask}</span> ` : ""}${own}</p>
        <div class="ml-frame">${top ? `<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/wwf/mail-finger-still.webp" /><img class="ml-gif" src="assets/wwf/mail-finger.webp" alt="A fish finger rising out of the sea" width="500" height="359" loading="lazy" decoding="async" /></picture>` : `<img class="ml-gif" src="assets/wwf/mail-finger-still.webp" alt="" width="500" height="359" decoding="async" />`}<img src="assets/wwf/mail-frame.webp" alt="" width="578" height="449" decoding="async" /></div>
        <img class="ml-panda" src="assets/wwf/panda.svg" alt="" width="64" height="90" decoding="async" />
      </div>
      <div class="ml-send"><b>Send</b></div>
    </div></div>`;
  return `<div class="oc-heap">${HEAP.map((s, n) => mail(ASK, "", s, n % 5, "ml--back")).join("")}${MAIL.map(([ask, own, ...s], n) => mail(ask, own, s, n % 3, "ml--top", s[2] === 39)).join("")}</div>`;
}

function wwfMarkup(p, { vars, count, next }) {
  const film = p.media.find((m) => m.type === "embed");
  const pics = Object.fromEntries(p.media.flatMap((m) => m.type === "imageGrid" ? m.items : m.type === "image" ? [m] : []).map((m) => [m.src.match(/seq-(\d+)/)[1], m]));
  const shows = new Map(); // one entry per award show: "AXIS ’25" → 3 Bronze, Finalist
  p.awards.forEach((a) => { const [, show, won] = a.match(/^(.*’\d\d) (.*)$/); shows.set(show, [...(shows.get(show) || []), won.replace("×", "")]); });
  // the smaller pictures hang in the campaign's own gold frames; torn edges are kept for the full-width ones
  const frames = { "02": ["gold-02", 1884, 1091], "03": ["gold-03", 2018, 1237], "04": ["gold-04b", 2305, 1601], "05": ["gold-05b", 2218, 1621], "06": ["gold-06", 2058, 1383] };
  const framed = (n) => `<img class="oc-pic oc-pic--${n}" src="assets/wwf/${frames[n][0]}.webp" alt="${esc(pics[n].title)}" width="${frames[n][1]}" height="${frames[n][2]}" decoding="async" />`;
  // edge to edge, with a taller crop for phones
  const big = (n, w, h, pw, ph, alt) => `<picture class="oc-big oc-big--${n}"><source media="(max-width: 700px)" srcset="assets/wwf/big-${n}-p.webp" width="${pw}" height="${ph}" /><img src="assets/wwf/big-${n}.webp" alt="${alt}" width="${w}" height="${h}" decoding="async" /></picture>`;
  const wave = (n, drift) => `<i class="oc-wave oc-wave--${n}" data-drift="${drift}" aria-hidden="true"></i>`;
  const bit = (n, w, h) => `<img class="oc-${n}" src="assets/wwf/${n}.webp" alt="" width="${w}" height="${h}" decoding="async" />`;
  return `
    <section class="case panel stage-panel oc" data-project="${p.id}" data-layout="ocean" style="${vars}">
      ${caseBar(count)}
      <div class="oc-rise">
        <div class="oc-scene">
          <i class="oc-sky" aria-hidden="true"></i>
          ${bit("boat", 426, 480)}
          ${wave(1, 0.016)}
          <div class="oc-sheet">
        <header class="oc-head">
              <img class="oc-panda" src="assets/wwf/panda.svg" alt="WWF" width="64" height="90" />
              <h2><img src="assets/wwf/finger-lettering.svg" alt="${esc(p.title)}" width="848" height="308" /></h2>
              <p class="oc-line">${noWidow(p.line)}</p>
              <ul class="oc-awards" aria-label="Awards">${[...shows].map(([show, won]) => `<li>${esc(show)} <em>${esc(won.join(", "))}</em></li>`).join("")}</ul>
            </header>
            ${bit("tuna", 382, 355)}
            ${bit("tentacle", 543, 1330)}
            ${bit("finger", 620, 1686)}
          </div>
          ${wave(2, -0.026)}${wave(3, 0.04)}
        </div>
        <div class="oc-hold"></div>
      </div>
      <div class="oc-water">
        ${wave(5, -0.02)}
        <div class="oc-film">${mediaEmbed(film)}</div>
        <div class="oc-drift">
          <div class="oc-mast" aria-hidden="true"><div class="oc-held"><img src="assets/wwf/finger.webp" alt="" width="620" height="1686" decoding="async" />${wave(3, 0.03)}</div></div>
          ${big("beehive-g", 2500, 1601, 1400, 1890, pics["01"].title)}
          ${framed("02")}${framed("03")}
          ${mailHeap()}
          <img class="oc-pic oc-pic--stink" src="assets/wwf/loose-stink.webp" alt="Kick up a stink, on a building in central Wellington" width="2300" height="1617" decoding="async" />
          ${framed("04")}${framed("06")}${framed("05")}
          ${big("our-i", 2500, 1550, 1375, 1550, "Our Government is acting fishy, on a wall beside Parliament")}
        </div>
        ${campaignNext(next)}
      </div>
    </section>`;
}

/* ---------- No Ugly Gut: a clean white bench, and the dishes are the only colour ---------- */
function noUglyMarkup(p, { vars, count, next }) {
  const [film, cover, street, press] = p.media; // the dark award board stays off this page: its pictures are here at full size instead
  const pic = (m, cls, h) => `<img class="${cls}" src="${m.src}" alt="${esc(m.title)}" width="1800" height="${h}" loading="lazy" />`;
  const dish = (n, w, h, alt, cls = "") => `<img class="${cls}" src="assets/nougly/${n}.webp" alt="${alt}" width="${w}" height="${h}" decoding="async" />`;
  return `
    <section class="case panel stage-panel ng" data-project="${p.id}" data-layout="dishes" style="${vars}">
      ${caseBar(count)}
      <header class="ng-head">
        ${dish("whole-red", 2600, 2532, "A petri dish of red, pink and blue bacteria", "ng-hero")}
        <div><h2>${esc(p.title)}</h2><p>${noWidow(p.line)}</p></div>
      </header>
      <div class="ng-wide">${mediaEmbed(film)}</div>
      ${pic(cover, "ng-wide", 1013)}
      ${dish("close-swirl", 3200, 1800, "Close-up of blue bacteria grown in a swirl", "ng-bleed")}
      ${pic(street, "ng-wide", 1273)}
      <div class="ng-three">
        ${dish("close-pink", 1600, 2000, "Close-up of pink bacteria")}
        ${dish("close-yellow", 1600, 2000, "Close-up of yellow bacteria")}
        ${dish("close-blue", 1600, 2000, "Close-up of blue bacteria")}
      </div>
      ${dish("scraping", 1002, 1100, "Hands scraping bacteria across a petri dish with a blue stick", "ng-hands")}
      <div class="ng-two">
        ${dish("taped-red-clean", 1600, 2234, "Three red dishes on a light table, marked out with black tape")}
        ${pic(press, "ng-press", 2622)}
      </div>
      ${dish("street-three-12", 3000, 2000, "Three No Ugly Gut posters in black frames on a sunny New Zealand street", "ng-wide")}
      <picture><source media="(max-width: 700px)" srcset="assets/nougly/taped-blue.webp" width="2000" height="3000" />${dish("taped-blue-wide", 2880, 1920, "Three blue dishes on a light table, marked out with black tape", "ng-table")}</picture>
      <footer class="ng-end">${dish("close-edge-2", 3200, 1999, "Close-up of the edge of a dish, with purple and blue bacteria")}<p>${awardsLine(p)}</p></footer>
      ${campaignNext(next)}
    </section>`;
}

/* ---------- moving parts ---------- */
const SKY = 100 / 2.6; // the sky is 2.6 scenes tall
function initCampaigns(root) {
  // WWF: the finger rises, the waves slide past each other, and each picture lifts and straightens. Only ever moves with the scroll.
  const rise = root.querySelector(".oc-rise");
  if (!rise) return () => {};
  const page = rise.parentElement, waves = [...page.querySelectorAll("[data-drift]")], pics = [...page.querySelectorAll(".oc-pic, .oc-big img, .oc-heap")], get = (k) => rise.querySelector(k);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  page.querySelectorAll("img").forEach((i) => i.decode?.().catch(() => {})); // get the pictures ready before they're needed
  const scene = get(".oc-scene"), sheet = get(".oc-sheet"), sky = get(".oc-sky"), words = get(".oc-head"), afloat = [["boat", 2.4, 0, 2.5], ["tuna", 1.8, 1.9, 1.5], ["tentacle", 2, 3.4, 0]].map(([k, ...how]) => [get(`.oc-${k}`), ...how]);
  const line = !still && window.ScrollTimeline ? new ScrollTimeline({ source: root, axis: "block" }) : null, runs = [];
  let full = 1, far = 0, start = 0, hold = 1, tiles = [], queued = 0, last = 0, glide = root.scrollTop, sway = glide;
  // the words, the finger, the fish and the tentacle are one sheet, held on a sea that stays put. Everything is measured once, so scrolling only slides it
  const measure = () => {
    runs.splice(0).forEach((a) => a.cancel());
    const box = words.getBoundingClientRect(), end = (get(".oc-awards").getBoundingClientRect().bottom - box.top) / Math.max(1, box.height) * words.offsetHeight; // where the awards finish
    full = Math.max(1, scene.offsetHeight);
    far = Math.max(0, Math.min(end + full * 0.07, full * 0.775) - get(".oc-finger").offsetTop); // how far the finger has to come
    start = rise.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    hold = Math.max(1, get(".oc-hold").getBoundingClientRect().height);
    tiles = waves.map((w) => w.offsetHeight * 2400 / 760); // one length of the printed sea, which joins itself end to end
    words.style.transform = `translate3d(0,${(-far / Math.max(1, words.offsetHeight) * 100).toFixed(3)}%,0)`; // the words sit just above the finger
    if (line) tie();
  };
  // newer browsers: hand every movement to the browser as a track along the scroll, so it can never lag behind or stutter
  const tie = () => {
    const h = root.clientHeight, end = Math.max(1, root.scrollHeight - h), top = root.getBoundingClientRect().top - root.scrollTop;
    const track = (e, stops, pose) => runs.push(e.animate([...new Set([0, ...stops, end].map((y) => Math.max(0, Math.min(end, y))))].sort((a, b) => a - b).map((y) => ({ offset: y / end, ...pose(y) })), { timeline: line, fill: "both" }));
    const at = (y) => Math.max(0, Math.min(1, (y - start) / hold)), swell = (y, late) => Math.sin(y / full * 5.5 - late);
    const beats = Array.from({ length: 24 }, (_, n) => n * full * 0.095); // enough points to draw the swell, for as long as the scene is in view
    track(sheet, [start, start + hold], (y) => ({ transform: `translate3d(0,${(far * (1 - at(y)) / full * 100).toFixed(3)}%,0)` }));
    track(sky, [start, start + hold], (y) => ({ transform: `translate3d(0,${(-far * at(y) / full * SKY).toFixed(3)}%,0)` }));
    waves.forEach((w, n) => {
      const slide = Math.max(-1, Math.min(1, end * w.dataset.drift / tiles[n])) * tiles[n], from = slide > 0 ? -slide : 0, heaves = scene.contains(w);
      track(w, heaves ? beats : [], (y) => ({ transform: `translate3d(${(from + slide * y / end).toFixed(2)}px,${heaves ? (swell(y, n * 1.1) * full * 0.003).toFixed(2) : 0}px,0)` }));
    });
    afloat.forEach(([e, turn, late, bob]) => track(e, beats, (y) => ({ transform: `translate3d(0,${(swell(y, late) * bob).toFixed(2)}%,0) rotate(${(swell(y, late + 1.2) * turn).toFixed(2)}deg)` })));
    pics.map((p) => [p, p.getBoundingClientRect()]).forEach(([p, r]) => {
      const from = r.top - top - h, run = Math.max(1, Math.min(r.height * 1.1, h)), more = (y) => (1 - Math.max(0, Math.min(1, (y - from) / run))) ** 2, stops = [0, 1, 2, 3, 4, 5, 6].map((k) => from + run * k / 6);
      if (p.matches(".oc-heap")) p.querySelectorAll(".ml").forEach((m) => { const n = +getComputedStyle(m).getPropertyValue("--n") + 1; track(m, stops, (y) => ({ translate: `0 ${(more(y) * n * full * 0.05).toFixed(2)}px` })); });
      else if (p.matches(".oc-pic")) { const tilt = parseFloat(getComputedStyle(p).getPropertyValue("--tilt")) || 0; track(p, stops, (y) => ({ translate: `0 ${(more(y) * full * 0.045).toFixed(2)}px`, rotate: `${(tilt * (1 + more(y) * 1.2)).toFixed(3)}deg` })); }
      else track(p, stops, (y) => ({ translate: `0 ${(more(y) * full * 0.04).toFixed(2)}px` }));
    });
  };
  const move = (now) => {
    queued = 0;
    const y = still ? 0 : Math.max(0, root.scrollTop), h = root.clientHeight, dt = now - last > 100 ? 16 : Math.max(1, now - last); last = now;
    glide += (y - glide) * (1 - Math.exp(-dt / 130)); // evens out the steps of a mouse wheel
    sway += (y - sway) * (1 - Math.exp(-dt / 360)); // the water takes a moment longer to settle
    if (Math.abs(y - glide) < 0.2) glide = y;
    const on = Math.max(0, Math.min(1, (glide - start) / hold)), swell = (late) => still ? 0 : Math.sin(sway / full * 5.5 - late); // on: 0 when the sea takes hold, 1 when it lets go
    sheet.style.transform = `translate3d(0,${(far * (1 - on) / full * 100).toFixed(3)}%,0)`; // shares of their own height, which every browser agrees on when the page is enlarged
    sky.style.transform = `translate3d(0,${(-far * on / full * SKY).toFixed(3)}%,0)`;
    waves.forEach((w, n) => {
      const bob = scene.contains(w) ? swell(n * 1.1) * full * 0.003 : 0; // the sea heaves a little, each row after the last
      w.style.transform = `translate3d(${((glide * w.dataset.drift) % tiles[n] + tiles[n]) % tiles[n] - tiles[n]}px,${bob}px,0)`;
    });
    // the boat rides its own wave, and the fish and tentacle sway, each on its own beat
    afloat.forEach(([e, turn, late, bob]) => { e.style.transform = `translate3d(0,${(swell(late) * bob).toFixed(2)}%,0) rotate(${(swell(late + 1.2) * turn).toFixed(2)}deg)`; });
    if (glide !== y || Math.abs(y - sway) > 0.4) queue();
    if (still) return;
    pics.forEach((p) => {
      const r = p.getBoundingClientRect(), on = Math.max(0, Math.min(1, (h - r.top) / Math.min(r.height * 1.1, h)));
      p.style.setProperty("--more", ((1 - on) * (1 - on)).toFixed(3));
    });
  };
  const queue = () => { if (line) return; queued ||= requestAnimationFrame(move); };
  root.addEventListener("scroll", queue, { passive: true });
  const fit = () => { measure(); queue(); };
  addEventListener("resize", fit);
  measure(); if (!line) move(performance.now());
  document.fonts?.ready.then(fit); // once the real lettering is in, the gap can change
  const grown = line && new ResizeObserver(() => { cancelAnimationFrame(queued); queued = requestAnimationFrame(measure); });
  grown?.observe(page);
  return () => { grown?.disconnect(); runs.forEach((a) => a.cancel()); root.removeEventListener("scroll", queue); removeEventListener("resize", fit); cancelAnimationFrame(queued); };
}
