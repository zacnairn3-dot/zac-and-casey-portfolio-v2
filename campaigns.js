/* =============================================================
   Project pages built around one idea (styles in campaigns.css):
   wwfMarkup         the pictures rise out of a torn paper ocean
   initCampaigns() sets the moving parts going and returns its own clean-up.
   ============================================================= */
const campaignNext = (next) => `<div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button>
        <a href="#${next.id}" data-go="${next.id}">Next: ${esc(next.client)} →</a>
      </div>`;

/* ---------- WWF: the finger rises out of a torn paper sea, then the work comes up over the water ----------
   The words scroll away first. The sea holds still behind them until the whole finger is out. */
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
        ${big("beehive-g", 2500, 1601, 1400, 1890, pics["01"].title)}
        <div class="oc-pair oc-pair--screens">${framed("02")}${framed("03")}</div>
        <div class="oc-run">
          ${big("stink-m", 2880, 1559, 1400, 1438, "Kick up a stink, on a building in central Wellington")}
        </div>
        <div class="oc-pair oc-pair--one oc-pair--left">${framed("04")}</div>
        <div class="oc-pair oc-pair--one">${framed("06")}</div>
        <div class="oc-pair oc-pair--one oc-pair--right">${framed("05")}</div>
        <div class="oc-run">
          ${big("our-h", 2500, 1550, 1375, 1550, "Our Government is acting fishy, on a wall beside Parliament")}
        </div>
        ${campaignNext(next)}
      </div>
    </section>`;
}

/* ---------- moving parts ---------- */
function initCampaigns(root) {
  // WWF: the finger rises, the waves slide past each other, and each picture lifts and straightens. Only ever moves with the scroll.
  const rise = root.querySelector(".oc-rise");
  if (!rise) return () => {};
  const page = rise.parentElement, waves = [...page.querySelectorAll("[data-drift]")], pics = [...page.querySelectorAll(".oc-pic, .oc-big img")], get = (k) => rise.querySelector(k);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  page.querySelectorAll("img").forEach((i) => i.decode?.().catch(() => {})); // get the pictures ready before they're needed
  const scene = get(".oc-scene"), sheet = get(".oc-sheet"), sky = get(".oc-sky"), words = get(".oc-head"), afloat = [["boat", 2.4, 0, 2.5], ["tuna", 1.8, 1.9, 1.5], ["tentacle", 2, 3.4, 0]].map(([k, ...how]) => [get(`.oc-${k}`), ...how]);
  let full = 1, far = 0, start = 0, hold = 1, tiles = [], queued = 0, last = 0, glide = root.scrollTop, sway = glide;
  // the words, the finger, the fish and the tentacle are one sheet, held on a sea that stays put. Everything is measured once, so scrolling only slides it
  const measure = () => {
    const box = words.getBoundingClientRect(), end = (get(".oc-awards").getBoundingClientRect().bottom - box.top) / Math.max(1, box.height) * words.offsetHeight; // where the awards finish
    full = Math.max(1, scene.offsetHeight);
    far = Math.max(0, Math.min(end + full * 0.07, full * 0.775) - get(".oc-finger").offsetTop); // how far the finger has to come
    start = rise.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    hold = Math.max(1, get(".oc-hold").getBoundingClientRect().height);
    tiles = waves.map((w) => w.offsetHeight * 2400 / 760); // one length of the printed sea, which joins itself end to end
    words.style.transform = `translate3d(0,${(-far / Math.max(1, words.offsetHeight) * 100).toFixed(3)}%,0)`; // the words sit just above the finger
  };
  const move = (now) => {
    queued = 0;
    const y = still ? 0 : root.scrollTop, h = root.clientHeight, dt = now - last > 100 ? 16 : Math.max(1, now - last); last = now;
    glide += (y - glide) * (1 - Math.exp(-dt / 130)); // evens out the steps of a mouse wheel
    sway += (y - sway) * (1 - Math.exp(-dt / 360)); // the water takes a moment longer to settle
    if (Math.abs(y - glide) < 0.2) glide = y;
    const on = Math.max(0, Math.min(1, (glide - start) / hold)), swell = (late) => still ? 0 : Math.sin(sway / full * 5.5 - late); // on: 0 when the sea takes hold, 1 when it lets go
    sheet.style.transform = `translate3d(0,${(far * (1 - on) / full * 100).toFixed(3)}%,0)`; // shares of their own height, which every browser agrees on when the page is enlarged
    sky.style.transform = `translate3d(0,${(-far * on / full * 50).toFixed(3)}%,0)`;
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
  const queue = () => { queued ||= requestAnimationFrame(move); };
  root.addEventListener("scroll", queue, { passive: true });
  const fit = () => { measure(); queue(); };
  addEventListener("resize", fit);
  measure(); move(performance.now());
  document.fonts?.ready.then(fit); // once the real lettering is in, the gap can change
  return () => { root.removeEventListener("scroll", queue); removeEventListener("resize", fit); cancelAnimationFrame(queued); };
}
