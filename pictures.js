/* Every big picture comes in a few sizes, and each screen fetches the one that suits it: small on a phone, full on a big sharp screen.
   name: [share of the screen's width on a phone, on a laptop, [[width, file], ...]] */
const PICTURES = {
  "abc/flick-2880-9.webp": [0.91, 0.915, [[1200,"abc/flick-1200-9.webp"],[1920,"abc/flick-1920-9.webp"],[2880,"abc/flick-2880-9.webp"]]],
  "abc-kyl-board-badges.jpg": [0.91, 0.915, [[940,"lite/abc-kyl-board-badges-940.webp"],[1460,"lite/abc-kyl-board-badges-1460.webp"],[1920,"lite/abc-kyl-board-badges-1920.webp"]]],
  "abc-kyl-plate-684am-v4.jpg": [0.91, 0.915, [[940,"lite/abc-kyl-plate-684am-v4-940.webp"],[1460,"lite/abc-kyl-plate-684am-v4-1460.webp"],[2400,"lite/abc-kyl-plate-684am-v4-2400.webp"]]],
  "lite/abc-kyl-board-lockup-16-3840.webp": [1, 1, [[940,"lite/abc-kyl-board-lockup-16-940.webp"],[1460,"lite/abc-kyl-board-lockup-16-1460.webp"],[1920,"lite/abc-kyl-board-lockup-16-1920.webp"],[2880,"lite/abc-kyl-board-lockup-16-2880.webp"],[3840,"lite/abc-kyl-board-lockup-16-3840.webp"]]],
  "abc-kyl-board-lockup.jpg": [1, 1, [[940,"lite/abc-kyl-board-lockup-940.webp"],[1460,"lite/abc-kyl-board-lockup-1460.webp"],[1920,"lite/abc-kyl-board-lockup-1920.webp"]]],
  "abc-kyl-plate-1067fm-v4.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-1067fm-v4-480.webp"],[940,"lite/abc-kyl-plate-1067fm-v4-940.webp"],[1160,"lite/abc-kyl-plate-1067fm-v4-1160.webp"]]],
  "abc-kyl-plate-973fm-v4.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-973fm-v4-480.webp"],[940,"lite/abc-kyl-plate-973fm-v4-940.webp"],[1160,"lite/abc-kyl-plate-973fm-v4-1160.webp"]]],
  "abc-kyl-plate-828am-v4.jpg": [0.91, 0.3, [[480,"lite/abc-kyl-plate-828am-v4-480.webp"],[940,"lite/abc-kyl-plate-828am-v4-940.webp"],[1160,"lite/abc-kyl-plate-828am-v4-1160.webp"]]],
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
  "nougly/street-three-14.webp": [1, 0.92, [[1040, "lite/nougly-street-three-14-1040.webp"], [1480, "lite/nougly-street-three-14-1480.webp"], [3000, "lite/nougly-street-three-14-3000.webp"], [4000, "nougly/street-three-14.webp"]]],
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
/* Newer browsers get the same pictures in a lighter file (AVIF): about half the weight, just as sharp. Everyone else keeps the ones above.
   This test is true in exactly the browsers that can also play the moving ones: Safari 16.4, Chrome and Edge 121, Firefox 115, and anything since.
   CRISP: name: [new name, its widths]. CRISP_ONE: pictures that only need one size */
const LIGHTER = typeof Array.fromAsync === "function";
/* Safari, and every browser on an iPhone, opens the frames of a moving AVIF too slowly to keep up, so it stutters. There the glasses, the car drawing and the finger stay WebP, which opens at least five times faster */
const SLOW_AVIF = "GestureEvent" in window ? /^(abc\/flick-|abc\/silverton-drawn|wwf\/mail-finger)/ : null;
const CRISP = {
  "nougly/street-three-14.webp": ["nougly-street-three-14", 1040, 1300, 1480, 3000, 4000],
  "hard-rated-arrivals-v19.jpg": ["hard-rated-arrivals-v19", 1040, 1300, 1600, 3020],
  "nougly/close-edge-2.webp": ["nougly-close-edge-2", 1040, 1300, 1600, 3020],
  "lite/abc-kyl-board-lockup-16-3840.webp": ["abc-kyl-board-lockup-16", 940, 1300, 1460, 1920, 2880, 3840],
  "nougly/taped-blue-wide.webp": ["nougly-taped-blue-wide", 1040, 1300, 1600, 2880],
  "xlong-seq-01.jpg": ["xlong-seq-01", 1040, 1960, 2500],
  "wwf/big-our-j.webp": ["wwf-big-our-j", 1040, 1300, 1600, 2500],
  "xlong-playing-cards-box.jpg": ["xlong-playing-cards-box", 920, 1200, 2400],
  "wwf/loose-stink.webp": ["wwf-loose-stink", 1120, 1300, 2300],
  "wwf/gold-05b.webp": ["wwf-gold-05b", 1000, 1300, 2218],
  "xlong-seq-03.jpg": ["xlong-seq-03", 840, 1580, 2000],
  "wwf/gold-03.webp": ["wwf-gold-03", 920, 1200, 1540, 1960],
  "xlong-final-poster.jpg": ["xlong-final-poster", 920, 1200, 1460, 1920],
  "nougly/whole-red.webp": ["nougly-whole-red", 1000, 1300, 1820, 2300],
  "hard-rated-helicopter-hero.jpg": ["hard-rated-helicopter-hero", 1040, 1300, 1800],
  "nougly-seq-02.jpg": ["nougly-seq-02", 1040, 1300, 1800],
  "realestate-seq-02.jpg": ["realestate-seq-02", 1040, 1300, 1800],
  "realestate-seq-03.jpg": ["realestate-seq-03", 740, 1200, 1400, 1800],
  "nougly/press-paper-4.webp": ["nougly-press-paper-4", 700, 1040, 1300, 1340, 1680],
  "hard-rated-homecoming-support-6.jpg": ["hard-rated-homecoming-support-6", 1040, 1300, 1600, 2400],
  "vimeo-1258237216.jpg": ["vimeo-1258237216", 1040, 1300, 1600, 2560],
  "wwf/gold-04b.webp": ["wwf-gold-04b", 920, 1200, 1600, 2040],
  "abc-kyl-plate-684am-v4.jpg": ["abc-kyl-plate-684am-v4", 940, 1200, 1460, 2400],
  "abc-kyl-board-lockup.jpg": ["abc-kyl-board-lockup", 940, 1300, 1460, 1920],
  "wwf/gold-02.webp": ["wwf-gold-02", 600, 760, 1140, 1460],
  "wwf/gold-06.webp": ["wwf-gold-06", 680, 1060, 1340],
  "hard-rated-newspaper-photo-v25.jpg": ["hard-rated-newspaper-photo-v25", 1040, 1300, 1600, 2880],
  "wwf/big-beehive-g.webp": ["wwf-big-beehive-g", 1040, 1300, 1600, 2500],
  "nougly/close-swirl.webp": ["nougly-close-swirl", 1040, 1300, 1600, 3020],
  "nougly-seq-01.jpg": ["nougly-seq-01", 1040, 1300, 1800],
  "realestate-seq-01.jpg": ["realestate-seq-01", 1040, 1300, 1800],
  "realestate-seq-04.jpg": ["realestate-seq-04", 1040, 1300, 1800],
  "vimeo-1110653590.jpg": ["vimeo-1110653590", 1040, 1280],
  "vimeo-951795401.jpg": ["vimeo-951795401", 940, 1280],
  "abc-kyl-board-badges.jpg": ["abc-kyl-board-badges", 940, 1200, 1460, 1920],
  "nougly/taped-red-clean.webp": ["nougly-taped-red-clean", 740, 960, 1200, 1600],
  "abc-kyl-plate-973fm-v4.jpg": ["abc-kyl-plate-973fm-v4", 480, 940, 1160],
  "nougly/close-spores-2.webp": ["nougly-close-spores-2", 340, 480, 900, 1160],
  "nougly/close-network-2.webp": ["nougly-close-network-2", 340, 480, 900, 1160],
  "hard-rated-film-poster.jpg": ["hard-rated-film-poster", 1040, 1300, 1920],
  "vimeo-1195854179.jpg": ["vimeo-1195854179", 1040, 1280],
  "vimeo-1110651390.jpg": ["vimeo-1110651390", 1040, 1280],
  "silverton-badge.png": ["silverton-badge", 720, 1000],
  "blackheart/lockup-10.webp": ["blackheart-lockup-10", 520, 780, 960, 1220],
  "nougly/close-crystals-4.webp": ["nougly-close-crystals-4", 340, 480, 900, 1160],
  "blackheart/rough-rain.webp": ["blackheart-rough-rain", 340, 440, 640, 800],
  "blackheart/rough-full-song.webp": ["blackheart-rough-full-song", 340, 440, 640, 800],
  "xlong-seq-02.jpg": ["xlong-seq-02", 760, 1420, 1800],
  "vimeo-1059403352.jpg": ["vimeo-1059403352", 300, 580, 740],
  "abc-kyl-plate-1067fm-v4.jpg": ["abc-kyl-plate-1067fm-v4", 480, 940, 1160],
  "abc-kyl-plate-828am-v4.jpg": ["abc-kyl-plate-828am-v4", 480, 940, 1160],
  "wwf/finger.webp": ["wwf-finger", 280, 440, 620],
  "realestate-seq-05.jpg": ["realestate-seq-05", 740, 1200, 1400, 1800],
  "blackheart/rough-work.webp": ["blackheart-rough-work", 340, 440, 640, 800],
  "blackheart/rough-broke.webp": ["blackheart-rough-broke", 340, 440, 640, 800],
  "vimeo-1059403358.jpg": ["vimeo-1059403358", 300, 580, 740],
  "vimeo-1059403329.jpg": ["vimeo-1059403329", 300, 580, 740],
  "bulla/margaret.webp": ["bulla-margaret", 200, 400, 500],
  "abc/flick-2880-9.webp": ["abc-flick-9", 1200, 1920, 2880]
};
const CRISP_ONE = {
  "abc/print-batemansbay-6.webp": "abc-print-batemansbay-6-820.avif",
  "abc/print-silverton-6.webp": "abc-print-silverton-6-820.avif",
  "abc/pints-tall-16-1290.webp": "abc-pints-tall-16-1290-1290.avif",
  "abc/print-wollongong-6.webp": "abc-print-wollongong-6-628.avif",
  "abc/print-cobargo-6.webp": "abc-print-cobargo-6-820.avif",
  "abc/print-dampier-6.webp": "abc-print-dampier-6-562.avif",
  "abc/print-exmouth-6.webp": "abc-print-exmouth-6-563.avif",
  "hardrated/head-home.webp": "hardrated-head-home-3253.avif",
  "hardrated/cut-kiwi.webp": "hardrated-cut-kiwi-2438.avif",
  "hardrated/cut-no1.webp": "hardrated-cut-no1-1746.avif",
  "hardrated/cut-brought.webp": "hardrated-cut-brought-1836.avif",
  "hardrated/cut-three.webp": "hardrated-cut-three-1626.avif",
  "hardrated/cut-mates.webp": "hardrated-cut-mates-1627.avif",
  "hardrated/cut-after.webp": "hardrated-cut-after-1725.avif",
  "hardrated/cut-selling.webp": "hardrated-cut-selling-1478.avif",
  "hardrated/head-logo.webp": "hardrated-head-logo-721.avif",
  "hardrated/head-the.webp": "hardrated-head-the-913.avif",
  "wwf/big-beehive-g-p.webp": "wwf-big-beehive-g-p-1400.avif",
  "wwf/big-our-j-p.webp": "wwf-big-our-j-p-1375.avif",
  "wwf/tentacle.webp": "wwf-tentacle-543.avif",
  "wwf/boat.webp": "wwf-boat-426.avif",
  "wwf/mail-frame.webp": "wwf-mail-frame-578.avif",
  "wwf/tuna.webp": "wwf-tuna-382.avif",
  "win95/sale/tee-gary.webp": "win95-sale-tee-gary-629.avif",
  "win95/sale/tee-grandma.webp": "win95-sale-tee-grandma-628.avif",
  "win95/sale/hoodie-front.webp": "win95-sale-hoodie-front-629.avif",
  "win95/sale/hoodie-back.webp": "win95-sale-hoodie-back-628.avif",
  "win95/walk2.webp": "win95-walk2-826.avif",
  "win95/walk3.webp": "win95-walk3-786.avif",
  "win95/sticker-unx-p.webp": "win95-sticker-unx-p-1499.avif",
  "win95/walk1.webp": "win95-walk1-423.avif",
  "win95/sticker-unx-y.webp": "win95-sticker-unx-y-1499.avif",
  "win95/sticker-wow-p.webp": "win95-sticker-wow-p-1498.avif",
  "win95/sticker-wow-y.webp": "win95-sticker-wow-y-1498.avif",
  "win95/sale/overalls.webp": "win95-sale-overalls-526.avif",
  "win95/sale/trousers.webp": "win95-sale-trousers-493.avif",
  "win95/sale/jacket.webp": "win95-sale-jacket-587.avif",
  "win95/sale/tee-face.webp": "win95-sale-tee-face-543.avif",
  "nougly/taped-blue.webp": "nougly-taped-blue-2000.avif",
  "nougly/scraping.webp": "nougly-scraping-1002.avif",
  "blackheart/pen-full-song.webp": "blackheart-pen-full-song-1200.avif",
  "blackheart/pen-rain.webp": "blackheart-pen-rain-1200.avif",
  "bulla/post-walk.webp": "bulla-post-walk-720.avif",
  "bulla/post-desk.webp": "bulla-post-desk-720.avif",
  "bulla/post-tubs.webp": "bulla-post-tubs-720.avif",
  "bulla/logo.webp": "bulla-logo-472.avif",
  "abc/print-flowerdale-6.webp": "abc-print-flowerdale-6-820.avif",
  "wwf/mail-finger-2.webp": "wwf-mail-finger-2.avif",
  "abc/silverton-drawn-4.webp": "abc-silverton-drawn-4.avif"
};
function lighten(html) {
  const out = html.replace(/<img ([^>]*?)src="assets\/([^"?]+)(?:\?[^"]*)?"/g, (all, before, name) => {
    const p = PICTURES[name];
    if (!p) return all;
    const [slug, ...widths] = CRISP[name] || [], files = LIGHTER && slug && !SLOW_AVIF?.test(name) ? widths.map((w) => [w, `crisp/${slug}-${w}.avif`]) : p[2];
    const set = files.map(([w, f]) => `assets/${f} ${w}w`).join(", ");
    return `<img ${before}sizes="(max-width: 860px) ${Math.round(p[0] * 100)}vw, ${Math.round(p[1] * 100)}vw" srcset="${set}" src="assets/${files[files.length - 1][1]}"`;
  });
  if (!LIGHTER) return out;
  const badge = Math.max(210, Math.min(372, innerWidth * 0.21)) * devicePixelRatio > 650 ? 760 : 640; // the radio dial's badges, as big as this screen shows them (--big in campaigns.css)
  return out.replace(/assets\/([\w\/.-]+\.webp)/g, (all, name) => { const dial = name.match(/^abc\/dial-(\d\d)-6\./); return dial ? `assets/crisp/abc-dial-6-${dial[1]}-${badge}.avif` : CRISP_ONE[name] && !SLOW_AVIF?.test(name) ? `assets/crisp/${CRISP_ONE[name]}` : all; });
}

/* Pinch in on a picture and it fetches a sharper copy for that zoom, and only then. One picture at a time: it goes back to its usual size when you
   move to another or zoom out, so a phone never has a pile of big ones to hold. The moving glasses stay as they are, being twenty pictures in one.
   ZOOM: originals bigger than anything the page needs unzoomed */
const ZOOM = { "abc-kyl-plate-973fm-v4": 1600, "abc-kyl-plate-1067fm-v4": 1600, "abc-kyl-plate-828am-v4": 1600, "wwf-gold-02": 1884, "wwf-gold-06": 2058, "nougly-close-spores-2": 1600, "nougly-close-network-2": 1600, "nougly-close-crystals-4": 1600, "blackheart-rough-rain": 1624, "blackheart-rough-full-song": 1582, "blackheart-rough-work": 1624, "blackheart-rough-broke": 1624 };
(() => {
  const view = window.visualViewport;
  if (!view) return;
  let wait, big = null; // big: the picture that has its sharper copy in, and how to put it back
  const back = () => { if (!big) return; const { img, undo } = big; big = null; img._sharp = null; if (img.isConnected) undo(); };
  // browsers hold on to the biggest one they've fetched, so the bigger choices are left off the list until the window changes width
  const trimmed = new Set(); let across = innerWidth;
  addEventListener("resize", () => { if (innerWidth === across) return; across = innerWidth; trimmed.forEach((e) => { e.srcset = e._was; }); trimmed.clear(); });
  const seen = (r) => Math.max(0, Math.min(r.right, view.offsetLeft + view.width) - Math.max(r.left, view.offsetLeft)) * Math.max(0, Math.min(r.bottom, view.offsetTop + view.height) - Math.max(r.top, view.offsetTop));
  const sharpen = () => {
    if (view.scale < 1.2) return back();
    // the picture filling most of the screen right now
    const [img, area] = [...document.querySelectorAll(".stage img")].map((i) => [i, i.getBoundingClientRect()]).filter(([i, r]) => i.currentSrc && i.complete && i.naturalWidth && r.width >= 40 && !i.classList.contains("is-unresolved") && !/abc-flick|xlong-seq-04/.test(i.currentSrc)).map(([i, r]) => [i, seen(r)]).reduce((a, b) => (b[1] > a[1] ? b : a), [null, 0]);
    if (!area) return;
    const box = img.getBoundingClientRect(), now = img.currentSrc;
    if (/abc-dial-6-\d\d-640/.test(now)) { const was = img.src; return swap(img, now.replace("-640.", "-760."), (url) => { img.src = url; }, () => { img.src = was; }); }
    const from = [...(img.closest("picture")?.querySelectorAll("source") || []), img].find((e) => e.srcset && e.srcset.split(",").some((s) => now.endsWith(s.trim().split(" ")[0])));
    if (!from) return;
    const files = from.srcset.split(",").map((s) => s.trim().split(" ")).filter((s) => /w$/.test(s[1])).map(([f, w]) => [f, parseInt(w)]), have = files.find(([f]) => now.endsWith(f))?.[1];
    if (!have) return;
    const more = from._all || (from._all = [...files, ...Object.entries(ZOOM).filter(([slug]) => files[0][0].startsWith(`assets/crisp/${slug}-`)).map(([slug, w]) => [`assets/crisp/${slug}-${w}.avif`, w])].sort((a, c) => a[1] - c[1]));
    const wide = getComputedStyle(img).objectFit === "cover" ? Math.max(box.width, box.height * img.naturalWidth / img.naturalHeight) : box.width;
    const need = wide * Math.min(view.scale, 2.5) * devicePixelRatio, [file, w] = more.find(([, w]) => w >= need) || more[more.length - 1];
    if (w > have * 1.1) { const was = from._was || (from._was = from.srcset); swap(img, file, () => { from.srcset = `${file} ${w}w`; }, () => { from.srcset = files.filter(([, w]) => w <= have).map(([f, w]) => `${f} ${w}w`).join(", "); trimmed.add(from); }); }
  };
  // fetched and ready before it goes in, so nothing blinks
  const swap = (img, url, put, undo) => {
    if (img._sharp === url) return;
    img._sharp = url;
    const i = new Image(); i.src = url;
    i.decode().then(() => { if (img._sharp !== url) return; if (!img.isConnected || view.scale < 1.2) { img._sharp = null; return; } if (big && big.img !== img) back(); put(url); big = { img, undo: big?.img === img ? big.undo : undo }; }).catch(() => { img._sharp = null; });
  };
  const soon = () => { if (view.scale < 1.2 && !big) return; clearTimeout(wait); wait = setTimeout(sharpen, view.scale < 1.2 ? 500 : 200); };
  view.addEventListener("resize", soon); view.addEventListener("scroll", soon); document.addEventListener("scroll", soon, { capture: true, passive: true });
})();
