/* =============================================================
   Six project pages, one idea each (styles in campaigns.css):
   bullaMarkup       Margaret's work profile
   blackHeartMarkup  four audio players stamped on parchment
   wwfMarkup         the pictures rise out of a torn paper ocean
   noUglyMarkup      the work, and the bacteria enormous
   realestateMarkup  the ads on white
   abcMarkup         every local on one radio dial
   initCampaigns() sets the moving parts going and returns its own clean-up.
   ============================================================= */
const campaignNext = (next) => `<div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button>
        <a href="#${next.id}" data-go="${next.id}" aria-label="Next: ${esc(next.client)}">${esc(next.short || next.client)} →</a>
      </div>`;
const awardsLine = (p) => p.awards.map((a) => `<span>${esc(a)}</span>`).join(" ");

/* ---------- Bulla: Margaret's work profile, laid out like the real thing: white cards on warm grey ---------- */
function bullaMarkup(p, { vars, count, next }) {
  const film = p.media.find((m) => m.type === "embed" && !m.autoplay);
  const posts = p.media.filter((m) => m.autoplay);
  // everything here is from the campaign: the words on screen in each film, then the award board's results
  const says = ["Hi Australia!", "POV: You leave retirement to start your dream job", "Everything I eat in a day\u2026"];
  // three more from her TikTok, in her own captions. Their players load by themselves, silent, as they come near
  const more = [["7371640491462429960", "desk", "It doesn\u2019t feel like a job when you love it this much"], ["7369480077936954632", "walk", "Cottage Cheese is my go to post workout snack"], ["7374311251909840136", "tubs", "Say it with me now: High protein, low fat!"]];
  const seen = ["Gruen", "ABC News", "7 News", "The Cheap Seats"];
  // word for word from under her TikToks
  const comments = ["She\u2019s so damn likeable I finished the whole ad \u{1F602}", "I hate cottage cheese but I love Margret!", "I did try bulla cottage cheese because of Margaret. \u{1F970}"];
  const views = [["37M+", "views across only 10 videos"], ["85K+", "likes"], ["4.8M", "reach"]];
  const results = [["+28%", "sales uplift"], ["+230%", "ad recall, above category"], ["+9", "points intention to buy"]];
  const honours = [["Best Digital Campaign", "Winner", "B&T Awards", 2024], ["Award for Bravery", "Finalist", "B&T Awards", 2024], ["Best Use of Social", "Finalist", "B&T Awards", 2024], ["Community", "Finalist", "AWARD Awards", 2025]];
  const face = (cls) => `<img class="${cls}" src="assets/bulla/margaret.webp" alt="" width="720" height="720" />`;
  const logo = `<img class="bl-tile" src="assets/bulla/logo.webp" alt="" width="472" height="392" />`;
  const job = p.titleLines.map((t) => `<span>${esc(t)}</span>`).join(" ");
  const card = (title, body, cls = "") => `<section class="bl-card ${cls}">${title ? `<h3>${title}</h3>` : ""}${body}</section>`;
  const stats = (rows) => `<dl class="bl-stats">${rows.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>`;
  const post = (says, film) => `<article class="bl-post">
              <div class="bl-by">${face("bl-mini")}<p><b>Margaret</b>${esc(p.title)}</p></div>
              <p class="bl-says">${says}</p>
              ${film}
            </article>`;
  return `
    <section class="case panel stage-panel bl" data-project="${p.id}" data-layout="profile" style="${vars}">
      ${caseBar(count)}
      <div class="bl-page">
        <div class="bl-main">
          <header class="bl-card bl-top">
            <div class="bl-banner"></div>
            <img class="bl-face" src="assets/bulla/margaret.webp" alt="Margaret, smiling, in red glasses" width="720" height="720" />
            <div class="bl-who">
              <div>
                <p class="bl-name">Margaret</p>
                <h2>${job}</h2>
                <p class="bl-place">Australia <b>37M+ views</b></p>
                <a class="bl-link" href="${p.watch}" target="_blank" rel="noopener">Watch her on The Gruen Transfer <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7.5 8.5" /></svg></a>
              </div>
              <p class="bl-at">${logo}${esc(p.client)}</p>
            </div>
            <label class="bl-follow"><input type="checkbox" /><span>Follow</span><span>Following</span></label>
          </header>
          ${card("About", `<p class="bl-about">${noWidow(p.line)}</p>`)}
          ${card("Featured", mediaEmbed(film), "bl-featured")}
          ${card("Posts", `<div class="reel bl-posts" data-sideways>${posts.map((m, i) => post(says[i], mediaEmbed(m))).join("")}${more.map(([id, pic, t]) => post(t, mediaEmbed({ src: `https://www.tiktok.com/player/v1/${id}`, title: t, orientation: "portrait", autoplay: true, poster: `assets/bulla/post-${pic}.webp` }))).join("")}</div>`, "bl-activity")}
        </div>
        <div class="bl-side">
          ${card("Analytics", stats(views) + stats(results), "bl-analytics")}
          ${card("Experience", `<div class="bl-row">${logo}<p><b>${esc(p.title)}</b>${esc(p.client)}<small>${p.year}</small></p></div><p class="bl-did"><a class="bl-link" href="${p.news}" target="_blank" rel="noopener" aria-label="${esc(p.result)} Read the ABC News story">${esc(p.result.replace(/\.$/, ""))} <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7.5 8.5" /></svg></a></p>`)}
          ${card("In the news", `<ul class="bl-seen">${seen.map((t) => `<li>${t}</li>`).join("")}</ul>`)}
          ${card("Recommendations", `<ul class="bl-recs">${comments.map((t) => `<li><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M24 25a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-15.5 17.300C9.500 34 15.5 29 24 29s14.5 5 15.5 13.300A24 24 0 0 1 24 48a24 24 0 0 1-15.5-5.700Z" /></svg><p>${esc(t)}<small>Comment on TikTok</small></p></li>`).join("")}</ul>`)}
          ${card("Honours & awards".replace("&", "&amp;"), `<ul class="bl-honours">${honours.map(([t, r, o, y]) => `<li><b>${t}</b>${r}, ${esc(o)}<small>${y}</small></li>`).join("")}</ul>`)}
        </div>
      </div>
      ${campaignNext(next)}
    </section>`;
}

/* ---------- Black Heart: four songs, each one a pen sketch with its player ---------- */
function blackHeartMarkup(p, { vars, count, next }) {
  /* the song line: one thin pull of the pen, inked over thicker as it plays */
  const line = (d) => `<svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" /></svg>`;
  const thin = "M2 20.5L11 21.1L20 21.6L29 22.0L38 22.3L47 22.6L56 22.8L65 22.9L74 23.0L83 23.1L92 23.0L101 22.8L110 22.6L119 22.4L128 22.2L137 22.1L146 22.1L155 22.3L164 22.6L173 22.8L182 23.0L191 23.2L200 23.2L209 23.3L218 23.3L227 23.3L236 23.3L245 23.1L254 22.9L263 22.4L272 21.9L281 21.3L290 20.8L299 20.3L308 20.0L317 19.9L326 19.8L335 19.7L344 19.7L353 19.7L362 19.8L371 19.9L380 20.0L389 20.2L398 20.3L398 17.9L389 17.8L380 17.7L371 17.5L362 17.3L353 17.1L344 16.9L335 16.9L326 17.0L317 17.2L308 17.5L299 17.7L290 18.0L281 18.2L272 18.4L263 18.6L254 18.9L245 19.2L236 19.5L227 19.7L218 19.8L209 19.8L200 19.7L191 19.5L182 19.4L173 19.3L164 19.3L155 19.4L146 19.5L137 19.5L128 19.6L119 19.6L110 19.6L101 19.6L92 19.7L83 19.8L74 19.9L65 19.9L56 19.8L47 19.6L38 19.3L29 19.0L20 18.6L11 18.4L2 18.2z";
  const full = "M2 20.6L9 21.3L15 21.9L22 22.5L28 22.9L35 23.3L42 23.6L48 23.8L55 24.0L61 24.2L68 24.4L75 24.5L81 24.6L88 24.7L94 24.6L101 24.5L108 24.4L114 24.2L121 24.0L127 23.9L134 23.8L141 23.8L147 24.0L154 24.2L160 24.4L167 24.7L174 24.9L180 25.1L187 25.2L193 25.3L200 25.3L207 25.4L213 25.4L220 25.4L226 25.4L233 25.4L240 25.4L246 25.3L253 25.0L259 24.7L266 24.3L273 23.8L279 23.3L286 22.8L292 22.3L299 21.9L306 21.6L312 21.4L319 21.3L325 21.2L332 21.1L339 21.0L345 20.9L352 20.9L358 20.8L365 20.7L372 20.7L378 20.7L385 20.7L391 20.6L398 20.4L398 17.9L391 17.5L385 17.2L378 16.9L372 16.7L365 16.4L358 16.2L352 15.9L345 15.7L339 15.6L332 15.5L325 15.6L319 15.7L312 15.8L306 16.0L299 16.1L292 16.3L286 16.4L279 16.4L273 16.5L266 16.6L259 16.7L253 16.8L246 17.0L240 17.2L233 17.4L226 17.6L220 17.7L213 17.7L207 17.7L200 17.6L193 17.5L187 17.3L180 17.3L174 17.2L167 17.3L160 17.4L154 17.5L147 17.6L141 17.8L134 17.8L127 17.9L121 17.9L114 17.9L108 17.9L101 17.9L94 18.0L88 18.1L81 18.2L75 18.3L68 18.4L61 18.5L55 18.5L48 18.4L42 18.3L35 18.2L28 18.0L22 17.9L15 17.9L9 18.0L2 18.1z";
  const songs = p.media.filter((m) => m.type === "audio").map((m) => ({ ...m, pic: m.src.replace(/.*black-heart-|\.mp3/g, "") }));
  return `
    <section class="case panel stage-panel bh" data-project="${p.id}" data-layout="stamps" style="${vars}">
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="bh-press" x="-2%" y="-10%" width="104%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="8" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      ${caseBar(count)}
      <header class="bh-head">
        <h2><img src="assets/blackheart/lockup-10.webp" alt="${esc(p.title)}, Black Heart Rum" width="2412" height="1916" /></h2>
        <p>${noWidow(p.line)}</p>
      </header>
      <p class="bh-awards">${awardsLine(p)}</p>
      <div class="bh-row">
        ${songs.map((m, n) => `<div class="bh-song" data-track data-n="${n}">
          <img class="bh-sketch" src="assets/blackheart/rough-${m.pic}.webp" alt="" width="1000" height="1000" />
          <h3><img src="assets/blackheart/pen-${m.pic}.webp" alt="${esc(m.title)}" width="1200" height="264" /></h3>
          <div class="bh-player">
            <button type="button" class="track-play" aria-label="Play ${esc(m.title)}">▶</button>
            <div class="bh-bar" data-track-bar role="slider" tabindex="0" aria-label="Place in ${esc(m.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${line(thin)}<i>${line(full)}</i></div>
            <span class="track-time">${m.duration}</span>
          </div>
          <audio preload="metadata" src="${m.src}"></audio>
        </div>`).join("")}
        <div class="bh-words">${songs.map((m, n) => `<div data-words="${n}"><div>${[0, 4, 8].map((a) => m.lyrics.slice(a, a + 4)).filter((v) => v.length).map((v) => `<p>${v.map(esc).join("<br>")}</p>`).join("")}</div></div>`).join("")}</div>
      </div>
      ${campaignNext(next)}
    </section>`;
}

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
        <div class="ml-frame">${top ? `<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/wwf/mail-finger-still.webp" /><img class="ml-gif" src="assets/wwf/mail-finger-2.webp" alt="A fish finger rising out of the sea" width="500" height="359" loading="lazy" decoding="async" /></picture>` : `<img class="ml-gif" src="assets/wwf/mail-finger-still.webp" alt="" width="500" height="359" decoding="async" />`}<img src="assets/wwf/mail-frame.webp" alt="" width="578" height="449" decoding="async" /></div>
        <img class="ml-panda" src="assets/wwf/panda.svg" alt="" width="64" height="90" decoding="async" />
      </div>
      <div class="ml-send"><b>Send</b></div>
    </div></div>`;
  return `<div class="oc-heap">${HEAP.map((s, n) => mail(ASK, "", s, n % 5, "ml--back")).join("")}${MAIL.map(([ask, own, ...s], n) => mail(ask, own, s, n % 3, "ml--top", s[2] === 39)).join("")}</div>`;
}

// the crowd of fingers at the end. [from the left %, width, how high its tip stands, lean, on phones: from the left %]
const FINGERS = [
  [[2, 21, 84, -3], [13.5, 22, 92, 2, 12], [25.5, 20, 80, -1.5], [36.5, 22, 94, 2.5, 36], [63, 21, 90, -2, 66], [75, 22, 82, 1.5], [87, 22, 95, -2.5, 90], [98.5, 20, 82, 3]],
  [[-1, 19, 66, 3, 2], [8, 18, 58, -2.5], [19.5, 20, 69, 1.5, 24], [31, 18, 60, -2], [50, 30, 97, 0, 50], [69, 18, 62, 2.5], [81, 20, 70, -1.5, 78], [92.5, 18, 59, 2], [103, 19, 67, -3, 101]]
];
const crowd = () => {
  const row = (list, n) => list.map(([x, w, tip, lean, px], i) => `<img class="oc-one${px === undefined ? " oc-one--wide" : ""}" data-late="${((i * 5 + n * 3) % 7) / 7}" src="assets/wwf/finger.webp" alt="" width="620" height="1686" loading="lazy" decoding="async" style="--x:${x};--px:${px ?? x};--w:${w};--tip:${tip};--lean:${lean}deg;--flip:${i % 2 ? -1 : 1}" />`).join("");
  return `<div class="oc-crowd" role="img" aria-label="A crowd of fish fingers stuck in the sand">${row(FINGERS[0], 0)}<i class="oc-sand oc-sand--back"></i>${row(FINGERS[1], 1)}<i class="oc-sand oc-sand--front"></i></div>`;
};

function wwfMarkup(p, { vars, count, next }) {
  const film = p.media.find((m) => m.type === "embed");
  const pics = Object.fromEntries(p.media.flatMap((m) => m.type === "imageGrid" ? m.items : m.type === "image" ? [m] : []).map((m) => [m.src.match(/seq-(\d+)/)[1], m]));
  const shows = new Map(); // one entry per award show: "AXIS ’25" → 3 Bronze, Finalist
  p.awards.forEach((a) => { const [, show, won] = a.match(/^(.*’\d\d) (.*)$/); shows.set(show, [...(shows.get(show) || []), won.replace("×", "")]); });
  // the smaller pictures hang in the campaign's own gold frames; torn edges are kept for the full-width ones.
  // the last four numbers are the frame's opening (left, top, right, bottom, in %): only the picture inside it loads in from pixels (script.js)
  const frames = { "02": ["gold-02", 1884, 1091, [6.16, 7.88, 93.52, 91.93]], "03": ["gold-03", 2018, 1237, [9.46, 14.31, 90.58, 85.69]], "04": ["gold-04b", 2305, 1601, [10.98, 12.80, 88.81, 85.32]], "05": ["gold-05b", 2218, 1621, [9.47, 14.25, 90.62, 85.63]], "06": ["gold-06", 2058, 1383, [6.22, 7.95, 93.63, 92.05]] };
  const framed = (n) => `<img class="oc-pic oc-pic--${n}" data-opening="${frames[n][3].join(" ")}" style="${frames[n][3].map((v, i) => `--o${i}:${v}%`).join(";")}" src="assets/wwf/${frames[n][0]}.webp" alt="${esc(pics[n].title)}" width="${frames[n][1]}" height="${frames[n][2]}" decoding="async" />`;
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
          ${big("beehive-g", 2500, 1601, 1400, 1890, pics["01"].title)}
          ${framed("02")}${framed("03")}
          ${mailHeap()}
          <img class="oc-pic oc-pic--stink" src="assets/wwf/loose-stink.webp" alt="Kick up a stink, on a building in central Wellington" width="2300" height="1617" decoding="async" />
          ${framed("04")}${framed("06")}${framed("05")}
          ${big("our-j", 2500, 1550, 1375, 1550, "Our Government is acting fishy, on a wall beside Parliament")}
        </div>
        <div class="oc-shore">
          ${crowd()}
          ${campaignNext(next)}
        </div>
      </div>
    </section>`;
}

/* ---------- No Ugly Gut: a clean white bench, and the dishes are the only colour ---------- */
function noUglyMarkup(p, { vars, count, next }) {
  const [film, cover, street, press] = p.media; // the dark award board stays off this page: its pictures are here at full size instead
  const pic = (m, cls, h) => `<img class="${cls}" src="${m.src}" alt="${esc(m.title)}" width="1800" height="${h}" loading="lazy" />`;
  const wins = new Map(); // one line per show: AXIS has two
  p.awards.forEach((a) => { const [, show, won] = a.match(/^(.*?’\d\d|Little Black Book) (.*)$/) || [, "", a]; wins.set(show, [...(wins.get(show) || []), won]); });
  const dish = (n, w, h, alt, cls = "") => `<img class="${cls}" src="assets/nougly/${n}.webp" alt="${alt}" width="${w}" height="${h}" decoding="async" />`;
  return `
    <section class="case panel stage-panel ng" data-project="${p.id}" data-layout="dishes" style="${vars}">
      ${caseBar(count)}
      <header class="ng-head">
        ${dish("whole-red", 2600, 2532, "A petri dish of red, pink and blue bacteria", "ng-hero")}
        <div class="ng-words"><h2>${esc(p.title)}</h2><p>${noWidow(p.line)}</p></div>
        <ul class="ng-awards" aria-label="Awards">${[...wins].map(([show, won]) => `<li><b>${won.map(esc).join(", ")}</b><span>${esc(show)}</span></li>`).join("")}</ul>
      </header>
      <div class="ng-wide">${mediaEmbed(film)}</div>
      ${pic(cover, "ng-wide", 1013)}
      ${dish("close-swirl", 3200, 1800, "Close-up of blue bacteria grown in a swirl", "ng-bleed")}
      ${pic(street, "ng-wide", 1273)}
      <div class="ng-three">
        ${dish("close-spores-2", 1600, 2000, "Close-up of purple spores on pink bacteria")}
        ${dish("close-crystals-4", 1600, 2000, "Close-up of white crystals on yellow and pink bacteria")}
        ${dish("close-network-2", 1600, 2000, "Close-up of blue bacteria joined up like a network")}
      </div>
      ${dish("scraping", 1002, 1100, "Hands scraping bacteria across a petri dish with a blue stick", "ng-hands")}
      <div class="ng-two">
        ${dish("taped-red-clean", 1600, 2234, "Three red dishes on a light table, marked out with black tape")}
        ${dish("press-paper-4", 1800, 2622, esc(press.title), "ng-press")}
      </div>
      ${dish("street-three-14", 3000, 2000, "Three No Ugly Gut posters in black frames on a sunny New Zealand street", "ng-wide")}
      <picture><source media="(max-width: 700px)" srcset="assets/nougly/taped-blue.webp" width="2000" height="3000" />${dish("taped-blue-wide", 2880, 1920, "Three blue dishes on a light table, marked out with black tape", "ng-table")}</picture>
      <footer class="ng-end">${dish("close-edge-2", 3200, 1999, "Close-up of the edge of a dish, with purple and blue bacteria")}</footer>
      ${campaignNext(next)}
    </section>`;
}

/* ---------- Realestate.co.nz: the ads on white, words in their blue ---------- */
function realestateMarkup(p, { vars, count, next }) {
  const [flatmates, south, surprise, door, friend] = p.media;
  const alt = { Outdoor: "Flatmates billboard, with a pillow", "South facing": "South facing billboard, with a dead pot plant", Surprise: "Surprise billboard, with a positive pregnancy test", "Next door": "Next door street poster, with a party flat\u2019s Wi-fi", "New friend": "New friend bus stop poster, with a pug" };
  const pic = (m, cls = "") => `<img class="${cls}" src="${m.src}" alt="${esc(alt[m.title] || m.title)}" width="1800" height="1273" loading="lazy" decoding="async" />`;
  return `
    <section class="case panel stage-panel re" data-project="${p.id}" data-layout="sixth" style="${vars}">
      ${caseBar(count)}
      <header class="re-head">
        <h2>Your next rental <br>starts here</h2>
        <div class="re-side">
          <p>${noWidow(p.line).replace(" — ", "&nbsp;— ")}</p>
          <p class="re-award">${awardsLine(p)}</p>
        </div>
      </header>
      <div class="re-ads">${pic(flatmates)}${pic(south)}${pic(surprise)}${pic(door, "re-up")}${pic(friend, "re-up")}</div>
      ${campaignNext(next)}
    </section>`;
}

/* ---------- ABC: the pints, then every local on one radio dial ---------- */
// badge number | frequency | town, in the order they sit on the dial: AM, then FM
const LOCALS = "36|540 AM|Kynuna, QLD;32|549 AM|Hill End, NSW;42|594 AM|Natimuk, VIC;23|603 AM|Port Hedland, WA;39|612 AM|Goodna, QLD;12|630 AM|Townsville, QLD;16|639 AM|Port Augusta, SA;14|666 AM|Kingston, ACT;15|675 AM|Broome, WA;44|684 AM|Taylors Arm, NSW;9|702 AM|Dampier, WA;10|702 AM|Springwood, NSW;29|702 AM|Como, NSW;2|774 AM|Flowerdale, VIC;46|801 AM|Cairns, QLD;8|810 AM|Cobargo, NSW;27|828 AM|Geraldton, WA;7|837 AM|Rockhampton, QLD;43|855 AM|Bundaberg, QLD;22|891 AM|Murray Bridge, SA;4|936 AM|Dunalley, TAS;0|999 AM|Silverton, NSW;19|1062 AM|Overland Corner, SA;28|1188 AM|Exmouth, WA;31|1233 AM|Newcastle, NSW;17|1476 AM|Mount Gambier, SA;5|1485 AM|North Shields, SA;37|1548 AM|Emerald, QLD;48|1602 AM|Warrnambool, VIC;40|89.7 FM|Bright, VIC;21|90.3 FM|Maroochydore, QLD;3|91.1 FM|Bridgewater, VIC;41|91.1 FM|Rochester, VIC;18|91.7 FM|Launceston, TAS;38|91.7 FM|Mudgeeraba, QLD;30|92.3 FM|Glenreagh, NSW;33|92.5 FM|Woy Woy, NSW;6|94.5 FM|Rappville, NSW;25|97.3 FM|Wollongong, NSW;24|97.7 FM|Shepparton, VIC;34|101.1 FM|Mackay, QLD;1|102.5 FM|Gidgegannup, WA;26|103.5 FM|Batemans Bay, NSW;45|104.3 FM|Mildura, VIC;11|104.9 FM|Mallacoota, VIC;13|105.1 FM|Bremer Bay, WA;47|105.7 FM|Darwin, NT;20|106.1 FM|Katherine, NT;35|106.7 FM|Innisfail, QLD".split(";").map((l) => l.split("|"));
// a loose handful of the locals, printed. Where each one lies is in campaigns.css
const LOOSE = [["silverton", "Silverton", 820], ["flowerdale", "Flowerdale", 819], ["cobargo", "Cobargo", 819], ["dampier", "Dampier", 562], ["wollongong", "Wollongong", 628], ["exmouth", "Exmouth", 563], ["batemansbay", "Batemans Bay", 820]];
function abcMarkup(p, { vars, count, next }) {
  const [pints, flick, plates, bullocks, silverton] = p.media;
  const pic = (m, w, h, cls = "") => `<img class="${cls}" src="${m.src}" alt="${esc(m.title)}" width="${w}" height="${h}" loading="lazy" decoding="async" />`;
  return `
    <section class="case panel stage-panel ky" data-project="${p.id}" data-layout="dial" style="${vars}">
      ${caseBar(count)}
      <h2 class="ky-name">${esc(p.title)}</h2>
      <picture><source media="(max-width: 700px)" srcset="assets/abc/pints-tall-16-1290.webp 1290w, assets/abc/pints-tall-16.webp 2100w" sizes="100vw" width="1290" height="871" /><img class="ky-bleed" src="${pints.src}" alt="${esc(pints.title)}" width="1920" height="1080" /></picture>
      <div class="ky-line"><p>${noWidow(p.line)}</p></div>
      ${p.film ? `<div class="ky-wide">${(p.film.type === "video" ? mediaVideoFile : mediaEmbed)(p.film)}</div>` : ""}
      <div class="ky-dial">
        <div class="ky-band" data-sideways tabindex="0" role="group" aria-label="All the locals, in order of frequency. Use the left and right arrow keys">
          ${LOCALS.map(([n, f, t]) => `<button class="ky-local" type="button" tabindex="-1" data-f="${f}" data-t="${t}" aria-label="${f}, ${t}"><img data-src="assets/abc/dial-${n.padStart(2, "0")}-6.webp" alt="" draggable="false" decoding="async" /></button>`).join("")}
        </div>
        <i class="ky-ticks" aria-hidden="true"></i>
        <p class="ky-now" aria-live="polite"><b></b><span></span></p>
      </div>
      ${pic(flick, 1600, 900, "ky-wide")}
      <div class="ky-plates">${plates.items.map((m) => pic(m, 1600, 2000)).join("")}</div>
      ${pic(bullocks, 2400, 1200, "ky-bleed")}
      <div class="ky-drawn">${silverton.items.filter((m) => m.src.includes("drawn")).map((m) => pic(m, 1720, 1007)).join("")}</div>
      <div class="ky-loose">${LOOSE.map(([k, t, w]) => pic({ src: `assets/abc/print-${k}-6.webp`, title: `The ${t} badge, printed` }, w, 820, `is-${k}`)).join("")}</div>
      ${campaignNext(next)}
    </section>`;
}
// the dial: the local under the needle is the big one. Only moves when you move it
function initDial(root) {
  const band = root.querySelector(".ky-band");
  if (!band) return null;
  // the moving glasses are the heaviest picture here. They are fetched and opened while the cover is being looked at, not halfway through a scroll
  const glasses = root.querySelector('img[src*="flick-"]'), cover = root.querySelector("img");
  const early = () => { if (!glasses?.isConnected) return; glasses.loading = "eager"; glasses.decode?.().catch(() => {}); };
  if (cover === glasses || cover?.complete) early(); else cover?.addEventListener("load", early, { once: true });
  const all = [...band.children], now = root.querySelector(".ky-now"), ticks = root.querySelector(".ky-ticks"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cell = 1, centre = 0, on = -1, aim = null, queued = 0, from = null, moved = 0;
  const draw = () => {
    queued = 0;
    const at = band.scrollLeft / cell, near = Math.max(0, Math.min(all.length - 1, Math.round(at)));
    all.forEach((b, i) => {
      const d = i - at, a = Math.min(1, Math.abs(d)), e = a * a * (3 - 2 * a);
      b.firstElementChild.style.transform = Math.abs(d) > 9 ? "" : `translateX(${(Math.sign(d) * e * cell * 0.52).toFixed(2)}px) scale(${(1 - 0.5 * e).toFixed(4)})`;
    });
    ticks.style.backgroundPositionX = `${centre - Math.round(band.scrollLeft * devicePixelRatio) / devicePixelRatio}px`; // the tick runs down the exact middle of the needle
    if (near !== on) { on = near; now.firstChild.textContent = all[on].dataset.f; now.lastChild.textContent = all[on].dataset.t; }
  };
  const ask = () => { queued ||= requestAnimationFrame(draw); };
  const go = (i, soft = true) => band.scrollTo({ left: Math.max(0, Math.min(all.length - 1, i)) * cell, behavior: soft && !calm ? "smooth" : "instant" });
  const size = () => { const keep = on < 0 ? all.findIndex((b) => b.dataset.t.startsWith("Silverton")) : on; cell = (all[all.length - 1].offsetLeft - all[0].offsetLeft) / (all.length - 1) || 1; centre = Math.floor(ticks.offsetWidth / 2); ticks.style.setProperty("--cell", cell + "px"); ticks.style.setProperty("--mid", centre + "px"); go(keep, false); draw(); };
  const watch = new ResizeObserver(size);
  watch.observe(band);
  // the badges you see first are fetched as the page opens and come up together. The rest follow, nearest first, before you reach them
  const mid = Math.max(0, all.findIndex((b) => b.dataset.t.startsWith("Silverton"))), order = all.map((b, i) => [Math.abs(i - mid), b.firstElementChild]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const fetchOne = (img) => { img.src = img.dataset.src; return img.decode().catch(() => {}); };
  const show = (img) => img.classList.add("is-in");
  const first = order.slice(0, 13), rest = order.slice(13);
  let gone = false, near = null;
  const ready = Promise.all(first.map(fetchOne)).then(() => first.forEach(show));
  Promise.race([ready, new Promise((ok) => setTimeout(ok, 2500))]).then(() => { if (!gone) { first.forEach((i) => i.complete && show(i)); more(); } });
  // the ones further along wait until the dial itself comes up the page
  const more = () => { near = new IntersectionObserver((seen) => { if (seen.some((s) => s.isIntersecting)) { near.disconnect(); rest.forEach((i) => fetchOne(i).then(() => show(i))); } }, { root: flowing() ? null : root, rootMargin: "35% 0px" }); near.observe(band); };
  band.addEventListener("scroll", ask, { passive: true });
  // quick presses add up: each one steps on from where the last was heading
  band.addEventListener("keydown", (e) => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!s || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); e.stopPropagation(); aim = Math.max(0, Math.min(all.length - 1, (aim ?? on) + s)); go(aim); });
  ["pointerdown", "wheel", "touchstart"].forEach((n) => band.addEventListener(n, () => { aim = null; }, { passive: true }));
  // a mouse can drag it. Fingers and trackpads already slide it
  band.addEventListener("pointerdown", (e) => { moved = 0; if (e.pointerType === "mouse" && e.button === 0) from = { x: e.clientX, s: band.scrollLeft }; });
  const pull = (e) => { if (!from) return; const k = band.getBoundingClientRect().width / band.offsetWidth || 1, dx = (e.clientX - from.x) / k; moved = Math.max(moved, Math.abs(dx)); if (moved > 4) { band.classList.add("is-held"); band.scrollLeft = from.s - dx; } };
  const drop = () => { if (!from) return; from = null; if (band.classList.contains("is-held")) { const i = Math.round(band.scrollLeft / cell); go(i); setTimeout(() => band.classList.remove("is-held"), 420); } };
  addEventListener("pointermove", pull); addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  all.forEach((b, i) => b.addEventListener("click", () => { if (moved <= 4) go(i); }));
  return () => { gone = true; near?.disconnect(); watch.disconnect(); cancelAnimationFrame(queued); removeEventListener("pointermove", pull); removeEventListener("pointerup", drop); removeEventListener("pointercancel", drop); };
}

/* ---------- moving parts ---------- */
const SKY = 100 / 2.6; // the sky is 2.6 scenes tall
function initCampaigns(root) {
  const dial = initDial(root);
  if (dial) return dial;
  // Black Heart: the words of the song that's on sit under the drawings, and fold away when it pauses or ends
  const row = root.querySelector(".bh-row");
  row?.querySelectorAll("[data-track]").forEach((track) => {
    const words = row.querySelector(`[data-words="${track.dataset.n}"]`), audio = track.querySelector("audio");
    audio.addEventListener("play", () => {
      row.querySelectorAll(".is-open").forEach((w) => w.classList.remove("is-open"));
      row.dataset.on = track.dataset.n;
      words.classList.add("is-open");
    });
    audio.addEventListener("pause", () => words.classList.remove("is-open")); // also fires when the song ends
  });
  // WWF: the finger rises, the waves slide past each other, and each picture lifts and straightens. Only ever moves with the scroll.
  const rise = root.querySelector(".oc-rise");
  if (!rise) return () => {};
  const page = rise.parentElement, waves = [...page.querySelectorAll("[data-drift]")], pics = [...page.querySelectorAll(".oc-pic, .oc-big img, .oc-heap")], get = (k) => rise.querySelector(k), crew = [...page.querySelectorAll(".oc-one")], mob = page.querySelector(".oc-crowd");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, close = () => document.documentElement.classList.contains("is-close");
  page.querySelectorAll("img:not(.ml-gif)").forEach((i) => i.decode?.().catch(() => {})); // get the pictures ready before they're needed
  const scene = get(".oc-scene"), sheet = get(".oc-sheet"), sky = get(".oc-sky"), words = get(".oc-head"), afloat = [["boat", 2.4, 0, 2.5], ["tuna", 1.8, 1.9, 1.5], ["tentacle", 2, 3.4, 0]].map(([k, ...how]) => [get(`.oc-${k}`), ...how]);
  const line = !still && window.ScrollTimeline ? new ScrollTimeline({ source: document.documentElement.classList.contains("flows") ? document.scrollingElement : root, axis: "block" }) : null, runs = [], poses = [];
  let full = 1, far = 0, start = 0, hold = 1, tiles = [], queued = 0, last = 0, glide = root.scrollTop, sway = glide;
  // the words, the finger, the fish and the tentacle are one sheet, held on a sea that stays put. Everything is measured once, so scrolling only slides it
  const sunk = (e, t) => { const p = Math.max(0, Math.min(1, (t - e.dataset.late * 0.35) / 0.65)); return ((1 - p) ** 2 * 72).toFixed(2); }; // each finger comes up in its own time
  // the emails and the crowd of fingers are a lot of pieces to keep ready, so they rest until the page is nearly at them
  const rest = new IntersectionObserver((seen) => seen.forEach((s) => s.target.classList.toggle("is-away", !s.isIntersecting)), { root: root.classList.contains("stage") && !document.documentElement.classList.contains("flows") ? root : null, rootMargin: "80% 0px" });
  page.querySelectorAll(".oc-heap, .oc-crowd").forEach((e) => rest.observe(e));
  const flat = (t) => close() ? t.replace(/translate3d\((.+),0\)/, "translate($1)") : t; // 3d gives a part a layer of its own, which Safari needs to scroll it smoothly. Pinched in, that is too much for a phone to hold
  const measure = () => {
    runs.splice(0).forEach((a) => a.cancel()); poses.splice(0).forEach(([e]) => ["transform", "translate", "rotate"].forEach((k) => e.style.removeProperty(k)));
    const box = words.getBoundingClientRect(), end = (get(".oc-awards").getBoundingClientRect().bottom - box.top) / Math.max(1, box.height) * words.offsetHeight; // where the awards finish
    full = Math.max(1, scene.offsetHeight);
    far = Math.max(0, Math.min(end + full * 0.07, full * 0.775) - get(".oc-finger").offsetTop); // how far the finger has to come
    start = rise.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    hold = Math.max(1, get(".oc-hold").getBoundingClientRect().height);
    tiles = waves.map((w) => w.offsetHeight * 2400 / 760); // one length of the printed sea, which joins itself end to end
    words.style.transform = flat(`translate3d(0,${(-far / Math.max(1, words.offsetHeight) * 100).toFixed(3)}%,0)`); // the words sit just above the finger
    if (line) tie();
  };
  // newer browsers: hand every movement to the browser as a track along the scroll, so it can never lag behind or stutter
  const tie = () => {
    const h = root.clientHeight, end = Math.max(1, root.scrollHeight - h), top = root.getBoundingClientRect().top - root.scrollTop;
    const track = (e, stops, pose) => { poses.push([e, pose]); if (!close()) runs.push(e.animate([...new Set([0, ...stops, end].map((y) => Math.max(0, Math.min(end, y))))].sort((a, b) => a - b).map((y) => ({ offset: y / end, ...pose(y) })), { timeline: line, fill: "both" })); };
    const at = (y) => Math.max(0, Math.min(1, (y - start) / hold)), swell = (y, late) => Math.sin(y / full * 3.4 - late);
    const beats = Array.from({ length: 24 }, (_, n) => n * full * 0.095); // enough points to draw the swell, for as long as the scene is in view
    track(sheet, [start, start + hold], (y) => ({ transform: `translate3d(0,${(far * (1 - at(y)) / full * 100).toFixed(3)}%,0)` }));
    track(sky, [start, start + hold], (y) => ({ transform: `translate3d(0,${(-far * at(y) / full * SKY).toFixed(3)}%,0)` }));
    waves.forEach((w, n) => {
      const slide = Math.max(-1, Math.min(1, end * w.dataset.drift / tiles[n])) * tiles[n], from = slide > 0 ? -slide : 0, heaves = scene.contains(w);
      track(w, heaves ? beats : [], (y) => ({ transform: `translate3d(${(from + slide * y / end).toFixed(2)}px,${heaves ? (swell(y, n * 1.1) * full * 0.003).toFixed(2) : 0}px,0)` }));
    });
    afloat.forEach(([e, turn, late, bob]) => track(e, beats, (y) => ({ transform: `translate3d(0,${(swell(y, late) * bob).toFixed(2)}%,0) rotate(${(swell(y, late + 1.2) * turn).toFixed(2)}deg)` })));
    const sea = mob.getBoundingClientRect(), from = sea.top - top - h * 0.86, run = Math.max(1, Math.min(end, sea.bottom - top - h * 0.96) - from); // the crowd is all the way up just before the page ends
    crew.forEach((e) => track(e, [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => from + run * k / 8), (y) => ({ translate: `0 ${sunk(e, (y - from) / run)}%` })));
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
    const on = Math.max(0, Math.min(1, (glide - start) / hold)), swell = (late) => still ? 0 : Math.sin(sway / full * 3.4 - late); // on: 0 when the sea takes hold, 1 when it lets go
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
    const sea = mob.getBoundingClientRect(), up = (h * 0.86 - sea.top) / Math.max(1, sea.height - h * 0.1);
    crew.forEach((e) => { e.style.translate = `0 ${sunk(e, up)}%`; });
    pics.forEach((p) => {
      const r = p.getBoundingClientRect(), on = Math.max(0, Math.min(1, (h - r.top) / Math.min(r.height * 1.1, h)));
      p.style.setProperty("--more", ((1 - on) * (1 - on)).toFixed(3));
    });
  };
  // pinched in: the same poses, set by hand, so the phone isn't holding a big layer for each wave and fish
  const pose = () => { queued = 0; const y = root.scrollTop; poses.forEach(([e, at]) => { const p = at(y); if (p.transform) p.transform = flat(p.transform); Object.assign(e.style, p); }); };
  const onClose = () => { if (!line) return; cancelAnimationFrame(queued); queued = 0; measure(); if (close()) pose(); };
  addEventListener("closeup", onClose);
  const queue = () => { if (line) { if (close()) queued ||= requestAnimationFrame(pose); return; } queued ||= requestAnimationFrame(move); };
  root.addEventListener("scroll", queue, { passive: true });
  const fit = () => { measure(); queue(); };
  addEventListener("resize", fit);
  measure(); if (!line) move(performance.now());
  document.fonts?.ready.then(fit); // once the real lettering is in, the gap can change
  const grown = line && new ResizeObserver(() => { cancelAnimationFrame(queued); queued = requestAnimationFrame(() => { queued = 0; measure(); if (close()) pose(); }); });
  grown?.observe(page);
  return () => { rest.disconnect(); grown?.disconnect(); runs.forEach((a) => { try { a.commitStyles(); } catch {} a.cancel(); }); /* holds its pose while the page fades */ root.removeEventListener("scroll", queue); removeEventListener("resize", fit); removeEventListener("closeup", onClose); cancelAnimationFrame(queued); };
}
