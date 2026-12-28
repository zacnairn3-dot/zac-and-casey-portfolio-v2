/* =============================================================
   Hard Rated: the page as flat bands of campaign yellow and black, with the photos edge to edge.
   The headline and the two results are cut like the case study film: worn lettering, every line on its own angle, flickering like film.
   hardRatedMarkup() builds the page, initHardRated() sets it moving. With reduced motion everything is still.
   ============================================================= */
const HR = "assets/hardrated/";

function hardRatedMarkup(p, { vars, count, next }) {
  const get = (part) => p.media.find((m) => m.src.includes(part));
  const photo = (part, w, h) => `<figure class="hr-photo"><img src="${get(part).src}" alt="${esc(get(part).title)}" width="${w}" height="${h}" loading="lazy" decoding="async" /></figure>`;
  const film = (part) => `<div class="hr-film">${mediaEmbed(get(part))}</div>`;
  // each piece is a strip of three prints of the same words, flicked through in hardrated.css
  // [file, width, height, then left / top / width in per cent of the layout: wide screens, phones]
  const print = ([img, w, h, wide, phone]) => `<i style="--r:${w}/${h};--x:${wide[0]}%;--y:${wide[1]}%;--w:${wide[2]}%;--mx:${phone[0]}%;--my:${phone[1]}%;--mw:${phone[2]}%;background-image:url(${HR}${img}.webp)"></i>`;
  const cutType = (tag, text, wide, phone, ...prints) => `<${tag} class="hr-stat" style="--wide:${wide};--phone:${phone}"><span class="sr-only">${text}</span>${prints.map(print).join("")}</${tag}>`;
  const result = (...type) => `<div class="hr-result">${cutType("p", ...type)}</div>`;

  return `
    <section class="case panel stage-panel hr" data-project="${p.id}" data-layout="chase" style="${vars}">
      ${caseBar(count)}
      <header class="hr-head">
        <h2 class="hr-title">
          ${cutType("span", esc(p.title), "4773/563", "1200/666",
            ["head-the", 913, 697, [-0.65, -11.81, 19.13], [-2.02, -8.91, 59.43]],
            ["head-logo", 721, 614, [17.93, -4.44, 15.11], [55.80, -3.33, 45.99]],
            ["head-home", 3253, 713, [32.50, -13.68, 68.15], [-0.88, 63.92, 101.85]])}
        </h2>
        <div class="case-info">
          <p class="case-line">${noWidow(p.line)}</p>
          <dl class="case-specs">
            <div class="case-spec"><dt>Discipline</dt><dd>${esc(p.role)}</dd></div>
            <div class="case-spec"><dt>Result</dt><dd>${esc(p.result)}</dd></div>
          </dl>
        </div>
        <div class="case-awards">${p.awards.map((a) => `<span class="tag">${esc(a)}</span>`).join("")}</div>
      </header>

      ${photo("helicopter-hero", 1920, 1250)}
      ${film("1195855067")}
      ${result("No.1 selling RTD, three weeks after launch.", "3600/1035", "1200/1340",
        ["cut-no1", 1746, 1110, [-0.7, 0, 44.6], [-1.6, 0, 103]],
        ["cut-selling", 1478, 377, [49.6, 1.5, 38.6], [-1, 57, 76]],
        ["cut-three", 1626, 416, [55, 33.8, 45], [10.5, 70.6, 90]],
        ["cut-after", 1725, 339, [48.8, 71, 44.6], [-1.4, 87.6, 88]])}
      ${photo("newspaper", 2496, 1664)}
      ${film("1195854179")}
      ${photo("support-6", 2400, 1697)}
      ${result("1 Kiwi brought home to his mates.", "3600/930", "1200/1010",
        ["cut-kiwi", 2438, 1110, [-0.7, 0, 56.6], [-1.2, 0, 102.4]],
        ["cut-brought", 1836, 416, [58.2, 13, 42.2], [4, 50, 96.6]],
        ["cut-mates", 1627, 377, [60.8, 54, 35.6], [-1, 75.5, 84]])}
      ${photo("arrivals", 3840, 2160)}

      <div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">Back<span class="next-amp">&amp;</span>Home</button>
        <a href="#${next.id}" data-go="${next.id}">Next: ${esc(next.client)} →</a>
      </div>
    </section>`;
}

function initHardRated(root) {
  const cuts = root.querySelectorAll(".hr-title, .hr-result");
  if (!cuts.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // the headline and results cut in as they arrive, and only flicker while they are on screen
  const cut = new IntersectionObserver((list) => list.forEach((e) => {
    e.target.classList.toggle("is-on", e.isIntersecting);
    if (e.intersectionRatio >= 0.35) e.target.classList.add("is-in");
  }), { root, threshold: [0, 0.35] });
  cuts.forEach((el) => { el.classList.add("is-cut"); cut.observe(el); });
  return () => cut.disconnect();
}
