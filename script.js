/* very wide windows: 1848px is where the page column (1680 + margins) stops growing, so everything scales up together from there.
   The home page also has to fit the height, so it scales by whichever runs out first. Set first, so later resize work measures the right size. */
(function fitWide() {
  const root = document.documentElement, stage = document.querySelector(".stage");
  // extra wide, short screens (from 2.1:1, fully by 2.35:1): shrink the page until its tallest image fits the height, and centre it.
  // Heights are each project's tallest image when the column is 1680 wide. No Ugly Gut and the awards keep the full width on purpose.
  const TALLEST = { "black-heart": 945, "bulla": 945, "abc-know-your-local": 945, "post-it": 945, "hard-rated": 1188, "realestate": 1188, "x-long-white": 1340 };
  const FULL = ["no-ugly", "wwf", "awards"];
  const set = () => {
    const w = (stage && stage.clientWidth) || innerWidth, h = innerHeight;
    let wide = Math.max(1, w / 1848), column = 1680;
    const id = stage?.querySelector(".stage-panel")?.dataset.project;
    if (w > 1848 && id && !FULL.includes(id)) {
      const amount = Math.max(0, Math.min(1, (w / h - 2.1) / 0.25));
      const fit = h / ((TALLEST[id] || 1200) * 1.05); // a little air above and below
      wide += (Math.max(1, Math.min(wide, fit)) - wide) * amount;
      column -= column * (1 - Math.max(0.6, Math.min(1, fit))) * amount;
    }
    root.style.setProperty("--wide", wide.toFixed(4));
    if (stage) {
      stage.style.setProperty("--maxw", column.toFixed(1) + "px");
      if (w > 1848) stage.style.setProperty("--pad", ((w / wide - column) / 2).toFixed(2) + "px");
      else stage.style.removeProperty("--pad");
    }
    root.style.setProperty("--wide-home", Math.max(1, Math.min(innerWidth / 1848, innerHeight / 760)).toFixed(4));
  };
  set();
  addEventListener("resize", set);
  if (stage && "ResizeObserver" in window) new ResizeObserver(set).observe(stage);
  if (stage) new MutationObserver(set).observe(stage, { childList: true }); // a project opened
})();

/* =============================================================
   ZAC & CASEY — Portfolio (001)  ·  data + render + motion
   ============================================================= */

const projects = [
  {
    id: "abc-know-your-local", year: 2026, client: "Australian Broadcasting Corporation", short: "ABC", title: "Know Your Local (TBC)",
    line: "We turned country pubs into the home of their town’s ABC emergency frequency, printed on the pint glasses locals already hold.",
    role: "Design / Illustration / Activation", result: "Locals know where to tune in when it counts.",
    image: "assets/abc-kyl-board-lockup.jpg", thumb: "assets/abc-kyl-board-badges.jpg",
    awards: [], // when the case study is ready, add  film: { type: "video", ... }  here. It goes in under the first line
    media: [
      { type: "image", title: "Pint glasses lined up on a bar, each with its own local radio badge", src: "assets/lite/abc-kyl-board-lockup-16-3840.webp" },
      { type: "image", title: "One pint glass, with the badge changing from local to local", src: "assets/abc/flick-1920-4.webp" },
      { type: "imageGrid", third: true, items: [
        { title: "106.7 FM Innisfail", src: "assets/abc-kyl-plate-1067fm-v4.jpg" },
        { title: "97.3 FM Wollongong", src: "assets/abc-kyl-plate-973fm-v4.jpg" },
        { title: "828 AM Geraldton", src: "assets/abc-kyl-plate-828am-v4.jpg" }
      ] },
      { type: "image", title: "684 AM Taylors Arm", src: "assets/abc-kyl-plate-684am-v4.jpg" },
      { type: "imageGrid", items: [
        { title: "The Silverton car being drawn, from loose pencil to finished ink", src: "assets/abc/silverton-drawn-4.webp" },
        { title: "Silverton 999 AM badge with the finished car illustration", src: "assets/silverton-badge.png?v=2" }
      ] }
    ]
  },
  {
    id: "x-long-white", year: 2026, client: "X by Long White", title: "The Sugar Liquidation Sale!",
    line: "We turned the sugar Long White left out of its new RTD, X, into a full-blown mid-90s sugar sale — starring our deranged salesman, Gary.",
    role: "Launch Platform / Film / Social", result: "Gary lived, and sold unused sugar.",
    image: "assets/xlong-1.jpg", thumb: "assets/xlong-2.jpg",
    watch: "https://vimeo.com/1132862636",
    awards: ["Effie ’26 Silver", "Bestads Best Interactive", "AXIS ’26 7× Finalist", "AWARD ’26 Finalist", "Mumbrella ’26 Shortlist"],
    media: [
      { type: "video", title: "Sugar Liquidation — case study", src: "assets/xlong-final.mp4", poster: "assets/xlong-final-poster.jpg" },
      { type: "embed", title: "Gary’s Sugar Liquidation Sale — the film", src: "https://player.vimeo.com/video/1132862636", autoplay: true },
      { type: "image", title: "The craziest sale", src: "assets/xlong-seq-01.jpg" },
      { type: "imageGrid", items: [
        { title: "Out of home", src: "assets/xlong-seq-02.jpg" },
        { title: "Out of home", src: "assets/xlong-seq-03.jpg" }
      ] },
      { type: "embed", title: "Sugar Liquidation — Dancing", src: "https://player.vimeo.com/video/1132863466", poster: "assets/xlong-dancing-poster.jpg", autoplay: true },
      { type: "image", title: "The notebook", src: "assets/xlong-seq-04.gif" },
      { type: "embed", title: "Sugar pour", src: "https://player.vimeo.com/video/1195854720", poster: "assets/xlong-sugar-pour-poster.jpg", autoplay: true },
      { type: "image", title: "Merch", src: "assets/xlong-merch-grid.jpg" },
      { type: "image", title: "Sticker system", src: "assets/xlong-support-7-trim.jpg" },
      { type: "image", title: "Playing cards", src: "assets/xlong-playing-cards-box.jpg" }
    ]
  },
  {
    id: "hard-rated", year: 2026, client: "Hard Rated", title: "The Hard Rated Homecoming",
    line: "To launch Hard Rated in New Zealand, we turned one Kiwi in Sydney into a national retrieval mission — then gave him every reason to come home.",
    role: "Launch / Activation / PR", result: "An Aussie apology became national news.",
    image: "assets/hard-rated-helicopter-hero.jpg", thumb: "assets/hard-rated-human-billboards.jpg",
    watch: "https://vimeo.com/1195855067",
    awards: ["Spikes Asia ’26 Silver", "Mumbrella ’26 Winner", "Effie ’26 2× Bronze", "AXIS ’26 2× Bronze", "AXIS ’26 3× Finalist", "AWARD ’26 Finalist", "Cairns Crocodiles ’26 2× Finalist", "Bestads Best Print"],
    media: [
      { type: "image", title: "Helicopter banner", src: "assets/hard-rated-helicopter-hero.jpg" },
      { type: "video", title: "The Homecoming — case study", src: "assets/hard-rated-film.mp4", poster: "assets/hard-rated-film-poster.jpg" },
      { type: "image", title: "Newspaper takeover", src: "assets/hard-rated-newspaper-photo-v25.jpg" },
      { type: "embed", title: "Operation Helicopter", src: "https://player.vimeo.com/video/1195854179", poster: "assets/hard-rated-helicopter-hero.jpg", autoplay: true },
      { type: "image", title: "Homecoming street posters", src: "assets/hard-rated-homecoming-support-6.jpg" },
      { type: "image", title: "Welcome home Grayson", src: "assets/hard-rated-arrivals-v19.jpg" }
    ]
  },
  {
    id: "wwf", year: 2025, client: "WWF", title: "Give Shane Jones the Finger",
    line: "We got 40,000+ New Zealanders to send a corrupt Oceans and Fisheries Minister the fish finger.",
    role: "Activation / Protest / Earned", result: "40,000+ fingers given to Shane.",
    image: "assets/wwf-seq-01.jpg", thumb: "assets/wwf-seq-05.jpg",
    watch: "https://vimeo.com/1110653590",
    awards: ["AXIS ’25 3× Bronze", "AXIS ’25 Finalist", "AWARD ’25 Bronze", "AWARD ’25 Finalist", "Webby ’25 Honoree", "Cairns Crocodiles ’25 Bronze"],
    media: [
      { type: "embed", title: "WWF — The Finger", src: "https://player.vimeo.com/video/1110653590", poster: "assets/wwf-video-poster.jpg" },
      { type: "image", title: "Campaign hero", src: "assets/wwf-seq-01.jpg" },
      { type: "image", title: "The platform", src: "assets/wwf-seq-02.png" },
      { type: "image", title: "The platform", src: "assets/wwf-seq-03.png" },
      { type: "imageGrid", items: [
        { title: "On the ground", src: "assets/wwf-seq-04.jpg" },
        { title: "On the ground", src: "assets/wwf-seq-05.jpg" }
      ] },
      { type: "image", title: "Earned coverage", src: "assets/wwf-seq-06.jpg" }
    ]
  },
  {
    id: "no-ugly", year: 2025, client: "No Ugly Gut", title: "Beauty is Gut Deep",
    line: "We turned probiotic bacteria into works of art for a wellness drink brand called No Ugly Gut.",
    role: "Design / OOH / Film", result: "Bacteria worth staring at.",
    image: "assets/nougly-video-poster.jpg", thumb: "assets/nougly-seq-02.jpg",
    watch: "https://vimeo.com/1110651390",
    awards: ["AXIS ’25 2× Silver", "AXIS ’25 2× Bronze", "Little Black Book Work of the Week"],
    media: [
      { type: "embed", title: "No Ugly Gut", src: "https://player.vimeo.com/video/1110651390", poster: "assets/nougly-video-poster.jpg" },
      { type: "image", title: "Campaign cover", src: "assets/nougly-seq-01.jpg" },
      { type: "image", title: "OOH", src: "assets/nougly-seq-02.jpg" },
      { type: "image", title: "Press", src: "assets/nougly-seq-04.jpg", portrait: true },
      { type: "image", title: "OOH", src: "assets/nougly-seq-05.jpg" }
    ]
  },
  {
    id: "post-it", year: 2022, client: "Post-it", title: "A Little Space to Think",
    line: "We made the humble note relevant again, when the world was glued to screens in COVID lockdown.",
    role: "Film / Digital / Participation", result: "17M+ impressions.",
    results: ["17M+ impressions", "75.6K+ clicks to shop", "1.56% click-through, vs 0.08% standard"], // from the case study film
    image: "assets/postit-1.jpg", thumb: "colours",
    watch: "https://vimeo.com/1258237216",
    awards: ["AWARD ’22 Bronze", "AWARD ’22 2× Finalist", "Immortal ANZ Finalist", "MAD STARS Finalist", "Bestads Interactive"],
    media: [
      { type: "video", title: "Post-it — case study", src: "assets/postit-film-v12.mp4", poster: "assets/vimeo-1258237216.jpg" },
      { type: "screens", items: [
        { slot: "wide", title: "Pink takeover ad around a news page", src: "assets/postit-display-v11.webp", words: { w: 1800, h: 1012, x: 900, y: 346, size: 25 } },
        { slot: "left", title: "Blank orange ads on Instagram and Facebook", src: "assets/postit-social-v11.webp" },
        { slot: "right", title: "Blank teal ad on TikTok", src: "assets/postit-tiktok-v11.webp", words: { w: 984, h: 1120, x: 492, y: 498, size: 23 } }
      ] }
    ]
  },
  {
    id: "realestate", year: 2025, client: "Realestate.co.nz", title: "Your Next Rental Starts Here",
    line: "We highlighted all the reasons renters move — to show that finding your next rental starts at Realestate.co.nz.",
    role: "OOH / Print / Platform", result: "Renters felt seen and heard.",
    image: "assets/realestate-1.jpg", thumb: "assets/realestate-seq-02.jpg",
    watch: "https://zacandcasey.com/realestate-co-nz",
    awards: ["Bestads Best Outdoor"],
    media: [
      { type: "image", title: "Outdoor", src: "assets/realestate-seq-01.jpg" },
      { type: "image", title: "South facing", src: "assets/realestate-seq-02.jpg" },
      { type: "image", title: "Surprise", src: "assets/realestate-seq-04.jpg" },
      { type: "image", title: "Next door", src: "assets/realestate-seq-03.jpg" },
      { type: "image", title: "New friend", src: "assets/realestate-seq-05.jpg" }
    ]
  },
  {
    id: "black-heart", year: 2026, client: "Black Heart Rum", title: "The Shanty for Missing Chums",
    line: "We rewrote a sea shanty to drag flaky mates out of group-chat purgatory and into the night.",
    role: "Audio / Radio / Craft", result: "The hermits left their caves.",
    image: "assets/black-heart-award-board.jpg", thumb: "assets/black-heart-pirate-full-song.png",
    watch: "https://www.bestadsontv.com/best/radio",
    awards: ["AXIS ’26 Silver", "AXIS ’26 2× Bronze", "AWARD ’26 Finalist", "Bestads Best Radio"],
    media: [
      { type: "image", title: "“I’ve got work”", src: "assets/black-heart-pirate-work.png" },
      { type: "audio", title: "I’ve Got Work", src: "assets/black-heart-work.mp3", duration: "0:30", lyrics: ["You say, “I’ve got work,” then abscond", "Like we’re all jobless vagabonds", "You heart a meme but nev’r respond", "Still reckon you’re a bro", "Soon may the Black Heart come", "We’ll round up ev’ry missing chum", "Crack a can and call your name", "The night starts with a rum"] },
      { type: "image", title: "“It might rain”", src: "assets/black-heart-pirate-rain.png" },
      { type: "audio", title: "It Might Rain", src: "assets/black-heart-rain.mp3", duration: "0:30", lyrics: ["You say, “It might rain,” then you bail", "The sky’s just grey, no wind, no gale", "You’ve got four coats and still you quail", "Like rain could kill a man", "Soon may the Black Heart come", "We’ll round up ev’ry missing chum", "Crack a can and call your name", "The night starts with a rum"] },
      { type: "image", title: "“I’m broke”", src: "assets/black-heart-pirate-broke.png" },
      { type: "audio", title: "I’m Broke", src: "assets/black-heart-broke.mp3", duration: "0:30", lyrics: ["You say, “I’m broke,” then stay in", "Order naan and a butter chicken", "Spend forty bucks, for not one grin", "But say a night’s too much", "Soon may the Black Heart come", "We’ll round up ev’ry missing chum", "Crack a can and call your name", "The night starts with a rum"] },
      { type: "image", title: "The full crew", src: "assets/black-heart-pirate-full-song.png" },
      { type: "audio", title: "The Full Shanty", src: "assets/black-heart-full-song.mp3", duration: "1:30", lyrics: ["Soon may the Black Heart come", "We’ll round up ev’ry missing chum", "Crack a can and call your name", "The night starts with a rum", "Black Heart in hand, we ring the bell", "Still in ya trackies, look like hell", "You raise the can and laugh as well", "The crew is back as one", "Black Heart Rum.", "The call of ye crew since 1842"] },
      { type: "image", title: "Award board", src: "assets/black-heart-award-board.jpg" }
    ]
  },
  {
    id: "bulla", year: 2024, client: "Bulla Family Dairy", title: "Chief Cottage Cheese Officer", titleLines: ["Chief Cottage", "Cheese Officer"],
    line: "We created a lovable, cringeworthy cottage-cheese influencer for Australia’s most beloved dairy company. She blew up on the TikToks, landed on The Gruen Transfer, and even earned real media for selling too much cottage cheese.",
    role: "Character / Social / Earned", result: "Sold too much cottage cheese.", news: "https://www.abc.net.au/news/2025-04-23/tiktok-videos-cottage-cheese-sales-boom/105200556",
    image: "assets/bulla-1.jpg", thumb: "assets/bulla-seq-01.png",
    watch: "https://vimeo.com/951795401",
    awards: ["B&T ’24 Best Digital — Winner", "B&T ’24 Bravery Finalist", "B&T ’24 Social Finalist", "AWARD ’25 Finalist"],
    media: [
      { type: "embed", title: "Bulla on Gruen", src: "https://player.vimeo.com/video/951795401", poster: "assets/bulla-1.jpg" },
      { type: "embed", title: "Intro", src: "https://player.vimeo.com/video/1059403358", poster: "assets/bulla-intro-poster.jpg", orientation: "portrait", autoplay: true },
      { type: "embed", title: "POV", src: "https://player.vimeo.com/video/1059403352", poster: "assets/bulla-pov-poster.jpg", orientation: "portrait", autoplay: true },
      { type: "embed", title: "Eat in a Day", src: "https://player.vimeo.com/video/1059403329", poster: "assets/bulla-eat-poster.jpg", orientation: "portrait", autoplay: true },
      { type: "image", title: "Meet Margaret", src: "assets/bulla-seq-01.png" }
    ]
  }
];

const awardsData = [
  { org: "Cannes Young Lions", items: [["Global Gold", "2023 — Digital — Little Learners League"], ["Australian National Gold", "2023 — Digital"]] },
  { org: "Spikes Asia", items: [["Silver Spike", "2026 — Retail Promotions — Hard Rated Homecoming"]] },
  { org: "Effie Awards", items: [["Silver", "2026 — Most Original Thinking — X by Long White"], ["2× Bronze", "2026 — Beverages / New Product or Service — Hard Rated"]] },
  { org: "B&T Awards", items: [["Winner", "2024 — Best Digital Campaign — Bulla Margaret"], ["Finalist", "2024 — Award for Bravery — Bulla Margaret"], ["Finalist", "2024 — Best Use of Social — Bulla Margaret"]] },
  { org: "AWARD Awards", items: [["Bronze", "2022 — Best Use of Social — Post-it"], ["2× Finalist", "2022 — Integrated & Digital — Post-it"], ["Finalist", "2025 — Community — Bulla Margaret"], ["Bronze", "2025 — PR & Promotion — WWF The Finger"], ["Finalist", "2025 — Integrated Campaign — WWF The Finger"], ["Finalist", "2026 — Hard Rated Homecoming"], ["Finalist", "2026 — Product Launch — Sugar Liquidation Sale"], ["Finalist", "2026 — Shanty for Missing Chums"]] },
  { org: "AXIS Awards", wide: true, items: [["2× Silver", "2025 — No Ugly Gut"], ["2× Bronze", "2025 — No Ugly Gut"], ["3× Bronze", "2025 — WWF The Finger"], ["Finalist", "2025 — WWF The Finger"], ["2× Bronze", "2026 — Hard Rated Homecoming"], ["3× Finalist", "2026 — Hard Rated Homecoming"], ["Silver", "2026 — Radio Campaign — Shanty for Missing Chums"], ["2× Bronze", "2026 — Radio — Shanty for Missing Chums"], ["7× Finalist", "2026 — Sugar Liquidation Sale"]] },
  { org: "Cairns Crocodiles", items: [["Bronze", "2025 — Data-Driven — WWF The Finger"], ["Shortlist", "2025 — Changing the World — WWF"], ["2× Finalist", "2026 — Hard Rated Homecoming"]] },
  { org: "Webby Awards", items: [["Honoree", "2025 — Non-Profit — WWF: Give Shane Jones The Finger"]] },
  { org: "MAD STARS", items: [["Finalist", "2022 — Post-it A Little Space to Think"]] },
  { org: "Mumbrella", items: [["Winner", "2026 — Hard Rated Homecoming"], ["Shortlist", "2026 — Sugar Liquidation Sale"]] },
  { org: "Little Black Book", items: [["Work of the Week", "AUNZ — No Ugly Gut"]] },
  { org: "The Immortal Awards", items: [["ANZ Finalist", "2022 — Post-it A Little Space to Think"]] },
  { org: "Bestads", wide: true, items: [["Best Radio", "Black Heart — Shanty for Missing Chums"], ["Best Interactive", "X by Long White"], ["Best Interactive", "Post-it"], ["Best Print", "Hard Rated Official Apology"], ["Best Outdoor", "No Ugly Gut"], ["Best Outdoor", "realestate.co.nz Flatmates"]] }
];

/* signature colour per project — drives a duotone tint for each panel + its index hover */
const tones = {
  "abc-know-your-local": "#9a6440", // pub-timber brown
  "hard-rated": "#ffce00",   // campaign yellow, same as the project page
  "wwf": "#e9811a",          // the fish finger's orange, same as the project page
  "x-long-white": "#b51eb8", // the sale's purple, same as the project page
  "realestate": "#1877da",   // the blue of the ads
  "black-heart": "#e9d8b4",  // parchment, same as the project page
  "no-ugly": "#e2333f",      // the red of the headline
  "post-it": "#e5e340",      // campaign lime, from the film and the first note
  "bulla": "#1597bf"         // Bulla blue, same as the project page
};

const TOTAL = String(projects.length).padStart(2, "0");
const pad2 = (n) => String(n).padStart(2, "0");
const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- render: media ---------- */
function mediaImage(item, cls) {
  const optional = item.optional === true;
  return `<figure class="media-unit ${cls}"${optional ? ' style="display:none"' : ""}>
      <div class="media-frame"><img src="${item.src}" alt="${esc(item.title || "")}" loading="${optional ? "eager" : "lazy"}" decoding="async"${optional ? ' onload="this.closest(\'figure\').style.removeProperty(\'display\')"' : ""} /></div>
    </figure>`;
}
/* a mockup on its own, no caption (Post-it) */
function mediaScreen(item) {
  return `<figure class="media-unit screen screen--${item.slot}">
      <div class="media-frame"><img src="${item.src}" alt="${esc(item.title)}" loading="lazy" decoding="async" /></div>
    </figure>`;
}

/* looping films: the whole picture is the sound button. One click turns the sound on, the next turns it off. The small speaker shows which */
function soundButton(cls = "") {
  return `<button class="video-sound ${cls}" type="button" aria-label="Turn sound on" aria-pressed="false"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path class="is-off" d="m16 9.500 5 5m0-5-5 5"/><path class="is-on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.200a8.200 8.200 0 0 1 0 11.600"/></svg></span></button>`;
}
function mediaEmbed(item) {
  const portrait = item.orientation === "portrait";
  // Use the video's real Vimeo thumbnail (downloaded to assets/vimeo-<id>.jpg) so the
  // static frame always matches the actual video; fall back to a curated poster if needed.
  const vid = item.src.match(/\/video\/(\d+)/)?.[1];
  const poster = vid ? `assets/vimeo-${vid}.jpg` : item.poster;
  if (item.autoplay) {
    // ambient autoplaying video — muted, looping (Vimeo background mode) + click for sound
    const tok = item.src.includes("tiktok.com");
    const asrc = item.src + (tok ? "?autoplay=1&muted=1&loop=1&rel=0&controls=0&progress_bar=0&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&description=0&music_info=0" : "?background=1&autoplay=1&muted=1&loop=1&dnt=1");
    return `<div class="video ${portrait ? "video--portrait" : ""} ${tok ? "video--tok" : ""} is-loaded">
      <iframe src="${asrc}" title="${esc(item.title || "video")}" allow="autoplay; fullscreen; picture-in-picture" loading="lazy"></iframe>
      ${poster ? `<img class="video-cover" src="${poster}" alt="" decoding="async" />` : ""}
      ${soundButton()}
    </div>`;
  }
  const src = `${item.src}?title=0&byline=0&portrait=0&dnt=1`;
  return `<div class="video ${portrait ? "video--portrait" : ""}" data-video="${src}" role="button" tabindex="0" aria-label="Play ${esc(item.title || "video")}">
      <img class="video-poster" src="${poster}" alt="" decoding="async" />
      <span class="video-play"><span>▶</span></span>
    </div>`;
}
function mediaVideoFile(item) {
  // self-hosted clip — identical poster + ▶ treatment to a non-autoplay embed; click swaps in a <video>
  const portrait = item.orientation === "portrait";
  return `<div class="video ${portrait ? "video--portrait" : ""}" data-video-file="${item.src}" role="button" tabindex="0" aria-label="Play ${esc(item.title || "video")}">
      <img class="video-poster" src="${item.poster}" alt="" decoding="async" />
      <span class="video-play"><span>▶</span></span>
    </div>`;
}
function mediaTrack(image, audio, i) {
  return `<div class="track" data-track>
      <div class="track-cover"><img src="${image.src}" alt="${esc(image.title || "")}" loading="lazy" /></div>
      <div class="track-body">
        <div class="track-head"><b>${esc(audio.title)}</b><span>${audio.duration || "Audio"}</span></div>
        <div class="track-controls">
          <button class="track-play" type="button" aria-label="Play ${esc(audio.title)}">▶</button>
          <div class="track-progress" data-track-bar><i></i></div>
          <span class="track-time">0:00</span>
        </div>
        ${audio.lyrics?.length ? `<button class="track-lyrics-toggle" type="button">Lyrics +</button>
        <ol class="track-lyrics">${audio.lyrics.map((l) => `<li>${esc(l)}</li>`).join("")}</ol>` : ""}
        <audio src="${audio.src}" preload="none"></audio>
      </div>
    </div>`;
}

function renderMedia(project, skin = {}) {
  const m = project.media;
  const out = [];
  let i = 0;
  while (i < m.length) {
    const item = m[i];

    // group image + audio -> track deck (Black Heart)
    if (item.type === "image" && m[i + 1]?.type === "audio") {
      const tracks = [];
      while (m[i]?.type === "image" && m[i + 1]?.type === "audio") {
        tracks.push(mediaTrack(m[i], m[i + 1], i));
        i += 2;
      }
      out.push(`<div class="tracks">${tracks.join("")}</div>`);
      continue;
    }

    // group consecutive portrait embeds -> reel
    if (item.type === "embed" && item.orientation === "portrait") {
      const reel = [];
      while (m[i]?.type === "embed" && m[i]?.orientation === "portrait") {
        reel.push(mediaEmbed(m[i]));
        i += 1;
      }
      out.push(`<div class="reel">${reel.join("")}</div>`);
      continue;
    }

    if (item.type === "embed") { out.push(mediaEmbed(item)); i += 1; continue; }

    if (item.type === "video") { out.push(mediaVideoFile(item)); i += 1; continue; }

    if (item.type === "screens") { out.push(item.items.map(mediaScreen).join("")); i += 1; continue; }

    if (item.type === "imageGrid") {
      out.push(item.items.map((g) => mediaImage(g, "media-unit--half" + (item.third ? " media-unit--third" : ""))).join(""));
      i += 1; continue;
    }

    if (item.type === "image") {
      out.push(mediaImage(item, item.portrait ? "media-unit--portrait" : "")); // portrait posters render centred + capped, not full-bleed
      i += 1; continue;
    }
    i += 1;
  }
  // a big stat (or a line) set between the tiles
  if (skin.pull) {
    const at = Math.min(skin.pullAt ?? 1, out.length);
    out.splice(at, 0, `<div class="case-pull ${skin.pullKind === "quote" ? "case-pull--quote" : ""}" data-reveal><b>${esc(skin.pull).replace("×", '<span class="x">×</span>')}</b>${skin.pullLabel ? `<span>${esc(skin.pullLabel)}</span>` : ""}</div>`);
  }
  return out.join("");
}

/* ---------- render: awards (opens in the stage, like a project) ---------- */
/* one flat block of colour per metal. The total leads, then who gave it and what for */
const AWARD_METALS = [["Gold", /gold/], ["Silver", /silver/], ["Bronze", /bronze/], ["Best of", /winner|^best|work of the week/], ["Shortlisted", /./]];
function awardMetals() {
  const all = awardsData.flatMap((a) => a.items.map(([x, d]) => {
    const n = parseInt(x.match(/^(\d+)×/)?.[1] || "1", 10), title = x.replace(/^\d+× /, "");
    const parts = d.split(" — "), year = /^\d{4}$/.test(parts[0]) ? parts.shift() : "";
    return { org: a.org, n, title, year, parts, metal: AWARD_METALS.findIndex(([, is]) => is.test(title.toLowerCase())) };
  }));
  return AWARD_METALS.map(([name], i) => {
    const rows = all.filter((r) => r.metal === i);
    const plain = /^(silver|bronze|winner|finalist|shortlist)$/i; // the block already says it
    return `<section class="aw aw--${name.split(" ")[0].toLowerCase()}">
      <h3><b>${rows.reduce((s, r) => s + r.n, 0)}</b> <span>${name}</span></h3>
      <ul>${[...new Set(rows.map((r) => r.org))].map((org) => `<li><strong>${esc(org)}</strong>${rows.filter((r) => r.org === org).map((r) => `<p><span>${esc([plain.test(r.title) ? "" : r.title, ...r.parts].filter(Boolean).join(", "))}${r.n > 1 ? `&nbsp;<b>×${r.n}</b>` : ""}</span><time>${r.year}</time></p>`).join("")}</li>`).join("")}</ul>
    </section>`;
  }).join("");
}

/* =============================================================
   INTERACTIONS
   ============================================================= */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function initReveal(root = document) {
  const targets = root.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

function initFaviconCycle() {
  const link = document.querySelector('link[rel="icon"]');
  const canvas = document.createElement("canvas");
  if (!link || !canvas.getContext) return;
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  // the project tones, in the same order as the hero-hue keyframes
  const TONES = Object.values(tones);
  let i = 0;
  const draw = () => {
    const color = TONES[i++ % TONES.length];
    ctx.clearRect(0, 0, 64, 64);
    ctx.fillStyle = "#0c0c0c";
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(0, 0, 64, 64, 14); ctx.fill(); }
    else ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = color;
    ctx.font = "800 46px 'Bricolage Grotesque', 'Helvetica Neue', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("&", 32, 35);
    link.type = "image/png";
    link.href = canvas.toDataURL("image/png");
  };
  // wait for the web font so the glyph is rendered in Bricolage, not a fallback
  const start = () => { draw(); if (!reduceMotion) setInterval(draw, 2000); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
  else start();
}

/* TikTok's player, spoken to in the same words as Vimeo's, so both kinds of film share one set of rules */
function tiktokPlayer(iframe) {
  let isReady = false, muted = true, tick = null, up;
  const ready = new Promise((ok) => { up = ok; });
  const say = (type) => ready.then(() => { iframe.contentWindow?.postMessage({ type, "x-tiktok-player": true }, "https://www.tiktok.com"); });
  const hear = (e) => {
    if (e.source !== iframe.contentWindow || e.origin !== "https://www.tiktok.com" || !e.data?.["x-tiktok-player"]) return;
    const { type, value } = e.data;
    if (type === "onPlayerReady" && !isReady) { isReady = true; up(); if (muted) say("mute"); }
    if (type === "onMute" && value === false && muted) say("mute"); // never starts talking by itself
    if (type === "onCurrentTime") tick?.({ seconds: value.currentTime });
  };
  window.addEventListener("message", hear);
  return {
    ready: () => ready, play: () => say("play"), pause: () => say("pause"), setVolume: () => Promise.resolve(),
    setMuted: (m) => { muted = m; return say(m ? "mute" : "unMute"); },
    on: (name, fn) => { if (name === "timeupdate") tick = fn; }, off: (name) => { if (name === "timeupdate") tick = null; },
    destroy: () => { window.removeEventListener("message", hear); iframe.remove(); return Promise.resolve(); }
  };
}
function initVideos(root = document) {
  const boxes = [...root.querySelectorAll(".video")];
  if (!boxes.length) return;
  const entries = []; // { box, player, sound, muted }
  const fileVideos = []; // self-hosted <video> elements (click-to-play files)
  let io = null;
  let active = true;
  let sdk = null;

  // mute/unmute an ambient autoplay loop and reflect it on its button
  const setAutoplayMuted = (entry, muted) => {
    if (!entry || entry.sound) return;
    entry.muted = muted;
    if (muted) entry.player.setMuted(true).catch(() => {});
    else entry.player.setMuted(false).then(() => entry.player.setVolume(1)).catch(() => {});
    entry.box.classList.toggle("sound-on", !muted);
    const b = entry.box.querySelector(".video-sound");
    if (b) { b.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off"); b.setAttribute("aria-pressed", String(!muted)); }
  };

  // exactly one source may have audio — pause sound videos, mute ambient loops, stop file clips
  const claimAudio = (except) => {
    entries.forEach((e) => {
      if (e.player === except) return;
      if (e.sound) e.player.pause().catch(() => {});
      else if (e.muted === false) setAutoplayMuted(e, true);
    });
    fileVideos.forEach((v) => { if (v !== except) v.pause(); });
  };

  const register = (box, iframe, sound) => {
    if (!window.Vimeo?.Player || entries.find((e) => e.box === box)) return;
    const player = iframe.src.includes("tiktok.com") ? tiktokPlayer(iframe) : new Vimeo.Player(iframe);
    const entry = { box, player, sound, muted: true };
    entries.push(entry);
    if (sound) player.on("play", () => claimAudio(player));
    // the still stays up until the picture is really moving
    const onTime = (d) => {
      if (!(d.seconds > 0)) return;
      player.off("timeupdate", onTime);
      box.classList.add("is-playing");
      if (sound) reveal(box);
    };
    player.on("timeupdate", onTime);
    player.ready().then(() => { entry.ready = true; }).catch(() => {});
    const soundBtn = box.querySelector(".video-sound");
    if (soundBtn) soundBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (entry.muted === false) setAutoplayMuted(entry, true);
      else { claimAudio(player); setAutoplayMuted(entry, false); }
    });
    io?.observe(box);
  };

  /* click-to-play films: the player loads behind the still as soon as the project opens, and the
     still only lifts once the film is moving, so there is never a blank box or a spinner to look at */
  const waits = new Map(); // box -> timer that swaps the button to "Loading" when the wait is long enough to notice
  const begin = (box) => {
    box.classList.add("is-starting");
    waits.set(box, setTimeout(() => box.classList.add("is-waiting"), 500));
  };
  const settle = (box) => {
    clearTimeout(waits.get(box));
    waits.delete(box);
    box.classList.remove("is-starting", "is-waiting");
  };
  const reveal = (box) => {
    settle(box);
    box.classList.add("is-loaded");
    box.querySelector("iframe, video")?.removeAttribute("inert");
  };
  const onPlayRequest = (box, open) => {
    const go = () => { if (!box.classList.contains("is-loaded") && !box.classList.contains("is-starting")) open(); };
    box.addEventListener("click", go);
    box.addEventListener("keydown", (e) => {
      if (e.target !== box || (e.key !== "Enter" && e.key !== " ")) return;
      if (box.classList.contains("is-loaded")) return;
      e.preventDefault(); go();
    });
  };

  // Vimeo films
  boxes.forEach((box) => {
    if (!box.dataset.video) return;
    const iframe = document.createElement("iframe");
    iframe.src = box.dataset.video;
    iframe.title = box.getAttribute("aria-label") || "Video";
    iframe.allow = "autoplay; fullscreen; picture-in-picture";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("inert", "");
    box.prepend(iframe);
    // plan B: hand over to Vimeo's own player, which starts itself or shows its own play button
    const handOver = () => {
      if (!active || !box.classList.contains("is-starting")) return;
      iframe.src = box.dataset.video + "&autoplay=1";
      reveal(box);
    };
    onPlayRequest(box, () => {
      const entry = entries.find((e) => e.box === box);
      claimAudio(entry?.player); // stop any audio already playing
      begin(box);
      if (!entry) { handOver(); return; }
      // the click is a user gesture, so start with sound straight away — no second "unmute" tap
      entry.player.setMuted(false).catch(() => {});
      entry.player.setVolume(1).catch(() => {});
      entry.player.play().catch(handOver);
      // still nothing after 5s: show the player itself (it is only reloaded if it never answered)
      setTimeout(() => { if (entry.ready && box.classList.contains("is-starting")) reveal(box); else handOver(); }, 5000);
    });
  });

  // films hosted on the site
  const fileVidIO = ("IntersectionObserver" in window) ? new IntersectionObserver((obs) => {
    obs.forEach((o) => { if (!o.isIntersecting) o.target.querySelector("video")?.pause(); }); // pause on scroll-away, like the embeds
  }, { threshold: 0.2 }) : null;
  boxes.forEach((box) => {
    const fileSrc = box.dataset.videoFile;
    if (!fileSrc) return;
    fileVidIO?.observe(box);
    const v = document.createElement("video");
    v.preload = navigator.connection?.saveData ? "none" : "auto"; // browsers only fetch the first few seconds ahead
    v.controls = true; v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("inert", "");
    v.src = fileSrc;
    box.prepend(v);
    fileVideos.push(v);
    v.addEventListener("play", () => { if (active) claimAudio(v); });
    v.addEventListener("playing", () => reveal(box));
    v.addEventListener("pause", () => settle(box)); // scrolled away before it began: the button comes back
    onPlayRequest(box, () => {
      claimAudio(v); // stop anything else already making sound
      begin(box);
      v.play().catch((err) => { if (active && err.name !== "AbortError") reveal(box); }); // refused: show the film's own controls
    });
  });

  // a film that only loads when its window is opened (the Windows 95 desktop); opening it is a click, so it starts with sound
  boxes.forEach((box) => {
    if (!box.dataset.loop) return;
    const mine = () => entries.find((e) => e.box === box);
    box.playLoop = () => {
      if (!mine()) {
        const iframe = document.createElement("iframe");
        iframe.src = box.dataset.loop;
        iframe.title = box.dataset.title || "Video";
        iframe.allow = "autoplay; fullscreen; picture-in-picture";
        box.querySelector(".w95-screen").replaceChildren(iframe);
        box.classList.add("is-loaded");
        register(box, iframe, false);
      }
      const entry = mine();
      entry?.player.ready().then(() => {
        if (!active || box.closest("[hidden]")) return;
        claimAudio(entry.player);
        entry.player.setCurrentTime(0).catch(() => {});
        entry.player.play().catch(() => {});
        setAutoplayMuted(entry, false);
      }).catch(() => {});
    };
    box.stopLoop = () => {
      const entry = mine();
      if (!entry) return;
      entry.player.pause().catch(() => {});
      setAutoplayMuted(entry, true);
    };
  });

  // load the Vimeo SDK to manage cross-pausing + pause/resume on scroll
  const startSdk = () => {
    if (!active || !window.Vimeo?.Player) return;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((obs) => {
        obs.forEach((o) => {
          const entry = entries.find((x) => x.box === o.target);
          if (!entry) return;
          if (o.isIntersecting) { if (!entry.sound) entry.player.play().catch(() => {}); } // resume muted loops
          else { entry.player.pause().catch(() => {}); if (!entry.sound) setAutoplayMuted(entry, true); else settle(entry.box); } // pause + re-mute on exit
        });
      }, { threshold: 0.2 });
    }
    // register every player: ambient autoplay loops + the click-to-play films waiting behind their stills
    boxes.forEach((box) => {
      const iframe = box.querySelector("iframe");
      if (iframe) register(box, iframe, !!box.dataset.video);
    });
  };
  if (window.Vimeo?.Player) startSdk();
  else {
    sdk = document.querySelector("script[data-vimeo-sdk]");
    if (!sdk) {
      sdk = document.createElement("script");
      sdk.src = "https://player.vimeo.com/api/player.js";
      sdk.dataset.vimeoSdk = "";
      document.head.appendChild(sdk);
    }
    sdk.addEventListener("load", startSdk, { once: true });
    // no Vimeo helper (blocked, offline): lift the stills so the loops can still be seen
    sdk.addEventListener("error", () => boxes.forEach((box) => box.classList.add("is-playing")), { once: true });
  }
  return () => {
    active = false;
    sdk?.removeEventListener("load", startSdk);
    io?.disconnect();
    fileVidIO?.disconnect();
    entries.forEach(({ player }) => player.destroy().catch(() => {}));
    waits.forEach((t) => clearTimeout(t));
    fileVideos.forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); // stop downloading once the project closes
  };
}

function fmtTime(v) {
  if (!Number.isFinite(v)) return "0:00";
  const m = Math.floor(v / 60), s = Math.floor(v % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function initAudio(root = document) {
  const tracks = Array.from(root.querySelectorAll("[data-track]"));
  tracks.forEach((track) => {
    const audio = track.querySelector("audio");
    const btn = track.querySelector(".track-play");
    const bar = track.querySelector("[data-track-bar]");
    const fill = track.querySelector("[data-track-bar] i");
    const time = track.querySelector(".track-time");
    const lyricsBtn = track.querySelector(".track-lyrics-toggle");
    if (!audio || !btn) return;

    btn.addEventListener("click", () => {
      if (audio.paused) {
        tracks.forEach((t) => { if (t !== track) t.querySelector("audio")?.pause(); });
        audio.play().catch(() => {});
      } else { audio.pause(); }
    });
    bar?.addEventListener("click", (ev) => {
      const r = bar.getBoundingClientRect();
      if (audio.duration) audio.currentTime = ((ev.clientX - r.left) / r.width) * audio.duration;
    });
    lyricsBtn?.addEventListener("click", () => {
      const open = track.classList.toggle("show-lyrics");
      lyricsBtn.textContent = open ? "Lyrics −" : "Lyrics +";
    });
    audio.addEventListener("play", () => { track.classList.add("is-playing"); btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Pause"); });
    audio.addEventListener("pause", () => { track.classList.remove("is-playing"); btn.textContent = "▶"; btn.setAttribute("aria-label", "Play"); });
    audio.addEventListener("ended", () => { if (fill) fill.style.width = "0%"; });
    audio.addEventListener("timeupdate", () => {
      if (audio.duration && fill) fill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      if (time) time.textContent = fmtTime(audio.currentTime);
    });
  });
}


/* =============================================================
   SKINS — each project opens in its own look and feel.
   bg / fg / accent: colours. layout: tile arrangement (see styles.css).
   wght / wdth / tcase: how the Bricolage headline is set. nameSize: headline size in container-width units.
   ============================================================= */
const skins = {
  "abc-know-your-local": { bg: "#fff9e9", backing: ["#060d09", "#fff9e9"], fg: "#6b4226", accent: "#c8102e", layout: "dial", wght: 800, wdth: 100, tcase: "none", nameSize: "11cqw" },
  "hard-rated":   { bg: "#ffce00", fg: "#111111", accent: "#111111", backing: "#ffce00", layout: "chase",     wght: 800, wdth: 100, tcase: "uppercase", nameSize: "9.4cqw", pull: "No.1", pullAt: 1, pullLabel: "selling RTD, three weeks after launch." },
  "wwf":          { bg: "#e4ded4", fg: "#231f20", accent: "#1f6072", backing: ["#e4ded4", "#ddbd86"], layout: "ocean",     wght: 800, wdth: 100, tcase: "uppercase", nameSize: "10.5cqw" },
  "x-long-white": { bg: "#ffffff", fg: "#8e3cc7", accent: "#5a1f86", layout: "win95",      wght: 800, wdth: 75,  tcase: "uppercase", nameSize: "9.4cqw", backing: "#3f7fd0" }, // its own Windows 95 desktop: win95.js + win95.css
  "realestate":   { bg: "#ffffff", fg: "#1469c9", accent: "#0a1c86", layout: "sixth",      wght: 700, wdth: 100, tcase: "none", nameSize: "9cqw" },
  "black-heart":  { bg: "#e9d8b4", fg: "#1c1412", accent: "#1c1412", backing: "#e9d8b4", layout: "stamps",    wght: 400, wdth: 100, tcase: "none",      nameSize: "12.5cqw" },
  "no-ugly":      { bg: "#ffffff", fg: "#17120f", accent: "#e2333f", layout: "dishes",     wght: 800, wdth: 75,  tcase: "none",      nameSize: "11.5cqw" },
  "post-it":      { bg: "#ffffff", fg: "#168079", accent: "#168079", layout: "notes",      wght: 700, wdth: 100, tcase: "none",      nameSize: "9.6cqw" },
  "bulla":        { bg: "#f4f2ee", fg: "#004a7f", accent: "#1597bf", backing: "#f4f2ee", layout: "profile",    wght: 700, wdth: 100, tcase: "none",      nameSize: "9.2cqw" }
};

/* original order, as written in the projects list above */
const order = projects;
const rnd = (a, b) => (Math.random() * (b - a) + a).toFixed(1);

/* ---------- pixel resolve (leslie.work-style) ---------- */
const PIXEL_STEPS = [5, 10, 20, 40, 80, 0]; // 0 = full resolution
function drawPixelated(ctx, img, cw, ch, blocks, opening) {
  const iw = img.naturalWidth, ih = img.naturalHeight;
  if (!iw || !ih) return;
  // lay the whole picture over the canvas exactly as the page shows it (cover or contain, same position).
  // Never cut a piece out of the file: with several sizes per picture the browser's idea of its size isn't the file's
  const cs = getComputedStyle(img), r = (cs.objectFit === "contain" ? Math.min : Math.max)(cw / iw, ch / ih);
  const [px, py] = cs.objectPosition.split(" ").map((v) => v.endsWith("%") ? parseFloat(v) / 100 : 0.5);
  let dw = iw * r, dh = ih * r, dx = (cw - dw) * px, dy = (ch - dh) * py;
  if (opening) { const [l, t, rt, b] = opening; dw = cw / (rt - l); dh = ch / (b - t); dx = -l * dw; dy = -t * dh; } // a framed picture: only what is inside the frame
  ctx.clearRect(0, 0, cw, ch);
  if (!blocks) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(img, dx, dy, dw, dh); return; }
  const bw = Math.max(2, Math.round(blocks)), bh = Math.max(2, Math.round(blocks * ch / cw)), kx = bw / cw, ky = bh / ch;
  const tmp = drawPixelated.tmp || (drawPixelated.tmp = document.createElement("canvas"));
  tmp.width = bw; tmp.height = bh;
  const t = tmp.getContext("2d");
  t.imageSmoothingEnabled = true; t.imageSmoothingQuality = "high";
  t.drawImage(img, dx * kx, dy * ky, dw * kx, dh * ky);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(tmp, 0, 0, bw, bh, 0, 0, cw, ch);
}
function resolveCanvas(canvas, img, delay, onDone, opening) {
  const ctx = canvas.getContext("2d");
  const token = (canvas._token = Symbol());
  let i = 0;
  const tick = () => {
    if (canvas._token !== token) return;
    drawPixelated(ctx, img, canvas.width, canvas.height, PIXEL_STEPS[i], opening);
    i += 1;
    if (i < PIXEL_STEPS.length) setTimeout(tick, delay);
    else if (onDone) onDone();
  };
  tick();
}
const imgCache = new Map();
function loadImg(src) {
  if (!imgCache.has(src)) {
    imgCache.set(src, new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }));
  }
  return imgCache.get(src);
}

/* every photo, mockup, artwork and film cover in a project resolves from pixels as it scrolls into view, the same way on every page.
   Left out on purpose: things with their own entrance or movement (the sea, the radio dial, stickers, lettering) */
const PIXELATED = ".media-unit img, .video-poster, .video-cover, .track-cover img, img.ky-bleed, img.ky-wide, .ky-plates img, .ky-drawn img, .ky-loose img, .hr-photo img, .ng img, img.oc-pic, .oc-big img, .re-ads img, .note--art img, .bh-sketch, .bl-face, .w95-laptop img, .w95-item img";
let startPixels = null; // set while a loading page covers the project: the first pictures wait for it to lift
function initPixelTiles(root) {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const targets = [...new Set(root.querySelectorAll(PIXELATED))];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      pixelIn(e.target);
    });
  }, { threshold: 0.12 });
  const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target: t }) => { // framed pictures get ready just before they scroll in
    if (!isIntersecting) return;
    near.unobserve(t);
    if (t.complete && t.naturalWidth) hang(t); else t.addEventListener("load", () => hang(t), { once: true });
  }), { root: stage, rootMargin: "50% 0px" });
  targets.forEach((t) => t.classList.add("is-unresolved")); // hidden until its turn, so it never shows sharp first
  const start = () => { startPixels = null; targets.forEach((t) => { if (!t.closest(".note")) io.observe(t); }); }; // Post-it's notes lie on top of each other, so each starts as its note is turned to (postit.js)
  targets.forEach((t) => { if (t.dataset.opening) near.observe(t); });
  if (loading.classList.contains("is-up") && !loading.classList.contains("is-clear")) startPixels = start;
  else start();
  return () => { io.disconnect(); near.disconnect(); if (startPixels === start) startPixels = null; };
}
function pixelIn(img) {
  const box = img.parentElement, reveal = () => img.classList.remove("is-unresolved", "is-hung");
  if (!box) return;
  const go = () => {
    if (!img.offsetWidth || !img.offsetHeight || !box.isConnected || +getComputedStyle(img).opacity < 0.1) return reveal(); // nothing to show, or its film is already playing
    if (img.dataset.opening) hang(img);
    const veil = img._veil || veilOver(img);
    resolveCanvas(veil, img, 90 + Math.random() * 70, () => {
      reveal();
      veil.classList.add("is-done");
      setTimeout(() => veil.remove(), 450);
    }, opened(img));
  };
  if (img.complete && img.naturalWidth) go();
  else { img.addEventListener("load", go, { once: true }); img.addEventListener("error", reveal, { once: true }); }
}
const opened = (img) => img.dataset.opening?.split(" ").map((v) => v / 100); // a gold frame's opening: only the picture inside it resolves
/* a canvas lying exactly on the picture (or on the opening of its frame) */
function veilOver(img) {
  const box = img.parentElement, cs = getComputedStyle(img), opening = opened(img), [l, t, r, b] = opening || [0, 0, 1, 1];
  const veil = document.createElement("canvas");
  veil.className = "pixel-veil";
  veil.width = Math.round(img.offsetWidth * (r - l)); veil.height = Math.round(img.offsetHeight * (b - t)); // the picture's own size, before any tilt or movement
  const place = () => { // sit exactly on the picture, at its angle, and stay on it if the page moves it
    const x = img.offsetLeft, y = img.offsetTop, w = img.offsetWidth, h = img.offsetHeight;
    Object.assign(veil.style, { position: "absolute", inset: "auto", margin: 0, left: `${x + w * l}px`, top: `${y + h * t}px`, width: `${w * (r - l)}px`, height: `${h * (b - t)}px`, transform: cs.transform, rotate: cs.rotate, scale: cs.scale, translate: cs.translate, transformOrigin: opening ? `${w * (0.5 - l)}px ${h * (0.5 - t)}px` : cs.transformOrigin });
    if (veil.isConnected) requestAnimationFrame(place);
  };
  Object.assign(veil.style, { zIndex: cs.zIndex, borderRadius: cs.borderRadius, filter: cs.filter, mixBlendMode: cs.mixBlendMode, maskImage: cs.maskImage, maskSize: cs.maskSize, maskPosition: cs.maskPosition, maskRepeat: cs.maskRepeat });
  if (box.matches(".video, .note--art, .oc-drift")) img.after(veil); else box.appendChild(veil); // under the play button, the live type and any picture that overlaps it
  place();
  return veil;
}
/* a framed picture scrolls in with its frame sharp and the picture inside it still in big pixels. The two always show together, so the frame is never empty */
function hang(img) {
  if (img._veil || !img.classList.contains("is-unresolved") || !img.offsetWidth) return;
  img._veil = veilOver(img);
  drawPixelated(img._veil.getContext("2d"), img, img._veil.width, img._veil.height, PIXEL_STEPS[0], opened(img));
  img.classList.add("is-hung");
}

/* ---------- render: the sentence ---------- */
const CONTACT = [
  { name: "Zac", mail: "zacnairn3@gmail.com", in: "https://www.linkedin.com/in/zacnairn/" },
  { name: "Casey", mail: "caseyclarke@outlook.com.au", in: "https://www.linkedin.com/in/casey-clarke/" }
];
/* a name as words (and a break after the first dot); the closing "&" lives inside the last piece so it can never wrap onto its own line */
function nameHtml(name, tail) {
  const words = name.split(" ").map((w) => w.split(/(?<=^[^.]+\.)(?=\w)/));
  return words.map((parts, wi) => {
    const html = parts.map((s, pi) => {
      const last = wi === words.length - 1 && pi === parts.length - 1;
      return `<span class="w">${esc(s)}${last ? tail : ""}</span>`;
    }).join("<wbr>");
    return parts.length > 1 ? `<span class="dotted">${html}</span>` : html;
  }).join(" ");
}
function renderSentence() {
  const ol = document.querySelector("[data-sentence]");
  if (!ol) return;
  const n = order.length;
  const scatter = () => `--dx:${rnd(-110, 110)}px;--dy:${rnd(-80, 80)}px;--r:${rnd(-9, 9)}deg`;
  const ampSpan = (cls) => `<span class="amp ${cls}" aria-hidden="true">&amp;</span>`;
  // size follows the position in the list: 1 at the top, down to 0.34 at the bottom
  const parts = order.map((p, i) => {
    const SAME_SIZE = true; // set false to step the names down the list again
          const scale = SAME_SIZE ? 1 : 1 - (i * 0.66) / Math.max(1, n - 1);
    const first = i === 0, last = i === n - 1;
    const name = p.short || p.client; // short name on the home sentence, full name on the project page
    return `<li data-first="${esc(name[0])}" data-last="${esc(name.slice(-1))}" style="--i:${i};--scale:${scale.toFixed(3)};--chars:${name.length};--tone:${tones[p.id]};${scatter()}">${first ? "" : ampSpan("amp--lead")}<a class="word" href="#${p.id}" data-id="${p.id}" aria-label="${esc(p.client)} — ${esc(p.title)}">${nameHtml(name, last ? "" : ampSpan("amp--trail"))}</a><wbr></li>`;
  });
  ol.innerHTML = parts.join("");
  // the contact block sits on its own, pinned bottom left, smaller than the names
  const contact = document.querySelector("[data-contact]");
  if (contact) contact.innerHTML = `<span class="contact-lead">Slide in. Professionally ↓</span>${CONTACT.map((c) => `<span class="mail"><a class="word" href="mailto:${c.mail}">${c.mail}</a></span>`).join("")}<span class="contact-links"><span class="contact-links-label">LinkedIn</span>${CONTACT.map((c) => `<a class="sent-in" href="${c.in}" target="_blank" rel="noopener">${c.name}&nbsp;↗</a>`).join("")}</span>`;
}

/* even ampersands: measure the real ink at each end of every name and set the gaps so the "&" sits the same distance
   from the letter before it and the letter after it, whatever those letters are (T, F, D, W ...) */
function fitAmps() {
  const ol = document.querySelector("[data-sentence]");
  if (!ol) return;
  const ctx = document.createElement("canvas").getContext("2d");
  const GAP = 0.075; // visible gap, in em
  const bearings = (el, ch) => {
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontWeight} 200px ${cs.fontFamily}`;
    const m = ctx.measureText(ch);
    return { l: -m.actualBoundingBoxLeft / 200, r: (m.width - m.actualBoundingBoxRight) / 200 };
  };
  const lis = [...ol.querySelectorAll("li:not(.sentence-break):not(.sentence-contact)")];
  lis.forEach((li, i) => {
    const word = li.querySelector(".word"), amp = li.querySelector(".amp--trail");
    if (!word || !amp) return;
    const ls = parseFloat(getComputedStyle(word).letterSpacing) / parseFloat(getComputedStyle(word).fontSize) || 0;
    const last = li.dataset.last;
    const left = GAP - bearings(word, last).r - ls - bearings(amp, "&").l;
    let right = 0;
    const nextWord = lis[i + 1]?.querySelector(".word");
    if (nextWord) right = GAP - bearings(amp, "&").r - ls - bearings(nextWord, lis[i + 1].dataset.first).l;
    amp.style.marginLeft = Math.max(-0.06, left).toFixed(3) + "em";
    amp.style.marginRight = Math.max(0, right).toFixed(3) + "em";
  });
}

/* make the sentence fill the page: find the biggest base size that still fits the space between the top bar and the bottom band */
/* keep a short last word on the same line as the word before it, so a headline never ends on a lone word */
function noWidow(t) {
  return esc(t).replace(/ (\S{1,6})$/, "&nbsp;$1");
}

function fitSentence(returning = false) {
  const ol = document.querySelector("[data-sentence]");
  const homeEl = document.querySelector("[data-home]");
  if (!ol || !homeEl || openId || (homeReturning && !returning) || document.body.classList.contains("stage-open")) return;
  // Measure the layout, not animated positions; preserve running animations.
  homeEl.classList.add("is-still", "is-measuring");
  try {
  fitAmps();
  const cs = getComputedStyle(homeEl);
  const zoomed = homeEl.getBoundingClientRect().height / homeEl.offsetHeight || 1; // text boxes are measured on screen, after any wide-screen scaling
  const target = (homeEl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) * zoomed;
  // the dogs and the Cannes plate stay put; the sentence grows until it would touch them
  const contact = document.querySelector("[data-contact]");
  if (contact) homeEl.style.setProperty("--contact-h", contact.offsetHeight + "px"); // Lola and the plate sit above it
  const obstacles = [...document.querySelectorAll(".home .hero-plate, .home .hero-dog, .home-contact")].map((e) => e.getBoundingClientRect());
  // layout is not monotonic (wraps change), so walk down from big to small and take the first size that fits
  const fits = () => {
    const box = ol.getBoundingClientRect();
    // measure the text itself (block elements report a full-width box)
    const parts = [...ol.querySelectorAll(".w, .mail .word, .sent-in, .word--plain")].map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); });
    if (box.height > target) return false;
    if (parts.some((r) => r.right > box.right + 1)) return false;
    return !obstacles.some((o) => parts.some((r) => r.right > o.left - 8 && r.left < o.right + 8 && r.bottom > o.top - 2 && r.top < o.bottom + 2));
  };
  let lo = 20;
  for (let s = 300; s >= 20; s -= 1) {
    ol.style.setProperty("--base", s + "px");
    fitLeading();
    if (fits()) { lo = s; break; }
  }
  ol.style.setProperty("--base", lo + "px");
  fitLeading();
  } finally {
    homeEl.classList.remove("is-measuring");
    void getComputedStyle(ol.querySelector(".w") || ol).transform; // settle first, so names scattered by an open project still glide back
    homeEl.classList.remove("is-still");
  }
}

/* leading: keep the visual gap between lines the same all the way down the list.
   The gap between two lines is (lineHeight - 0.66) x font size (0.66 = cap height), so line height = 0.66 + gap / size. */
function fitLeading() {
  const ol = document.querySelector("[data-sentence]");
  if (!ol) return;
  const gap = Math.max(7, Math.min(22, ol.clientWidth * 0.0115)); // roomy enough that the ampersands never touch the line below
  ol.querySelectorAll("li:not(.sentence-break):not(.sentence-contact)").forEach((li) => {
    const fs = parseFloat(getComputedStyle(li).fontSize);
    li.style.lineHeight = (0.66 + gap / fs).toFixed(3);
  });
}

/* the project's top bar: laid out like the home bar (wordmark left, pill right) */
function caseBar(count) {
  return `<div class="case-top">
          <a class="case-mark" href="#" data-close aria-label="Zac and Casey, back to the home page">Zac<span class="case-amp">&amp;</span>Casey</a>
          <span class="case-bar-end">${count ? `<span class="case-count">${count}</span>` : ""}<button class="case-pill" type="button" data-close aria-label="Back to the home page">Back<span>&amp;</span>Home</button></span>
        </div>`;
}

/* ---------- render: one open project, in its own skin ---------- */
function caseMarkup(p) {
  if (p.id === "post-it") return postitPage(p); // a pad of full-screen notes: postit.js + postit.css
  const s = skins[p.id] || skins["hard-rated"];
  const i = projects.indexOf(p);
  const pos = order.indexOf(p);
  const next = order[(pos + 1) % order.length];
  const vars = `--bg:${s.bg};--fg:${s.fg};--accent:${s.accent};--t-wght:${s.wght};--t-wdth:${s.wdth}%;--t-case:${s.tcase};${s.tfont ? `--t-font:'${s.tfont}',cursive;` : ""}${s.tls ? `--t-ls:${s.tls};` : ""}--name-size:${s.nameSize};--tone:${tones[p.id]}`;
  if (s.layout === "chase") return hardRatedMarkup(p, { vars, count: `(${pad2(i + 1)} / ${TOTAL})`, next }); // the helicopter chase: hardrated.js
  const own = { profile: bullaMarkup, stamps: blackHeartMarkup, ocean: wwfMarkup, dishes: noUglyMarkup, sixth: realestateMarkup, dial: abcMarkup }[s.layout]; // campaigns.js
  if (own) return own(p, { vars, count: `(${pad2(i + 1)} / ${TOTAL})`, next });
  if (s.layout === "win95") return win95Markup(p, { vars, count: `(${pad2(i + 1)} / ${TOTAL})`, next });
  return `
    <section class="case panel stage-panel" data-project="${p.id}" data-layout="${s.layout}" style="${vars}">
      <div class="case-head">
        ${caseBar(`(${pad2(i + 1)} / ${TOTAL})`)}
        <h2 class="case-name${s.tcase === "none" ? " case-name--mixed" : ""}" data-reveal>${p.titleLines ? p.titleLines.map(esc).join(" <br>") : noWidow(p.title)}</h2>
        <p class="case-sub" data-reveal data-delay="1">${esc(p.client)}</p>
        <div class="case-info">
          <p class="case-line" data-reveal>${esc(p.line)}</p>
          <dl class="case-specs" data-reveal data-delay="1">
            <div class="case-spec"><dt>Discipline</dt><dd>${esc(p.role)}</dd></div>
            <div class="case-spec"><dt>Result</dt><dd>${esc(p.result)}</dd></div>
          </dl>
        </div>
        ${p.awards?.length ? `<div class="case-awards" data-reveal data-delay="2">${p.awards.map((a) => `<span class="tag">${esc(a)}</span>`).join("")}</div>` : ""}
      </div>
      <div class="case-media">${renderMedia(p, s)}</div>
      <div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button>
        <a href="#${next.id}" data-go="${next.id}" aria-label="Next: ${esc(next.client)}">${esc(next.short || next.client)} →</a>
      </div>
    </section>`;
}

function awardsMarkup() {
  return `
    <section class="case panel stage-panel" data-project="awards" data-layout="awards" style="--bg:#f2b21b;--fg:#111;--accent:#111">
      <div class="case-head">
        ${caseBar("")}
        <h2>A reassuring amount of metal for two people who mostly argue.</h2>
      </div>
      ${awardMetals()}
      <div class="case-next"><button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button></div>
    </section>`;
}

/* =============================================================
   OPEN / CLOSE
   ============================================================= */
const home = document.querySelector("[data-home]");
const stage = document.querySelector("[data-stage]");
const stageBack = document.createElement("div");
stageBack.className = "stage-back";
stage?.before(stageBack);
const hudLabel = document.querySelector("[data-hud-label]");
let openId = null;
let openToken = 0;
let homeReturning = false;
let stageCleanup = [];
let homeTrigger = null;
const homeControls = [...document.querySelectorAll("main, .hud, .corner-pill")];
function setHomeInert(inert) { homeControls.forEach((el) => { el.inert = inert; }); }
function releaseStage() {
  stageCleanup.splice(0).forEach((dispose) => { if (typeof dispose === "function") dispose(); });
  stage.querySelectorAll("audio, video").forEach((m) => m.pause());
  stage.querySelectorAll("iframe").forEach((f) => f.remove());
}

// nothing is shown in a stand-in font: true once every font the page needs is here, or a promise of it (never more than 1.5s)
function fontsReady() {
  if (!document.fonts) return true;
  stage.offsetHeight; // laying the page out is what makes the browser ask for its fonts
  if (document.fonts.status === "loaded") return true;
  return Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
}
let straightIn = false; // arriving on a link to a project

/* between projects: the colour of the project's "&" on the home page, one small mark in black (loading.css).
   Post-it's is one lime note on the teal of its write-up, so the note fades and the write-up is already there */
const lockup = (src, w, h) => `<img src="${src}" width="${w}" height="${h}" alt="" />`;
const loadingArt = Object.fromEntries(Object.entries({
  // [width, the mark]. The widths differ so that every mark covers about the same area. "by Zac&Casey" is part of each stamp
  "abc-know-your-local": [141, lockup("assets/loading/know-your-local-17.webp", 840, 1496)],
  "x-long-white": [150, lockup("assets/loading/long-white-6.webp", 628, 1122)],
  "hard-rated": [246, lockup("assets/loading/hard-rated-5.webp", 878, 583)],
  "wwf": [270, lockup("assets/loading/wwf-10.webp", 972, 657)],
  "no-ugly": [222, lockup("assets/loading/no-ugly-lockup-4.webp", 814, 892)],
  "post-it": [212, lockup("assets/loading/post-it-note-5.webp", 763, 771)],
  "realestate": [232, lockup("assets/loading/rental-block-4.webp", 835, 815)],
  "black-heart": [246, lockup("assets/loading/black-heart-5.webp", 886, 770)],
  "bulla": [170, lockup("assets/loading/bulla-tag-9.webp", 707, 1251)]
}).map(([id, [size, mark]]) => [id, () => `<div class="loading-mark" data-mark="${id}" style="--w:${size}">${mark}</div>`]));
const loading = document.createElement("div");
loading.className = "loading";
loading.setAttribute("aria-hidden", "true");
document.body.append(loading);
const pauseFor = (ms) => new Promise((r) => setTimeout(r, ms));
const LOADING_HOLD = 1700; // how long the lockup is held, at the least
const pictureReady = (el) => (el.offsetHeight, Promise.race([Promise.all([document.fonts?.ready, ...[...el.querySelectorAll("img")].map((i) => i.decode().catch(() => {}))]), pauseFor(1500)]));
// the pictures on the first screen, so a page never opens half empty (never more than 4s: on a very slow connection the rest arrives in view)
const firstPictures = () => Promise.race([Promise.all([...stage.querySelectorAll("img")].filter((i) => { const b = i.getBoundingClientRect(); return b.width && b.top < innerHeight && b.bottom > 0; }).map((i) => i.decode().catch(() => {}))), pauseFor(4000)]);
function dropLoading() { loading.classList.add("is-clear"); loading.classList.remove("is-up", "is-instant"); }

const setHud = (text) => { if (hudLabel) hudLabel.textContent = text; };

function openProject(id) {
  const extra = { awards: "Shiny Nonsense" };
  const p = extra[id] ? { id, client: extra[id] } : projects.find((x) => x.id === id);
  if (!p || !stage || openId === id) return;
  const wasOpen = !!openId;
  if (!wasOpen && !homeTrigger) homeTrigger = document.activeElement;
  openId = id;
  homeReturning = false;
  const token = ++openToken;
  const current = () => token === openToken && openId === id;
  let above, below;
  const build = () => {
    releaseStage();
    setFlow(touchy.matches);
    stage.innerHTML = lighten(id === "awards" ? awardsMarkup() : caseMarkup(p));
    document.body.classList.toggle("is-awards", id === "awards");
    // a still sheet behind the page, matching its top edge above and its bottom edge below, so bouncing past either end never shows a bar of another colour
    const panel = stage.querySelector(".stage-panel");
    [above, below = above] = [].concat((id === "awards" ? ["#f2b21b", "#1d1d1d"] : skins[id]?.backing) || panel.style.getPropertyValue("--bg") || getComputedStyle(panel).backgroundColor);
    stageBack.style.setProperty("--above", above);
    stageBack.style.setProperty("--below", above); // one flat colour while it opens
    stageBack.dataset.ends = `${above}|${below}`;
    stageBack.dataset.page = id;
    stage.scrollTop = 0;
  };
  const withLoading = !!loadingArt[id] && !reduceMotion;
  if (!withLoading) { dropLoading(); build(); }
  home?.classList.add("is-opening");
  home?.querySelectorAll(".word").forEach((w) => w.classList.toggle("is-chosen", w.dataset.id === id));
  document.body.classList.remove("stage-closing");
  const show = () => {
    if (token !== openToken || openId !== id) return;
    stage.classList.remove("is-waiting");
    stage.inert = false;
    stage.classList.add("is-open");
    stageBack.classList.add("is-open");
    stage.setAttribute("aria-hidden", "false");
    document.body.classList.add("stage-open");
    // same for the page behind it, once the fade has finished (the home page needs it black until then)
    setTimeout(() => { if (token === openToken && openId === id) { stageCleanup.push(holdEdges(above, below)); document.documentElement.classList.remove("straight-in"); } }, 600);
    // no page scrolls sideways, so a sideways swipe never drags the page off its background
    const level = (e) => { if (!e.target.closest?.("[data-sideways]") && !e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault(); };
    stage.addEventListener("wheel", level, { passive: false });
    stageCleanup = [() => stage.removeEventListener("wheel", level), initVideos(stage), initReveal(stage), initPixelTiles(stage), initWin95(stage), initHardRated(stage), initCampaigns(stage)];
    initAudio(stage);
    setHud(p.client);
    stage.focus({ preventScroll: true });
    setHomeInert(true);
  };
  if (withLoading) {
    (async () => {
      if (!wasOpen && !straightIn) await pauseFor(180); // the sentence starts to break apart, then the colour comes over it
      if (!current()) return;
      loading.innerHTML = loadingArt[id]();
      loading.style.setProperty("--flood", id === "post-it" ? PAD.teal : tones[id]);
      loading.classList.remove("is-clear");
      loading.classList.toggle("is-instant", straightIn);
      loading.classList.add("is-setting"); // the mark waits for its own lettering, so it never changes font in view
      const art = pictureReady(loading).then(() => { if (current()) loading.classList.remove("is-setting"); });
      if (straightIn) loading.offsetHeight;
      loading.classList.add("is-up");
      await Promise.all([pauseFor(240), art]);
      if (!current()) return;
      build(); // swapped while it is fully covered
      show();
      await Promise.all([fontsReady(), firstPictures(), pauseFor(LOADING_HOLD)]);
      if (!current()) return;
      loading.classList.remove("is-instant");
      loading.classList.add("is-clear");
      startPixels?.();
      await pauseFor(260);
      if (current()) dropLoading();
    })();
    return;
  }
  const ready = fontsReady();
  if (ready !== true && wasOpen) stage.classList.add("is-waiting");
  const pause = reduceMotion || wasOpen || straightIn ? 0 : 460; // let the sentence break apart first
  if (ready === true && !pause) show();
  else Promise.all([ready, new Promise((r) => setTimeout(r, pause))]).then(show);
}

/* phones paint the strip behind the clock in one flat colour, so each project keeps a single colour there from open to close: changing it mid-scroll flashes */
const barColour = document.querySelector('meta[name="theme-color"]'), homeBar = barColour?.content;
function holdEdges(above, below) {
  document.body.style.backgroundColor = above;
  stageBack.style.setProperty("--below", below);
  if (barColour) barColour.content = above;
  return () => { if (barColour) barColour.content = homeBar; };
}
function closeProject() {
  if (!openId) return;
  openId = null;
  homeReturning = true;
  const token = ++openToken;
  const [above, below] = (stageBack.dataset.ends || "|").split("|"), end = stage.scrollTop > (stage.scrollHeight - stage.clientHeight) / 2 ? below : above;
  if (end) ["--above", "--below"].forEach((k) => stageBack.style.setProperty(k, end)); // fades out as one flat colour
  pinStage();
  stage.classList.remove("is-open", "is-waiting");
  stageBack.classList.remove("is-open");
  document.documentElement.classList.remove("straight-in");
  dropLoading();
  document.body.classList.add("stage-closing");
  setTimeout(() => { if (token === openToken) document.body.classList.remove("stage-closing"); }, reduceMotion ? 0 : 420);
  document.body.classList.remove("stage-open", "is-awards");
  document.body.style.removeProperty("background-color");
  setHomeInert(false);
  if (stage.contains(document.activeElement)) {
    const trigger = homeTrigger?.isConnected && homeTrigger !== document.body ? homeTrigger : document.querySelector(".corner-pill");
    trigger?.focus({ preventScroll: true });
  }
  homeTrigger = null;
  stage.inert = true;
  stage.setAttribute("aria-hidden", "true");
  releaseStage();
  fitSentence(true); // right size before the names show, in case the window or font changed while a project was open
  home?.classList.remove("is-opening");
  home?.querySelectorAll(".word.is-chosen").forEach((w) => w.classList.remove("is-chosen"));
  setHud("Selected work");
  setTimeout(() => { if (token === openToken && !openId) stage.innerHTML = ""; }, 560);
  // The fitter reads transformed text bounds. Keep the previous size until the
  // 700ms scatter transition has finished, even if Safari emits resize events.
  setTimeout(() => {
    requestAnimationFrame(() => {
      if (token !== openToken || openId) return;
      homeReturning = false;
      fitSentence();
    });
  }, reduceMotion ? 0 : 800);
}

/* phones and tablets: an open project is the page itself, not a box that scrolls on top of the page. A phone browser slides its bars with
   the page, and it drags a box up and down while it does, which shows a strip of whatever is behind. Post-it too: it still turns its own notes, but on the page.
   Everything that reads or moves the stage's scroll carries on as before; it is passed to the page here */
const touchy = matchMedia("(hover: none) and (pointer: coarse)"), rootEl = document.documentElement;
const flowing = () => rootEl.classList.contains("flows");
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (stage) {
  const own = (k) => Object.getOwnPropertyDescriptor(Element.prototype, k), pass = (k, get, set) => Object.defineProperty(stage, k, { configurable: true, get() { return flowing() ? get() : own(k).get.call(stage); }, set(v) { if (flowing()) set?.(v); else own(k).set?.call(stage, v); } });
  pass("scrollTop", () => window.scrollY, (v) => window.scrollTo({ top: v, behavior: "instant" }));
  pass("scrollHeight", () => rootEl.scrollHeight);
  pass("clientHeight", () => rootEl.clientHeight);
  stage.scrollTo = (...a) => flowing() ? window.scrollTo(...a) : Element.prototype.scrollTo.apply(stage, a);
  stage.getBoundingClientRect = () => flowing() ? new DOMRect(0, 0, rootEl.clientWidth, rootEl.clientHeight) : Element.prototype.getBoundingClientRect.call(stage);
  window.addEventListener("scroll", () => { if (flowing()) stage.dispatchEvent(new Event("scroll")); }, { passive: true });
}
function setFlow(on) { stage.classList.remove("is-pinned"); rootEl.classList.toggle("flows", on); if (!on) window.scrollTo({ top: 0, behavior: "instant" }); }
// closing: hold the project where it is while it fades, and put the page back to its top underneath
function pinStage() {
  if (!flowing()) return;
  stage.style.setProperty("--held", `${-window.scrollY}px`);
  setFlow(false);
  stage.classList.add("is-pinned");
}

/* the URL hash is the source of truth, so links and the back button just work */
function sync() {
  const id = location.hash.slice(1);
  if (id === "awards" || projects.some((p) => p.id === id)) openProject(id);
  else closeProject();
}
function go(hash) {
  history.pushState(null, "", hash || location.pathname + location.search);
  sync();
}

function initOpenClose() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("a.word[data-id], [data-go]");
    if (t) { e.preventDefault(); if (!openId) homeTrigger = t; go("#" + (t.dataset.id || t.dataset.go)); return; }
    if (e.target.closest("[data-close]")) { e.preventDefault(); go(""); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && openId) go(""); });
  window.addEventListener("popstate", sync);
}

function initToTop() {
  const toTop = (e) => {
    e.preventDefault();
    if (openId) { go(""); return; }
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };
  document.querySelectorAll("[data-to-top], .hud-mark").forEach((el) => el.addEventListener("click", toTop));
}

/* ---------- Lola & Neal: synthesized barks (Web Audio, no sound file) ---------- */
let dogAudioContext;
const dogBarkCooldowns = new Map();

function getDogAudioContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!dogAudioContext) dogAudioContext = new AC();
  if (dogAudioContext.state === "suspended") dogAudioContext.resume().catch(() => {});
  return dogAudioContext;
}
function makeNoiseBuffer(ctx, duration) {
  const frames = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}
function barkPulse(ctx, start, p, phrase = {}) {
  const oscA = ctx.createOscillator(), oscB = ctx.createOscillator();
  const oscGain = ctx.createGain(), filter = ctx.createBiquadFilter(), formant = ctx.createBiquadFilter();
  const noise = ctx.createBufferSource(), noiseGain = ctx.createGain(), output = ctx.createGain();
  const end = start + p.duration;
  const freq = p.frequency * (phrase.frequencyScale || 1);
  oscA.type = p.wave; oscB.type = "square";
  oscA.frequency.setValueAtTime(freq * p.scoop, start);
  oscA.frequency.exponentialRampToValueAtTime(freq, start + 0.012);
  oscA.frequency.setValueAtTime(freq * p.step, start + p.duration * 0.42);
  oscA.frequency.exponentialRampToValueAtTime(freq * p.drop, end);
  oscB.frequency.setValueAtTime(freq * 2.05, start);
  oscB.frequency.setValueAtTime(freq * 1.58, start + p.duration * 0.5);
  oscB.frequency.exponentialRampToValueAtTime(freq * 1.08, end);
  filter.type = "bandpass"; filter.frequency.setValueAtTime(p.noiseFrequency, start); filter.Q.setValueAtTime(p.noiseQ, start);
  formant.type = "bandpass"; formant.frequency.setValueAtTime(p.formant, start); formant.Q.setValueAtTime(p.formantQ, start);
  noise.buffer = makeNoiseBuffer(ctx, p.duration);
  oscGain.gain.setValueAtTime(0.0001, start);
  oscGain.gain.exponentialRampToValueAtTime(p.toneLevel, start + 0.006);
  oscGain.gain.exponentialRampToValueAtTime(p.toneLevel * 0.55, start + 0.026);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, end);
  noiseGain.gain.setValueAtTime(0.0001, start);
  noiseGain.gain.exponentialRampToValueAtTime(p.noiseLevel, start + 0.004);
  noiseGain.gain.exponentialRampToValueAtTime(p.noiseLevel * 0.48, start + 0.03);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, end);
  output.gain.setValueAtTime(p.volume * (phrase.volumeScale || 1), start);
  output.gain.exponentialRampToValueAtTime(0.0001, end + 0.025);
  oscA.connect(oscGain); oscB.connect(oscGain); oscGain.connect(output);
  noise.connect(filter); filter.connect(formant); formant.connect(noiseGain); noiseGain.connect(output);
  output.connect(ctx.destination);
  oscA.start(start); oscA.stop(end + 0.03); oscB.start(start); oscB.stop(end + 0.03); noise.start(start); noise.stop(end + 0.03);
}
function playDogBark(kind) {
  const now = performance.now();
  if (now - (dogBarkCooldowns.get(kind) || 0) < 850) return;
  dogBarkCooldowns.set(kind, now);
  const ctx = getDogAudioContext();
  if (!ctx) return;
  const profiles = {
    lola: { wave: "triangle", frequency: 1180, scoop: 0.72, step: 1.34, drop: 0.86, duration: 0.105, toneLevel: 0.22, noiseLevel: 0.08, noiseFrequency: 5100, noiseQ: 12, formant: 1850, formantQ: 9, volume: 0.22,
      phrases: [{ gap: 0, frequencyScale: 1, volumeScale: 1 }, { gap: 0.115, frequencyScale: 1.26, volumeScale: 0.92 }, { gap: 0.255, frequencyScale: 0.9, volumeScale: 0.78 }] },
    neal: { wave: "square", frequency: 850, scoop: 0.82, step: 1.5, drop: 0.72, duration: 0.13, toneLevel: 0.19, noiseLevel: 0.11, noiseFrequency: 4100, noiseQ: 9, formant: 1350, formantQ: 8, volume: 0.21,
      phrases: [{ gap: 0, frequencyScale: 1, volumeScale: 1 }, { gap: 0.145, frequencyScale: 0.78, volumeScale: 0.92 }, { gap: 0.31, frequencyScale: 1.18, volumeScale: 0.76 }] }
  };
  const profile = profiles[kind] || profiles.lola;
  const start = ctx.currentTime + 0.01;
  profile.phrases.forEach((phrase) => barkPulse(ctx, start + phrase.gap, profile, phrase));
}
function wireDogBarks() {
  const dogs = [[".hero-dog--lola", "lola"], [".hero-dog--neal", "neal"]]
    .map(([sel, kind]) => { const dog = document.querySelector(sel); return dog ? { dog, kind } : null; })
    .filter(Boolean);
  if (!dogs.length) return;
  // Browsers keep the AudioContext suspended until a real user gesture — hovering/moving doesn't count,
  // so the bark stays silent until the page is clicked. Unlock it on the first interaction anywhere.
  const unlockAudio = () => { const ctx = getDogAudioContext(); if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {}); };
  ["pointerdown", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, unlockAudio, { passive: true }));
  // when the index overlay is open it covers the hero — but the dogs still occupy
  // their layout spot underneath, so a pointermove would otherwise bark "through" it.
  const navOpen = () => document.body.classList.contains("stage-open");
  const setHover = (dog, kind, hovered) => {
    if (navOpen()) hovered = false;
    const was = dog.classList.contains("is-dog-hovered");
    dog.classList.toggle("is-dog-hovered", hovered);
    if (hovered && !was) playDogBark(kind);
  };
  const checkDogs = (e) => {
    dogs.forEach(({ dog, kind }) => {
      const r = dog.getBoundingClientRect();
      const pad = 18;
      const hovered = e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad;
      setHover(dog, kind, hovered);
    });
  };
  document.addEventListener("pointermove", checkDogs, { passive: true });
  document.addEventListener("pointerdown", checkDogs, { passive: true });
  dogs.forEach(({ dog, kind }) => {
    dog.addEventListener("focusin", () => setHover(dog, kind, true));
    dog.addEventListener("focusout", () => setHover(dog, kind, false));
    dog.addEventListener("click", () => { if (!navOpen()) playDogBark(kind); });
  });
}

/* ---------- boot ---------- */
renderSentence();
fitSentence();
let fitFrame = 0;
function scheduleFit() {
  if (fitFrame) return;
  fitFrame = requestAnimationFrame(() => { fitFrame = 0; fitSentence(); });
}
window.addEventListener("resize", scheduleFit);
if (document.fonts?.ready) document.fonts.ready.then(scheduleFit);
document.fonts?.addEventListener?.("loadingdone", scheduleFit);
if ("ResizeObserver" in window) {
  const homeResize = new ResizeObserver(scheduleFit);
  document.querySelectorAll(".home, .home-contact, .home .hero-plate, .home .hero-dog").forEach((el) => homeResize.observe(el));
} else {
  document.querySelectorAll(".home img").forEach((img) => img.addEventListener("load", scheduleFit, { once: true }));
}

/* hold the list back until Bricolage has loaded, so it doesn't paint big in a fallback face and then jump
   (first visits on phones). Never wait more than 2.5s. */
function brandFontReady() {
  if (!document.fonts) return Promise.resolve();
  const loaded = () => [...document.fonts].some((f) => f.family.replace(/["']/g, "") === "Bricolage Grotesque" && f.status === "loaded");
  return new Promise((resolve) => {
    const check = () => { if (loaded()) resolve(); };
    document.fonts.load('800 50px "Bricolage Grotesque"').then(check, check);
    document.fonts.addEventListener?.("loadingdone", check);
    setTimeout(resolve, 2500);
    check();
  });
}
if (!document.fonts || ![...document.fonts].some((f) => f.family.replace(/["']/g, "") === "Bricolage Grotesque" && f.status === "loaded")) {
  document.documentElement.classList.add("fonts-pending");
  brandFontReady().then(() => { fitSentence(); document.documentElement.classList.remove("fonts-pending"); });
} else document.documentElement.classList.remove("fonts-pending");

initReveal();
initOpenClose();
initToTop();
initFaviconCycle();
wireDogBarks();
straightIn = !!location.hash.slice(1);
sync(); // a link straight to #project opens it
document.documentElement.classList.toggle("straight-in", straightIn && !!openId);
straightIn = false;
// fetch the projects' own fonts quietly once the home page is up, so they are there before anyone opens one
const fetchFonts = () => brandFontReady().then(() => document.fonts?.forEach((f) => { if (/^U\+0{1,4}-/i.test(f.unicodeRange)) f.load().catch(() => {}); })).then(() => {
  const box = document.createElement("div"); // and the lockups for the loading screens
  if (!reduceMotion) box.innerHTML = Object.values(loadingArt).map((art) => art()).join("");
});
if (document.readyState === "complete") fetchFonts(); else window.addEventListener("load", fetchFonts, { once: true });

// entrance on load
requestAnimationFrame(() => home?.classList.add("is-in"));
