/* Every big picture comes in a few sizes, and each screen fetches the one that suits it: small on a phone, full on a big sharp screen.
   name: [share of the screen's width on a phone, on a laptop, [[width, file], ...]] */
const PICTURES = {
  "abc-kyl-board-badges.jpg": [0.91, 0.915, [[940,"lite/abc-kyl-board-badges-940.webp"],[1460,"lite/abc-kyl-board-badges-1460.webp"],[1920,"lite/abc-kyl-board-badges-1920.webp"]]],
  "abc-kyl-plate-684am-v2.jpg": [0.91, 0.915, [[940,"lite/abc-kyl-plate-684am-v2-940.webp"],[1460,"lite/abc-kyl-plate-684am-v2-1460.webp"],[2400,"lite/abc-kyl-plate-684am-v2-2400.webp"]]],
  "abc-kyl-board-lockup.jpg": [0.91, 0.915, [[940,"lite/abc-kyl-board-lockup-940.webp"],[1460,"lite/abc-kyl-board-lockup-1460.webp"],[1920,"lite/abc-kyl-board-lockup-1920.webp"]]],
  "abc-kyl-plate-1067fm-v2.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-1067fm-v2-480.webp"],[940,"lite/abc-kyl-plate-1067fm-v2-940.webp"],[1160,"lite/abc-kyl-plate-1067fm-v2-1160.webp"]]],
  "abc-kyl-plate-973fm-v2.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-973fm-v2-480.webp"],[940,"lite/abc-kyl-plate-973fm-v2-940.webp"],[1160,"lite/abc-kyl-plate-973fm-v2-1160.webp"]]],
  "abc-kyl-plate-828am-v2.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-828am-v2-480.webp"],[940,"lite/abc-kyl-plate-828am-v2-940.webp"],[1160,"lite/abc-kyl-plate-828am-v2-1160.webp"]]],
  "silverton-badge.png": [0.91, 0.45, [[720,"lite/silverton-badge-720.webp"],[1000,"lite/silverton-badge-1000.webp"]]],
  "xlong-final-poster.jpg": [0.89, 0.91, [[920,"lite/xlong-final-poster-920.webp"],[1460,"lite/xlong-final-poster-1460.webp"],[1920,"lite/xlong-final-poster-1920.webp"]]],
  "xlong-seq-01.jpg": [0.82, 0.65, [[1040,"lite/xlong-seq-01-1040.webp"],[1960,"lite/xlong-seq-01-1960.webp"],[2500,"lite/xlong-seq-01-2500.webp"]]],
  "xlong-seq-02.jpg": [0.74, 0.47, [[760,"lite/xlong-seq-02-760.webp"],[1420,"lite/xlong-seq-02-1420.webp"],[1800,"lite/xlong-seq-02-1800.webp"]]],
  "xlong-seq-03.jpg": [0.78, 0.52, [[840,"lite/xlong-seq-03-840.webp"],[1580,"lite/xlong-seq-03-1580.webp"],[2000,"lite/xlong-seq-03-2000.webp"]]],
  "xlong-playing-cards-box.jpg": [0.89, 0.75, [[920,"lite/xlong-playing-cards-box-920.webp"],[1200,"lite/xlong-playing-cards-box-1200.webp"],[2400,"lite/xlong-playing-cards-box-2400.webp"]]],
  "hard-rated-helicopter-hero.jpg": [1, 1, [[1040,"lite/hard-rated-helicopter-hero-1040.webp"],[1800,"lite/hard-rated-helicopter-hero-1800.webp"]]],
  "hard-rated-film-poster.jpg": [1, 1, [[1040,"lite/hard-rated-film-poster-1040.webp"],[1920,"lite/hard-rated-film-poster-1920.webp"]]],
  "hard-rated-newspaper-photo-v25.jpg": [1, 1, [[1040,"lite/hard-rated-newspaper-photo-v25-1040.webp"],[1600,"lite/hard-rated-newspaper-photo-v25-1600.webp"],[2880,"lite/hard-rated-newspaper-photo-v25-2880.webp"]]],
  "hard-rated-homecoming-support-6.jpg": [1, 1, [[1040,"lite/hard-rated-homecoming-support-6-1040.webp"],[1600,"lite/hard-rated-homecoming-support-6-1600.webp"],[2400,"lite/hard-rated-homecoming-support-6-2400.webp"]]],
  "hard-rated-arrivals-v19.jpg": [1, 1, [[1040,"lite/hard-rated-arrivals-v19-1040.webp"],[1600,"lite/hard-rated-arrivals-v19-1600.webp"],[3020,"lite/hard-rated-arrivals-v19-3020.webp"]]],
  "vimeo-1195854179.jpg": [1, 1, [[1040,"lite/vimeo-1195854179-1040.webp"],[1280,"lite/vimeo-1195854179-1280.webp"]]],
  "vimeo-1110653590.jpg": [1, 1, [[1040,"lite/vimeo-1110653590-1040.webp"],[1280,"lite/vimeo-1110653590-1280.webp"]]],
  "vimeo-1110651390.jpg": [1, 1, [[1040,"lite/vimeo-1110651390-1040.webp"],[1280,"lite/vimeo-1110651390-1280.webp"]]],
  "vimeo-1258237216.jpg": [1, 1, [[1040,"lite/vimeo-1258237216-1040.webp"],[1600,"lite/vimeo-1258237216-1600.webp"],[2560,"lite/vimeo-1258237216-2560.webp"]]],
  "wwf/big-beehive-g.webp": [1, 1, [[1040,"lite/wwf-big-beehive-g-1040.webp"],[1600,"lite/wwf-big-beehive-g-1600.webp"],[2500,"wwf/big-beehive-g.webp"]]],
  "wwf/big-our-j.webp": [1, 1, [[1040,"lite/wwf-big-our-j-1040.webp"],[1600,"lite/wwf-big-our-j-1600.webp"],[2500,"wwf/big-our-j.webp"]]],
  "nougly/close-swirl.webp": [1, 1, [[1040,"lite/nougly-close-swirl-1040.webp"],[1600,"lite/nougly-close-swirl-1600.webp"],[3020,"lite/nougly-close-swirl-3020.webp"]]],
  "nougly/close-edge-2.webp": [1, 1, [[1040,"lite/nougly-close-edge-2-1040.webp"],[1600,"lite/nougly-close-edge-2-1600.webp"],[3020,"lite/nougly-close-edge-2-3020.webp"]]],
  "nougly/taped-blue-wide.webp": [1, 1, [[1040,"lite/nougly-taped-blue-wide-1040.webp"],[1600,"lite/nougly-taped-blue-wide-1600.webp"],[2880,"nougly/taped-blue-wide.webp"]]],
  "nougly/street-three-13.webp": [1, 0.92, [[1040, "lite/nougly-street-three-13-1040.webp"], [1480, "lite/nougly-street-three-13-1480.webp"], [3000, "lite/nougly-street-three-13-3000.webp"], [4000, "nougly/street-three-13.webp"]]],
  "nougly-seq-01.jpg": [1, 0.92, [[1040,"lite/nougly-seq-01-1040.webp"],[1800,"lite/nougly-seq-01-1800.webp"]]],
  "nougly-seq-02.jpg": [1, 0.92, [[1040,"lite/nougly-seq-02-1040.webp"],[1800,"lite/nougly-seq-02-1800.webp"]]],
  "realestate-seq-01.jpg": [1, 0.92, [[1040,"lite/realestate-seq-01-1040.webp"],[1800,"lite/realestate-seq-01-1800.webp"]]],
  "realestate-seq-02.jpg": [1, 0.92, [[1040,"lite/realestate-seq-02-1040.webp"],[1800,"lite/realestate-seq-02-1800.webp"]]],
  "realestate-seq-04.jpg": [1, 0.92, [[1040,"lite/realestate-seq-04-1040.webp"],[1800,"lite/realestate-seq-04-1800.webp"]]],
  "realestate-seq-03.jpg": [1.78, 0.46, [[740,"lite/realestate-seq-03-740.webp"],[1400,"lite/realestate-seq-03-1400.webp"],[1800,"lite/realestate-seq-03-1800.webp"]]],
  "realestate-seq-05.jpg": [1.78, 0.46, [[740,"lite/realestate-seq-05-740.webp"],[1400,"lite/realestate-seq-05-1400.webp"],[1800,"lite/realestate-seq-05-1800.webp"]]],
  "wwf/gold-02.webp": [0.73, 0.38, [[600,"lite/wwf-gold-02-600.webp"],[760,"lite/wwf-gold-02-760.webp"],[1140,"lite/wwf-gold-02-1140.webp"],[1460,"lite/wwf-gold-02-1460.webp"]]],
  "wwf/gold-03.webp": [0.88, 0.51, [[920,"lite/wwf-gold-03-920.webp"],[1540,"lite/wwf-gold-03-1540.webp"],[1960,"lite/wwf-gold-03-1960.webp"]]],
  "wwf/loose-stink.webp": [1.08, 0.65, [[1120,"lite/wwf-loose-stink-1120.webp"],[2300,"wwf/loose-stink.webp"]]],
  "wwf/gold-04b.webp": [0.88, 0.53, [[920,"lite/wwf-gold-04b-920.webp"],[1600,"lite/wwf-gold-04b-1600.webp"],[2040,"lite/wwf-gold-04b-2040.webp"]]],
  "wwf/gold-06.webp": [0.66, 0.35, [[680,"lite/wwf-gold-06-680.webp"],[1060,"lite/wwf-gold-06-1060.webp"],[1340,"lite/wwf-gold-06-1340.webp"]]],
  "wwf/gold-05b.webp": [0.96, 0.61, [[1000,"lite/wwf-gold-05b-1000.webp"],[2218,"wwf/gold-05b.webp"]]],
  "wwf/finger.webp": [0.42, 0.18, [[280,"lite/wwf-finger-280.webp"],[440,"lite/wwf-finger-440.webp"],[620,"wwf/finger.webp"]]],
  "nougly/whole-red.webp": [0.97, 0.6, [[1000,"lite/nougly-whole-red-1000.webp"],[1820,"lite/nougly-whole-red-1820.webp"],[2300,"lite/nougly-whole-red-2300.webp"]]],
  "nougly/close-spores-2.webp": [0.33, 0.3, [[340, "lite/nougly-close-spores-2-340.webp"], [480, "lite/nougly-close-spores-2-480.webp"], [900, "lite/nougly-close-spores-2-900.webp"], [1160, "lite/nougly-close-spores-2-1160.webp"]]],
  "nougly/close-crystals-4.webp": [0.33, 0.3, [[340, "lite/nougly-close-crystals-4-340.webp"], [480, "lite/nougly-close-crystals-4-480.webp"], [900, "lite/nougly-close-crystals-4-900.webp"], [1160, "lite/nougly-close-crystals-4-1160.webp"]]],
  "nougly/close-network-2.webp": [0.33, 0.3, [[340, "lite/nougly-close-network-2-340.webp"], [480, "lite/nougly-close-network-2-480.webp"], [900, "lite/nougly-close-network-2-900.webp"], [1160, "lite/nougly-close-network-2-1160.webp"]]],
  "nougly/taped-red-clean.webp": [0.93, 0.46, [[740,"lite/nougly-taped-red-clean-740.webp"],[960,"lite/nougly-taped-red-clean-960.webp"],[1600,"nougly/taped-red-clean.webp"]]],
  "nougly/press-paper-4.webp": [1, 0.44, [[700,"lite/nougly-press-paper-4-700.webp"],[1040,"lite/nougly-press-paper-4-1040.webp"],[1340,"lite/nougly-press-paper-4-1340.webp"],[1680,"lite/nougly-press-paper-4-1680.webp"]]],
  "blackheart/lockup-10.webp": [0.75, 0.32, [[520,"lite/blackheart-lockup-10-520.webp"],[780,"lite/blackheart-lockup-10-780.webp"],[960,"lite/blackheart-lockup-10-960.webp"],[1220,"lite/blackheart-lockup-10-1220.webp"]]],
  "blackheart/rough-work.webp": [0.43, 0.21, [[340,"lite/blackheart-rough-work-340.webp"],[440,"lite/blackheart-rough-work-440.webp"],[640,"lite/blackheart-rough-work-640.webp"],[800,"lite/blackheart-rough-work-800.webp"]]],
  "blackheart/rough-rain.webp": [0.43, 0.21, [[340,"lite/blackheart-rough-rain-340.webp"],[440,"lite/blackheart-rough-rain-440.webp"],[640,"lite/blackheart-rough-rain-640.webp"],[800,"lite/blackheart-rough-rain-800.webp"]]],
  "blackheart/rough-broke.webp": [0.43, 0.21, [[340,"lite/blackheart-rough-broke-340.webp"],[440,"lite/blackheart-rough-broke-440.webp"],[640,"lite/blackheart-rough-broke-640.webp"],[800,"lite/blackheart-rough-broke-800.webp"]]],
  "blackheart/rough-full-song.webp": [0.43, 0.21, [[340,"lite/blackheart-rough-full-song-340.webp"],[440,"lite/blackheart-rough-full-song-440.webp"],[640,"lite/blackheart-rough-full-song-640.webp"],[800,"lite/blackheart-rough-full-song-800.webp"]]],
  "bulla/margaret.webp": [0.35, 0.13, [[200,"lite/bulla-margaret-200.webp"],[400,"lite/bulla-margaret-400.webp"],[500,"lite/bulla-margaret-500.webp"]]],
  "vimeo-951795401.jpg": [0.91, 0.59, [[940,"lite/vimeo-951795401-940.webp"],[1280,"lite/vimeo-951795401-1280.webp"]]],
  "vimeo-1059403358.jpg": [0.71, 0.19, [[300,"lite/vimeo-1059403358-300.webp"],[580,"lite/vimeo-1059403358-580.webp"],[740,"lite/vimeo-1059403358-740.webp"]]],
  "vimeo-1059403352.jpg": [0.71, 0.19, [[300,"lite/vimeo-1059403352-300.webp"],[580,"lite/vimeo-1059403352-580.webp"],[740,"lite/vimeo-1059403352-740.webp"]]],
  "vimeo-1059403329.jpg": [0.71, 0.19, [[300,"lite/vimeo-1059403329-300.webp"],[580,"lite/vimeo-1059403329-580.webp"],[740,"lite/vimeo-1059403329-740.webp"]]]
};
function lighten(html) {
  return html.replace(/<img ([^>]*?)src="assets\/([^"?]+)(?:\?[^"]*)?"/g, (all, before, name) => {
    const p = PICTURES[name];
    if (!p) return all;
    const [phone, wide, files] = p, set = files.map(([w, f]) => `assets/${f} ${w}w`).join(", ");
    return `<img ${before}sizes="(max-width: 860px) ${Math.round(phone * 100)}vw, ${Math.round(wide * 100)}vw" srcset="${set}" src="assets/${files[files.length - 1][1]}"`;
  });
}
