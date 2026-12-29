/* =============================================================
   Hard Rated: the page as flat bands of campaign yellow and black, with the photos edge to edge.
   The headline and the two results are cut like the case study film: worn lettering, every line on its own angle, flickering like film.
   hardRatedMarkup() builds the page, initHardRated() sets it moving. With reduced motion everything is still.
   ============================================================= */
const HR = "assets/hardrated/";
// the bar and the foot, drawn from PODIUM Sharp, the campaign's own font: [width at a height of 100, letters, the "&"]
const HR_WORDS = {"Zac&Casey": [582.1, "M0 100H51.3V81.2H30.2L51.2 15.8V0H1.4V18.8H21L0 84.2ZM95.1 100H121.6L104.3 0H73.5L56.3 100H81.9L83.6 82.8H93.6ZM85.5 62.8 88.9 27.5 91.9 62.8ZM155.8 101.4C179.9 101.4 184.8 93.7 184.8 79.4V62.8H158.4V79.6C158.4 81 157.6 81.3 155.8 81.3C154 81.3 153.2 81 153.2 79.6L153.2 20.4C153.2 19 154 18.7 155.8 18.7C157.6 18.7 158.4 19 158.4 20.4V37.2H184.8V20.6C184.8 6.3 179.9 -1.4 155.8 -1.4C131.7 -1.4 126.7 6.3 126.7 20.6V79.4C126.7 93.7 131.7 101.4 155.8 101.4ZM295 101.4C319.1 101.4 324 93.7 324 79.4V62.8H297.6V79.6C297.6 81 296.8 81.3 295 81.3C293.2 81.3 292.4 81 292.4 79.6L292.4 20.4C292.4 19 293.2 18.7 295 18.7C296.8 18.7 297.6 19 297.6 20.4V37.2H324V20.6C324 6.3 319.1 -1.4 295 -1.4C270.9 -1.4 266 6.3 266 20.6V79.4C266 93.7 270.9 101.4 295 101.4ZM367.8 100H394.4L377.1 0H346.3L329.1 100H354.7L356.4 82.8H366.4ZM358.3 62.8 361.7 27.5 364.7 62.8ZM457.1 33.4V19.6C457.1 6.5 452 -1.4 428.4 -1.4C404.7 -1.4 399.6 6.2 399.6 19.4V34.5C399.6 58 430.8 57.4 430.8 67.8V81C430.8 82.2 430 82.5 428.4 82.5C426.7 82.5 425.9 82.2 425.9 81V66.6H399.5V80.4C399.5 93.5 404.2 101.4 428.4 101.4C452.5 101.4 457.2 93.8 457.2 80.6V65.5C457.2 42 425.9 42.6 425.9 32.2V19C425.9 17.8 426.7 17.5 428.4 17.5C430 17.5 430.8 17.8 430.8 19V33.4ZM465.6 100H513.1V80H492V58.5H509.3V39H492V20H511.8V0H465.6ZM582.4 0H556.6L550.5 40.7L545 0H518.2L537.2 74.2V100H563.6V74.2Z", "M221.5 101.5C228.9 101.5 235.2 100.6 239.1 98.7C242 99.7 245.8 100 250.1 100H257.6V81.7H252.1C251.2 81.7 250.6 81.4 250.6 80.3V57.9H257.6V39.6H223.1C220.3 39.6 219.4 39.3 219.4 36.9V19C219.4 17.8 220.3 17.5 221.9 17.5C223.5 17.5 224.3 17.8 224.3 19L224.3 27.5H250.6V19.6C250.6 6.5 245.5 -1.4 221.9 -1.4C198.2 -1.4 193.1 6.2 193.1 19.4V34.1C193.1 40.5 194.2 45.4 198 48.8C194.2 52.2 193.1 57.2 193.1 63.6V80.7C193.1 93.9 197.8 101.5 221.5 101.5ZM221.9 82.6C220.3 82.6 219.4 82.3 219.4 81.1V60.6C219.4 58.2 220.3 57.9 223.1 57.9H224.3V80.9C224.3 82.3 223.4 82.6 221.9 82.6Z"], "Back&Home": [609.0, "M1.5 100H30.7C54.5 100 59.4 92.8 59.4 78.4V66.5C59.4 58 57.8 52.1 51.6 48.7C57.4 45.3 58.7 39.4 58.7 31V21.6C58.7 7.2 54.5 0 30.7 0H1.5ZM27.9 39.2V19.8H30.6C32 19.8 32.9 20.1 32.9 21.4V37.5C32.9 38.8 32 39.2 30.6 39.2ZM27.9 80.2V58.4H30.7C32.1 58.4 33 58.7 33 60V78.6C33 79.9 32.1 80.2 30.7 80.2ZM103.1 100H129.7L112.4 0H81.6L64.4 100H90L91.7 82.8H101.7ZM93.6 62.8 97 27.5 100 62.8ZM163.9 101.4C187.9 101.4 192.9 93.7 192.9 79.4V62.8H166.5V79.6C166.5 81 165.7 81.3 163.9 81.3C162.1 81.3 161.2 81 161.2 79.6L161.2 20.4C161.2 19 162.1 18.7 163.9 18.7C165.7 18.7 166.5 19 166.5 20.4V37.2H192.9V20.6C192.9 6.3 187.9 -1.4 163.9 -1.4C139.8 -1.4 134.8 6.3 134.8 20.6V79.4C134.8 93.7 139.8 101.4 163.9 101.4ZM264.3 0H236.6L227.7 38.4V0H201.3V100H227.7V55.2L236.6 100H264.3L251.9 46.2ZM375.4 0V37H370.4V0H344V100H370.4V56.9H375.4V100H401.8V0ZM439.2 -1.4C415.1 -1.4 410.2 6.3 410.2 20.6V79.4C410.2 93.7 415.1 101.4 439.2 101.4C463.3 101.4 468.2 93.7 468.2 79.4V20.6C468.2 6.3 463.3 -1.4 439.2 -1.4ZM441.8 20.4V79.6C441.8 81 441 81.3 439.2 81.3C437.4 81.3 436.6 81 436.6 79.6V20.4C436.6 19 437.4 18.7 439.2 18.7C441 18.7 441.8 19 441.8 20.4ZM476.7 100H502.5L501.4 40.9L509 98.3H520.5L528.2 40.9L527 100H552.9V0H521.3L514.8 58.7L508.2 0H476.7ZM561.4 100H608.9V80H587.8V58.5H605V39H587.8V20H607.6V0H561.4Z", "M299.4 101.5C306.8 101.5 313.2 100.6 317 98.7C320 99.7 323.7 100 328 100H335.6V81.7H330C329.2 81.7 328.5 81.4 328.5 80.3V57.9H335.6V39.6H301C298.2 39.6 297.4 39.3 297.4 36.9V19C297.4 17.8 298.2 17.5 299.8 17.5C301.4 17.5 302.2 17.8 302.2 19L302.2 27.5H328.5V19.6C328.5 6.5 323.5 -1.4 299.8 -1.4C276.1 -1.4 271.1 6.2 271.1 19.4V34.1C271.1 40.5 272.1 45.4 276 48.8C272.1 52.2 271.1 57.2 271.1 63.6V80.7C271.1 93.9 275.7 101.5 299.4 101.5ZM299.8 82.6C298.2 82.6 297.4 82.3 297.4 81.1V60.6C297.4 58.2 298.2 57.9 301 57.9H302.2V80.9C302.2 82.3 301.3 82.6 299.8 82.6Z"], "(03 / 09)": [461.2, "M20.1 125.6H41C33 105.1 27.3 80.8 27.3 53.2C27.3 25.6 33 1.3 41 -19.2H20.1C7.4 1 1.5 25.6 1.5 53.2C1.5 80.8 7.4 105.4 20.1 125.6ZM77 -1.4C52.9 -1.4 47.9 6.3 47.9 20.6V79.4C47.9 93.7 52.9 101.4 77 101.4C101 101.4 106 93.7 106 79.4V20.6C106 6.3 101 -1.4 77 -1.4ZM79.6 20.4V79.6C79.6 81 78.8 81.3 77 81.3C75.1 81.3 74.3 81 74.3 79.6V20.4C74.3 19 75.1 18.7 77 18.7C78.8 18.7 79.6 19 79.6 20.4ZM171.8 34.1V19.4C171.8 6.2 166.7 -1.4 143 -1.4C119.4 -1.4 114.3 6.4 114.3 19.5V27.4H140.6V18.9C140.6 17.7 141.4 17.4 143 17.4C144.6 17.4 145.5 17.7 145.5 18.9V36.8C145.5 39.2 144.6 39.5 137.7 39.5V57.8C144.6 57.8 145.5 58.1 145.5 60.5V81C145.5 82.2 144.6 82.5 143 82.5C141.4 82.5 140.6 82.2 140.6 81V72.5H114.3V80.4C114.3 93.5 119.4 101.4 143 101.4C166.7 101.4 171.8 93.9 171.8 80.7V63.6C171.8 57.1 170.6 52.1 165.9 48.7C170.6 45.4 171.8 40.5 171.8 34.1ZM228 0 206 100H232.4L254.4 0ZM317.8 -1.4C293.7 -1.4 288.7 6.3 288.7 20.6V79.4C288.7 93.7 293.7 101.4 317.8 101.4C341.9 101.4 346.8 93.7 346.8 79.4V20.6C346.8 6.3 341.9 -1.4 317.8 -1.4ZM320.4 20.4V79.6C320.4 81 319.6 81.3 317.8 81.3C316 81.3 315.2 81 315.2 79.6V20.4C315.2 19 316 18.7 317.8 18.7C319.6 18.7 320.4 19 320.4 20.4ZM384.2 -1.4C360.1 -1.4 355.1 6.3 355.1 20.6V44.8C355.1 53.2 357.3 61.4 374.6 61.4C379.4 61.4 383.6 60.4 386.8 58.3V79.6C386.8 81 386 81.3 384.2 81.3C382.4 81.3 381.6 81 381.6 79.6V72.3H355.1V79.4C355.1 93.7 360.1 101.4 384.2 101.4C408.3 101.4 413.2 93.7 413.2 79.4V20.6C413.2 6.3 408.3 -1.4 384.2 -1.4ZM384.2 43.3C382.4 43.3 381.6 42.9 381.6 41.7V20.3C381.6 19 382.4 18.7 384.2 18.7C386 18.7 386.8 19 386.8 20.3V41.7C386.8 42.9 386 43.3 384.2 43.3ZM441.1 125.6C453.7 105.4 459.7 80.8 459.7 53.2C459.7 25.6 453.7 1 441.1 -19.2H420.2C428.2 1.3 433.9 25.6 433.9 53.2C433.9 80.8 428.2 105.1 420.2 125.6Z", ""], "WWF →": [340.0, "M15 100H39.7L43.5 58.4L47.2 100H71.9L86.9 0H60.4L55.4 50.8L51.9 1.7H35L31.5 50.8L26.5 0H0ZM104.9 100H129.6L133.4 58.4L137.1 100H161.8L176.8 0H150.3L145.3 50.8L141.8 1.7H124.9L121.4 50.8L116.4 0H89.9ZM227.9 20V0H181.8V100H208.2V62.9H226.5V42.9H208.2V20ZM254 41H306L287 22H312L340 50L312 78H287L306 59H254Z", ""], "Next: WWF →": [635.9, "M1.5 100H27.4L25.6 56L37.2 100H61.7V0H35.8L36.4 46.4L26 0H1.5ZM68.7 100H116.2V80H95.1V58.5H112.3V39H95.1V20H114.9V0H68.7ZM119.8 100H148.1L152.3 68.1L156.5 100H184.8L172.1 48.7L184.8 0H156.5L152.3 29.4L148.1 0H119.8L132.6 48.8ZM239.2 0H188.4V20H200.6V100H227V20H239.2ZM239.3 47.2H264.7V25.6H239.3ZM239.3 100H264.7V78.4H239.3ZM310.9 100H335.6L339.4 58.4L343.1 100H367.8L382.8 0H356.3L351.3 50.8L347.8 1.7H330.9L327.4 50.8L322.4 0H295.9ZM400.8 100H425.5L429.3 58.4L433 100H457.7L472.7 0H446.2L441.2 50.8L437.7 1.7H420.8L417.3 50.8L412.3 0H385.8ZM523.8 20V0H477.7V100H504.1V62.9H522.4V42.9H504.1V20ZM549.9 41H601.9L582.9 22H607.9L635.9 50L607.9 78H582.9L601.9 59H549.9Z", ""]};
const hrWord = (text) => {
  const w = HR_WORDS[text];
  return w ? `<svg class="hr-word" viewBox="-1 -3 ${w[0] + 2} 106" style="--ar:${((w[0] + 2) / 106).toFixed(4)}" aria-hidden="true"><path d="${w[1]}" />${w[2] ? `<path class="hr-amp" d="${w[2]}" />` : ""}</svg>` : esc(text);
};
const hrBar = (count) => caseBar(count).replace(/Zac<span.*?<\/span>Casey/, hrWord("Zac&Casey")).replace(/Back<span.*?<\/span>Home/, hrWord("Back&Home")).replace(`>${count}<`, `>${hrWord(count)}<span class="sr-only">${count}</span><`);

function hardRatedMarkup(p, { vars, count, next }) {
  const get = (part) => p.media.find((m) => m.src.includes(part));
  const photo = (part, w, h) => `<figure class="hr-photo"><img src="${get(part).src}" alt="${esc(get(part).title)}" width="${w}" height="${h}" loading="lazy" decoding="async" /></figure>`;
  const film = (part) => `<div class="hr-film">${(get(part).type === "video" ? mediaVideoFile : mediaEmbed)(get(part))}</div>`;
  // each piece is a strip of three prints of the same words, flicked through in hardrated.css
  // [file, width, height, then left / top / width in per cent of the layout: wide screens, phones]
  const print = ([img, w, h, wide, phone]) => `<i style="--r:${w}/${h};--x:${wide[0]}%;--y:${wide[1]}%;--w:${wide[2]}%;--mx:${phone[0]}%;--my:${phone[1]}%;--mw:${phone[2]}%;background-image:url(${HR}${img}.webp)"></i>`;
  const cutType = (tag, text, wide, phone, ...prints) => `<${tag} class="hr-stat" style="--wide:${wide};--phone:${phone}"><span class="sr-only">${text}</span>${prints.map(print).join("")}</${tag}>`;
  const result = (...type) => `<div class="hr-result">${cutType("p", ...type)}</div>`;

  return `
    <section class="case panel stage-panel hr" data-project="${p.id}" data-layout="chase" style="${vars}">
      ${hrBar(count)}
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
      ${film("hard-rated-film.mp4")}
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
      ${photo("arrivals", 3840, 2292)}

      <div class="case-next">
        <button type="button" data-close aria-label="Back to the home page">${hrWord("Back&Home")}</button>
        <a href="#${next.id}" data-go="${next.id}" aria-label="Next: ${esc(next.client)}">${hrWord(`${next.short || next.client} →`)}</a>
      </div>
    </section>`;
}

function initHardRated(root) {
  const cuts = root.querySelectorAll(".hr-title, .hr-film, .hr-result");
  if (!cuts.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // the headline and results hold still. Only the print wear and the dust flicker, and only while they are on screen
  const cut = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle("is-on", e.isIntersecting)), { root });
  cuts.forEach((el) => cut.observe(el));
  return () => cut.disconnect();
}
