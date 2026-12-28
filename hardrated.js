/* =============================================================
   Hard Rated: the page as flat bands of campaign yellow and black, with the photos edge to edge.
   The helicopter tows its banner over Sydney as you scroll: hardRatedTow() turns the rotor and waves the cloth.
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

      <figure class="hr-photo hr-sky">
        <img src="${HR}sky.jpg" alt="${esc(get("helicopter-hero").title)}" width="1920" height="1250" decoding="async" />
        <div class="hr-rig"><img src="${HR}rig.webp" alt="" width="1920" height="1250" decoding="async" draggable="false" /></div>
      </figure>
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
  const sky = root.querySelector(".hr-sky");
  if (!sky || matchMedia("(prefers-reduced-motion: reduce)").matches) return; // it simply hangs where it was shot
  // the results cut in as they arrive, and only flicker while they are on screen
  const cut = new IntersectionObserver((list) => list.forEach((e) => {
    e.target.classList.toggle("is-on", e.isIntersecting);
    if (e.intersectionRatio >= 0.35) e.target.classList.add("is-in");
  }), { root, threshold: [0, 0.35] });
  root.querySelectorAll(".hr-title, .hr-result").forEach((el) => { el.classList.add("is-cut"); cut.observe(el); });
  const land = hardRatedTow(root, sky);
  const rig = sky.querySelector(".hr-rig");
  let now = null, frame = 0;
  const fly = () => {
    frame = 0;
    const box = sky.getBoundingClientRect(), view = root.getBoundingClientRect();
    // 0 when the photo is first seen (on wide screens it already shows as the page opens), 1 as it leaves the top
    const way = view.height + box.height, seen = (view.bottom - box.top) / way;
    const first = Math.min(0.5, Math.max(0, seen - root.scrollTop / way));
    const t = Math.min(1, Math.max(0, (seen - first) / (1 - first)));
    const goal = 46 - 63 * t; // per cent of the photo's width: it starts over on the right and flies left
    now = now === null ? goal : now + (goal - now) * 0.09;
    if (Math.abs(goal - now) < 0.01) now = goal;
    rig.style.transform = `translate3d(${now.toFixed(3)}%, 0, 0)`;
    if (now !== goal) queue();
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(fly); };
  root.addEventListener("scroll", queue, { passive: true });
  const watch = new ResizeObserver(queue);
  watch.observe(sky);
  fly();
  return () => { root.removeEventListener("scroll", queue); watch.disconnect(); cut.disconnect(); land(); cancelAnimationFrame(frame); };
}

/* The banner and rotor. The cut-out photo is redrawn every frame through a small shader: the cloth ripples from the towed
   edge out to the loose one, the rope sways, and the blades turn. All positions are in pixels of the 1920 x 1250 photo.
   If the browser can't do it, the still photo stays. */
function hardRatedTow(root, sky) {
  const BOX = [370, 120, 1080, 680]; // the part of the photo the helicopter and banner sit in
  const rig = sky.querySelector(".hr-rig"), still = rig.querySelector("img");
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return () => {};
  const vert = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
  const frag = `
    precision highp float;
    uniform sampler2D art; uniform vec2 size; uniform float t;
    const vec4 box = vec4(${BOX.map((n) => n + ".").join(",")});
    float seg(vec2 p, vec2 a, vec2 b){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
    void main(){
      vec2 p = box.xy + vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size * box.zw;
      float px = box.z / size.x;                                   // one screen dot, in photo pixels

      // cloth: nothing moves at the towed edge, more and more towards the loose end
      float edge = 786. + 101. * pow(clamp((p.y - 452.) / 283., 0., 1.), .72);
      float u = clamp((p.x - edge) / 560., 0., 1.15);
      float hold = u * u * (3. - 1.7 * u) * .8;
      float a = p.x * .0205 - p.y * .0052 - t * 3.5;
      float b = p.x * .0365 + p.y * .0075 - t * 5.3 + 1.3;
      float cloth = step(436., p.y) * step(p.x, 1450.);
      vec2 d = vec2(-4.4 * cos(a) - 2. * cos(b), 12.5 * sin(a) + 4.2 * sin(b)) * hold;
      d.y += 5. * sin(t * .9) * u * u;                             // the whole tail lifts and falls
      d *= cloth;
      // rope: a slow sway, pinned at both ends
      float s = clamp((p.x - 476.) / 310., 0., 1.), line = 221. + s * 231.;
      d.y += 3. * sin(3.1416 * s) * sin(t * 1.7) * smoothstep(34., 14., abs(p.y - line)) * step(p.x, 786.);

      vec2 uv = (p - d - box.xy) / box.zw;
      vec4 c = texture2D(art, uv) * step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
      float fold = (cos(a) + .5 * cos(b)) * smoothstep(0., .5, u) * cloth; // light catches one side of each ripple
      c.rgb = c.rgb * (1. + .26 * fold) + vec3(.030, .036, .044) * max(fold, 0.) * c.a;

      // main rotor: two blades seen almost side on, smeared across the shutter
      vec2 hub = vec2(463., 163.6), ax = vec2(.995, .1), q = p - hub;
      if (abs(q.x) < 84. && abs(q.y) < 22.) {
        vec2 r = vec2(dot(q, ax), dot(q, vec2(-ax.y, ax.x)));
        float disc = length(r / vec2(76., 5.2)), blade = 0., wide = max(1.05, px * .6);
        for (int i = 0; i < 12; i++) {
          float th = t * 15. - float(i) * .055;
          vec2 tip = vec2(76. * cos(th), 5.2 * sin(th));
          blade += 1. - smoothstep(wide - px * .5, wide + px * .5, seg(r, -tip, tip));
        }
        float k = max(blade / 12. * .92, .13 * (1. - smoothstep(.93, 1.04, disc)));
        c = vec4(vec3(.27, .28, .30) * k, k) + c * (1. - k);
      }
      // tail rotor
      vec2 z = p - vec2(588., 191.);
      if (dot(z, z) < 220.) {
        float k = .16 * (1. - smoothstep(11., 12.5, length(z)));
        for (int i = 0; i < 6; i++) { float th = -t * 21. + float(i) * .09; vec2 tip = 11.5 * vec2(cos(th), sin(th)); k += .09 * (1. - smoothstep(.6, .6 + px, seg(z, -tip, tip))); }
        c = vec4(vec3(.80, .81, .82) * k, k) + c * (1. - k);
      }
      gl_FragColor = c;
    }`;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, make(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("Hard Rated banner:", gl.getProgramInfoLog(prog)); return () => {}; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = { size: gl.getUniformLocation(prog, "size"), t: gl.getUniformLocation(prog, "t") };

  let ready = false, near = false, frame = 0, gone = false;
  const draw = (now) => {
    frame = 0;
    if (gone || !ready || !near) return;
    gl.uniform2f(at.size, canvas.width, canvas.height);
    gl.uniform1f(at.t, (now / 1000) % 3600);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!canvas.parentNode) { rig.append(canvas); still.style.visibility = "hidden"; }
    frame = requestAnimationFrame(draw);
  };
  const start = () => { if (!frame && ready && near && !gone) frame = requestAnimationFrame(draw); };
  const fit = () => {
    const w = Math.min(1620, Math.round(sky.clientWidth * BOX[2] / 1920 * Math.min(2, devicePixelRatio || 1)));
    if (!w || w === canvas.width) return;
    canvas.width = w; canvas.height = Math.round(w * BOX[3] / BOX[2]);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const size = new ResizeObserver(fit); size.observe(sky); fit();
  const seen = new IntersectionObserver(([e]) => { near = e.isIntersecting; start(); }, { root, rootMargin: "10% 0px" }); seen.observe(sky);
  canvas.addEventListener("webglcontextlost", () => { ready = false; canvas.remove(); still.style.visibility = ""; });
  const art = new Image();
  art.onload = () => {
    if (gone) return;
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
    ready = true; start();
  };
  art.src = HR + "rig-tow.webp";
  return () => { gone = true; cancelAnimationFrame(frame); size.disconnect(); seen.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
}
