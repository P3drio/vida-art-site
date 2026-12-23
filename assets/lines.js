(() => {
  "use strict";

  // VIDA lines (2026-12). Three pieces, all decorative and aria-hidden:
  // 1. A small line figure beside the hero photo, a different artist per page; the header logo
  //    performs a ~30s choreography on Academy pages and sits still in darker ink on Consulting.
  // 2. Academy: her ribbon runs down the page margins and draws itself as the visitor scrolls.
  // 3. A "Pause animations" button in the footer (WCAG 2.2.2) that pauses every looping animation.
  // Motion follows the visitor's scroll only; under prefers-reduced-motion the lines are simply drawn.
  if (window.__vidaLines) window.__vidaLines.destroy();
  const cleanups = [];
  window.__vidaLines = { destroy() { cleanups.splice(0).forEach((fn) => fn()); } };

  const NS = "http://www.w3.org/2000/svg";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const lang = (document.documentElement.lang || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const consulting = body.classList.contains("consulting-site");

  // ---------- 1. Line figures: a different artist on each page ----------
  // viewBox 0 0 400 520. Class "g" = gold strokes. Each figure performs a ~30s loop in CSS.
  const FIGURES = {
    flamenco: [
      ["", "M228 70c11 0 18 9 16 19s-11 16-20 14-14-11-11-20 6-13 15-13Z"], ["g", "M238 66c6-8 16-6 16 2-6 2-10 0-16-2Z"],
      ["", "M226 104c-6 18-6 36 0 54 4 14 4 28-2 40"], ["", "M228 116c18-16 28-38 26-62-1-14-8-24-18-28"], ["g", "M236 26c6-6 14-4 14 4"],
      ["", "M224 120c-24 6-40 22-42 42 0 10 8 16 18 12"], ["g", "M182 162c-34 30-70 60-118 72"],
      ["", "M224 196c-30 24-66 64-88 120-12 30-30 56-56 72 40 8 84 4 120-6 40 10 90 12 134 0-30-20-52-60-66-110-10-36-20-60-40-76"],
      ["g", "M90 384c20 14 44 16 64 6 22 12 50 12 72 2 22 10 52 10 76-2"], ["", "M196 404l-6 40M236 404l10 38"],
    ],
    ballet: [
      ["", "M206 74c10 0 17 8 16 18s-9 17-18 16-15-9-14-18 7-16 16-16Z"], ["g", "M214 70c6-6 14-4 15 3"],
      ["", "M204 110c-2 14 2 26 8 38 8 18 10 34 6 50"], ["", "M206 124c-20-8-40-24-52-46-8-14-8-28 2-36"],
      ["", "M208 124c30 0 60-10 88-28 16-10 30-14 44-10"],
      ["g", "M168 200c26-14 64-18 104-6 10 3 16 10 6 14-34 10-76 10-112 2-10-2-10-8 2-10Z"],
      ["", "M214 206c0 50-4 100-10 150-4 34-6 64-4 92"], ["", "M200 448c4 10 14 14 24 12"],
      ["", "M226 204c36 14 74 26 118 32 22 3 38 2 50-4"], ["g", "M140 470c40-8 90-6 140 2"],
    ],
    guitar: [
      ["", "M210 90c2-14-10-24-22-20-12 4-16 18-8 28 7 8 22 7 28-4"], ["", "M196 112c-4 40-2 80 8 118"],
      ["g", "M152 212c-22-6-34 18-20 32 10 10 4 26 20 32 22 8 46-6 50-26 4-18-10-30-28-30-10 0-14-6-22-8Z"],
      ["g", "M196 228l124-98M320 130l16-12"], ["", "M204 126c30 6 62 10 92 12"],
      ["", "M196 130c-26 20-34 50-30 84"], ["", "M204 232c-6 70-10 140-12 220M212 232c20 70 34 140 44 216"],
      ["g", "M300 64v-34l22 6M300 64a7 6 0 1 1-1 0"],
    ],
    jazz: [
      ["", "M206 70c2-12-8-22-20-20-11 2-17 14-12 24 5 9 18 11 26 4"], ["", "M196 94c0 34 4 64 10 92"],
      ["", "M198 108c-20-30-44-52-74-70"], ["", "M202 108c26-26 52-46 84-60"],
      ["", "M206 186c-40 20-90 30-150 30"], ["", "M206 186c44 16 96 22 160 14"],
      ["g", "M190 100c-30 20-40 50-20 70 14 14 4 34-14 40"], ["g", "M290 40l6 6M80 30l-6 6M330 210l8 4"],
    ],
    painter: [
      ["", "M176 82c2-13-9-23-21-20-12 3-16 17-9 27 7 9 22 8 28-3"], ["", "M162 104c-2 40 2 84 12 124"],
      ["", "M166 120c28 4 56-4 84-22l22-14"], ["g", "M272 84l26-30M298 54c4-4 10-2 8 4"],
      ["", "M160 124c-24 16-40 38-44 62"], ["g", "M92 192c-14-12 2-30 22-26 24 4 30 26 12 34-10 4-12-6-20-4-6 2-8 4-14-4Z"],
      ["", "M174 228c-10 70-16 140-20 214M178 228c22 66 34 136 40 212"],
      ["g", "M262 120h110v150H262ZM280 270l-24 190M354 270l24 190M317 270v180"], ["g", "M282 150c24 30 50 10 72 40M286 230c20-24 44-10 66-30"],
    ],
    violin: [
      ["", "M212 78c-4-14-20-18-30-10-10 8-8 24 4 30 10 4 22-2 26-12"], ["", "M196 104c-2 44 2 86 10 128"],
      ["g", "M206 112c22-6 48-2 64 10 14 10 8 26-6 26-10 0-14 10-26 10-18 0-26-12-38-16-10-4-12-24 6-30Z"],
      ["g", "M270 124l62-26"], ["", "M200 120c30 18 52 34 70 40"],
      ["", "M196 124c-30 14-50 34-70 34"], ["g", "M112 112l60 112"],
      ["", "M206 232c-8 70-12 140-14 218M212 232c18 70 28 140 30 214"], ["g", "M318 54c14-8 26-20 24-36M96 70c-8-10-6-24 6-30"],
    ],
  };
  const FIG_NAMES = Object.keys(FIGURES);
  // One figure per page, chosen so neighbouring pages differ (EN and ES twins share one).
  const PAGE_FIG = {
    home: "flamenco", academy: "ballet", "academy-programs": "jazz", "academy-events": "painter",
    "academy-campuses": "violin", "academy-campuses-heritage": "guitar", "academy-campuses-somerset": "flamenco",
    about: "guitar", contact: "ballet", enrollment: "jazz", "la-huella": "painter",
    blog: "violin", "blog-after-school": "flamenco", "blog-arts-and-learning": "painter", "blog-la-huella": "ballet",
  };
  const ES = { campus: "campuses", eventos: "events", programas: "programs", inscripcion: "enrollment", "arte-y-aprendizaje": "arts-and-learning" };
  let pageKey = (document.documentElement.dataset.page || location.pathname)
    .replace(/^\/+|\/+$/g, "").replace(/\//g, "-").replace(/^es(-|$)/, "") || "home";
  for (const [es, en] of Object.entries(ES)) pageKey = pageKey.replace(new RegExp("(^|-)" + es + "(?=-|$)"), "$1" + en);
  let hash = 0;
  for (const ch of pageKey) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;

  function figureSvg(name) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 400 520");
    svg.setAttribute("class", "vl fig-" + name);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "vl-body");
    FIGURES[name].forEach(([cls, d], i) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("pathLength", "1");
      if (cls) p.setAttribute("class", cls);
      p.style.setProperty("--i", i);
      g.appendChild(p);
    });
    svg.appendChild(g);
    return svg;
  }

  if (!consulting) {
    const name = PAGE_FIG[pageKey] || FIG_NAMES[hash % FIG_NAMES.length];
    document.querySelectorAll(".dancer").forEach((spot) => {
      spot.replaceChildren(figureSvg(name));
      // The figure stands in her own disc at the front edge of the hero.
      const frame = spot.parentElement && spot.parentElement.querySelector(":scope > .hero-photo, :scope > .page-hero-image");
      if (frame) {
        // In the DOM she stays inside the photo box on phones and at the hero's front edge on wide screens.
        const wide = window.matchMedia("(min-width: 901px)");
        const home = spot.parentElement;
        const place = () => (wide.matches ? home : frame).append(spot);
        place();
        wide.addEventListener("change", place);
        cleanups.push(() => wide.removeEventListener("change", place));
        spot.classList.add("in-orb");
      } else if (spot.closest(".enroll-hero")) spot.classList.add("in-orb");
    });
  }

  // ---------- 1a. The dancer's tour (Academy header) ----------
  // She steps out of the logo, travels along the bar to just before the first menu item, dances there and
  // comes home: a 30 s loop built from poses. Between poses the motion eases in and out (smootherstep),
  // steps arc up and down, turns read as a silhouette turning (scaleX follows a cosine), and the logo keeps
  // a faint imprint of her while she is away. x is a share of the free space; y is in screen px (minus = up).
  const BALLET = [
    { t: 0 }, { t: 2 }, { t: 3, y: 2, sy: 0.96, r: -3 }, { t: 4.2, y: -3, sy: 1.03, r: 2 },
    { t: 5.8, x: 0.18, r: 4, hop: [1, 6] }, { t: 7.6, x: 0.4, r: -2, hop: [2, 4] },
    { t: 9, x: 0.52, y: -2, turn: 1 }, { t: 10.4, x: 0.72, r: 8, hop: [1, 10] },
    { t: 11.4, x: 0.8, sy: 0.96 }, { t: 12.2, x: 0.82 },
    { t: 13.4, x: 0.84, y: -2, r: 10 }, { t: 14.6, x: 0.84, y: -2, r: 6 }, { t: 15.6, x: 0.84, y: -2, r: 10 },
    { t: 16.8, x: 0.86 }, { t: 18.2, x: 0.9, y: -3, sy: 1.03, turn: 2 }, { t: 19, x: 0.9, r: -4 },
    { t: 19.8, x: 0.88, sx: -1, turn: 0.5 }, { t: 21.4, x: 0.62, sx: -1, r: 3, hop: [2, 4] },
    { t: 22.8, x: 0.32, sx: -1, r: -6, hop: [1, 10] }, { t: 23.8, x: 0.2, sx: -1, sy: 0.96 },
    { t: 25, x: 0.06, turn: 0.5 }, { t: 26, x: 0 },
    { t: 27.2, y: 2, sy: 0.97, r: -9 }, { t: 28.4, y: 2, sy: 0.97, r: -9 }, { t: 29.6 }, { t: 30 },
  ];
  const FLAMENCO = [
    { t: 0 }, { t: 1.6 }, { t: 2.6, r: -5, y: -2 }, { t: 3.4, r: 4 }, { t: 4, y: 1, sy: 0.97 },
    { t: 4.3 }, { t: 4.6, y: 1, sy: 0.97 }, { t: 4.9 },
    { t: 7.4, x: 0.3, r: -3, hop: [3, 2] }, { t: 9.6, x: 0.6, r: 3, hop: [3, 2] },
    { t: 10.8, x: 0.66, y: -3, r: -7, turn: 1 }, { t: 12.6, x: 0.66, y: -3, r: -8 },
    { t: 13.2, x: 0.68, y: 1, sy: 0.97 }, { t: 13.5, x: 0.68 }, { t: 13.8, x: 0.68, y: 1, sy: 0.97 }, { t: 14.1, x: 0.68 },
    { t: 15.8, x: 0.88, r: 2, hop: [2, 3] }, { t: 17, x: 0.9, r: 7, y: -2 }, { t: 18.2, x: 0.9, r: -6, y: -2 },
    { t: 19.4, x: 0.9, y: -4, sy: 1.03, turn: 1.5, sx: -1 }, { t: 20.4, x: 0.88, sx: -1, r: -8 },
    { t: 23.4, x: 0.4, sx: -1, r: 2, hop: [4, 2] }, { t: 25.2, x: 0.08, sx: -1, hop: [2, 3] },
    { t: 26.2, x: 0, turn: 0.5 }, { t: 26.6, y: 1, sy: 0.97 }, { t: 26.9 }, { t: 27.2, y: 1, sy: 0.97 },
    { t: 28, r: -7, y: -2 }, { t: 29.2, r: -7, y: -2 }, { t: 30 },
  ];
  function tour(box, svg, steps) {
    const dancer = svg.querySelector(".lg-dancer");
    const target = document.querySelector(".header .main-nav a, .header .nav-toggle");
    if (!dancer || !target || !dancer.animate) return;
    const ghost = dancer.cloneNode(true);
    ghost.setAttribute("class", "lg-ghost");
    dancer.before(ghost);
    dancer.style.animation = "none";
    let anim = null;
    const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
    const full = steps.map((p) => ({ x: 0, y: 0, r: 0, sx: 1, sy: 1, ...p }));
    const build = () => {
      const keep = anim ? anim.currentTime : 0;
      if (anim) anim.cancel();
      const ctm = dancer.parentNode.getScreenCTM();
      if (!ctm || !ctm.a) return;
      const visible = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
      const goal = [...document.querySelectorAll(".header .main-nav a, .header .nav-toggle")].find(visible) || target;
      const space = Math.max(0, goal.getBoundingClientRect().left - 18 - ghost.getBoundingClientRect().right);
      const k = 1 / ctm.a; // screen px -> logo units
      const frames = [];
      const total = full[full.length - 1].t;
      for (let f = 0; f <= total * 20; f++) {
        const t = f / 20;
        let i = full.findIndex((p) => p.t >= t);
        if (i <= 0) i = 1;
        const a = full[i - 1], b = full[i];
        const u = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t || 1)));
        const e = smoother(u);
        const mix = (key) => a[key] + (b[key] - a[key]) * e;
        let y = mix("y");
        if (b.hop) y -= b.hop[1] * Math.abs(Math.sin(Math.PI * b.hop[0] * u));
        const sx = b.turn ? a.sx * Math.cos(2 * Math.PI * b.turn * e) : mix("sx");
        const x = mix("x") * space;
        frames.push({ transform: `translate(${(x * k).toFixed(2)}px,${(y * k).toFixed(2)}px) rotate(${mix("r").toFixed(2)}deg) scale(${(Math.abs(sx) < 0.06 ? Math.sign(sx || 1) * 0.06 : sx).toFixed(3)},${mix("sy").toFixed(3)})` });
      }
      anim = dancer.animate(frames, { duration: total * 1000, iterations: Infinity });
      anim.currentTime = keep || 0;
      if (window.__vidaPaused) anim.pause();
    };
    build();
    let timer = 0;
    const onResize = () => { clearTimeout(timer); timer = setTimeout(build, 200); };
    window.addEventListener("resize", onResize);
    cleanups.push(() => { window.removeEventListener("resize", onResize); clearTimeout(timer); if (anim) anim.cancel(); });
  }

  // ---------- 1a'. The animated dancer (Academy header) ----------
  // The same logo silhouette, filmed dancing slowly (3 clips of 8 s, each ending on the logo pose, plus the
  // first one played backwards: about 32 s). Frames live in one WebP sprite sheet drawn on a canvas, so the
  // pause button and reduced motion apply. She glides out along the bar while she dances and comes home;
  // the logo keeps a faint imprint of her. If the sheet can't load, the vector tour above runs instead.
  const SPRITE = { fps: 8, frames: 252, cols: 49, w: 82, h: 96, y0: 5, fh: 90, foot: 0.515, logoFoot: 0.2 };
  const GLIDE = [[0, 0], [3, 0], [9, 0.5], [12, 0.56], [16, 0.86], [23.5, 0.9], [29, 0], [31.5, 0]];
  function spriteTour(box, svg, url, fallback) {
    const dancer = svg.querySelector(".lg-dancer");
    const conn = navigator.connection;
    if (!dancer || !box.animate || (conn && conn.saveData)) return fallback();
    const img = new Image();
    img.decoding = "async";
    img.onerror = fallback;
    img.onload = () => {
      if (!box.isConnected) return;
      // No imprint while she is away: hide the vector dancer and mask the thin outline of her that the
      // traced staff artwork carries (a stroke of her shape, cut out of the staff group).
      const ghost = dancer;
      dancer.style.visibility = "hidden";
      const staff = svg.querySelector(".lg-staff");
      if (staff) {
        const NS = "http://www.w3.org/2000/svg";
        const mask = document.createElementNS(NS, "mask");
        mask.id = "vida-staff-cut";
        mask.setAttribute("maskUnits", "userSpaceOnUse");
        mask.setAttribute("x", "-10000"); mask.setAttribute("y", "-10000");
        mask.setAttribute("width", "30000"); mask.setAttribute("height", "30000");
        const bg = document.createElementNS(NS, "rect");
        bg.setAttribute("x", "-10000"); bg.setAttribute("y", "-10000");
        bg.setAttribute("width", "30000"); bg.setAttribute("height", "30000");
        bg.setAttribute("fill", "#fff");
        const cut = document.createElementNS(NS, "g");
        cut.setAttribute("fill", "none"); cut.setAttribute("stroke", "#000"); cut.setAttribute("stroke-width", "26");
        cut.setAttribute("stroke-linejoin", "round");
        dancer.querySelectorAll("path").forEach((pth) => { const c = document.createElementNS(NS, "path"); c.setAttribute("d", pth.getAttribute("d")); cut.append(c); });
        mask.append(bg, cut);
        staff.before(mask);
        staff.setAttribute("mask", "url(#vida-staff-cut)");
      }
      dancer.style.animation = "none";
      const cv = document.createElement("canvas");
      cv.className = "lg-sprite";
      cv.setAttribute("aria-hidden", "true");
      box.append(cv);
      const ctx = cv.getContext("2d");
      const dur = (SPRITE.frames / SPRITE.fps) * 1000;
      const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
      let anim = null, raf = 0, idle = 0, cw = 0, ch = 0;
      const build = () => {
        const keep = anim ? anim.currentTime : 0;
        if (anim) anim.cancel();
        const b = box.getBoundingClientRect(), d = ghost.getBoundingClientRect();
        if (!d.height) return;
        const s = d.height / SPRITE.fh; // sprite px -> screen px
        cw = SPRITE.w * s; ch = SPRITE.h * s;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
        cv.style.width = cw + "px"; cv.style.height = ch + "px";
        // standing foot on the logo dancer's foot, same height and baseline
        cv.style.left = (d.left - b.left + SPRITE.logoFoot * d.width - SPRITE.foot * cw) + "px";
        cv.style.top = (d.bottom - b.top - (SPRITE.y0 + SPRITE.fh) * s) + "px";
        const visible = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
        const goal = [...document.querySelectorAll(".header .main-nav a, .header .nav-toggle")].find(visible);
        const space = goal ? Math.max(0, goal.getBoundingClientRect().left - 18 - d.right - cw * 0.2) : 0;
        const frames = [];
        for (let f = 0; f <= (dur / 1000) * 20; f++) {
          const t = Math.min(dur / 1000, f / 20);
          let i = GLIDE.findIndex((p) => p[0] >= t);
          if (i <= 0) i = 1;
          const [ta, xa] = GLIDE[i - 1], [tb, xb] = GLIDE[i];
          const x = (xa + (xb - xa) * smoother(Math.min(1, (t - ta) / (tb - ta || 1)))) * space;
          frames.push({ transform: `translateX(${x.toFixed(1)}px)` });
        }
        anim = cv.animate(frames, { duration: dur, iterations: Infinity });
        anim.currentTime = keep || 0;
        if (window.__vidaPaused) anim.pause();
      };
      const cell = (i) => [(i % SPRITE.cols) * SPRITE.w, Math.floor(i / SPRITE.cols) * SPRITE.h];
      const draw = () => {
        raf = 0;
        if (!anim || !cv.isConnected) return;
        const f = (((anim.currentTime || 0) % dur) / 1000) * SPRITE.fps;
        const i = Math.floor(f) % SPRITE.frames, j = (i + 1) % SPRITE.frames, mix = f - Math.floor(f);
        ctx.setTransform(cv.width / SPRITE.w, 0, 0, cv.height / SPRITE.h, 0, 0);
        ctx.clearRect(0, 0, SPRITE.w, SPRITE.h);
        // 8 frames a second, cross-faded: slow moves stay smooth without a heavy sheet.
        ctx.globalAlpha = 1;
        ctx.drawImage(img, ...cell(i), SPRITE.w, SPRITE.h, 0, 0, SPRITE.w, SPRITE.h);
        if (mix > 0.02) {
          ctx.globalAlpha = mix;
          ctx.drawImage(img, ...cell(j), SPRITE.w, SPRITE.h, 0, 0, SPRITE.w, SPRITE.h);
        }
        if (anim.playState === "paused") idle = setTimeout(() => { raf = requestAnimationFrame(draw); }, 400);
        else raf = requestAnimationFrame(draw);
      };
      build();
      draw();
      let timer = 0;
      const onResize = () => { clearTimeout(timer); timer = setTimeout(build, 200); };
      window.addEventListener("resize", onResize);
      cleanups.push(() => {
        window.removeEventListener("resize", onResize);
        clearTimeout(timer); clearTimeout(idle); cancelAnimationFrame(raf);
        if (anim) anim.cancel();
        cv.remove();
      });
    };
    img.src = url;
  }

  // ---------- 1b. The live logo: Academy performs, Consulting stays still in darker ink ----------
  const logoImg = document.querySelector(".header .brand-logo img");
  if (logoImg) {
    const kind = consulting ? "consulting" : "academy";
    const url = logoImg.getAttribute("src").replace(/vida-logo-[a-z-]+\.webp$/, "vida-logo-live-" + kind + ".svg");
    const cache = window.__vidaLogoCache || (window.__vidaLogoCache = {});
    const place = (markup) => {
      if (!logoImg.isConnected) return;
      const box = document.createElement("span");
      box.className = "live-logo perf-" + (hash % 3) + (consulting ? " is-consulting" : " is-academy");
      box.innerHTML = markup;
      const svg = box.querySelector("svg");
      if (!svg) return;
      svg.removeAttribute("role");
      svg.setAttribute("aria-hidden", "true");
      logoImg.replaceWith(box);
      const sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = logoImg.getAttribute("alt") || "VIDA Art";
      box.after(sr);
      if (!consulting && !calm) {
        const steps = hash % 3 === 1 ? FLAMENCO : BALLET;
        spriteTour(box, svg, logoImg.getAttribute("src").replace(/vida-logo-[a-z-]+\.webp$/, "vida-dancer-sprite.webp"), () => tour(box, svg, steps));
      }
      if (window.__vidaPaused) requestAnimationFrame(() => document.getAnimations && document.getAnimations().forEach((a) => a.effect && a.effect.getTiming().iterations === Infinity && a.pause()));
    };
    if (cache[kind]) place(cache[kind]);
    else fetch(url).then((r) => (r.ok ? r.text() : Promise.reject(r.status))).then((t) => {
      if (!/^\s*<svg[\s>]/.test(t) || /<script/i.test(t)) return;
      cache[kind] = t;
      place(t);
    }).catch(() => { /* keep the static logo */ });
  }

  // ---------- 2. The ribbon (Academy) ----------
  const main = document.querySelector("main");
  if (main && !consulting && main.children.length > 2) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "vida-ribbon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = document.createElementNS(NS, "path");
    const tip = document.createElementNS(NS, "circle");
    tip.setAttribute("r", "4");
    tip.setAttribute("class", "tip");
    svg.append(path, tip);
    main.prepend(svg);
    cleanups.push(() => svg.remove());

    let length = 0;
    let frame = 0;

    const build = () => {
      const W = main.clientWidth;
      const H = main.scrollHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.style.height = H + "px";
      const gutter = Math.min(56, Math.max(20, W * 0.05));
      const bleed = Math.max(gutter, (W - 1200) / 2);
      const edge = bleed * 0.42;
      const xs = [edge, W - edge];
      const amp = Math.max(4, bleed * 0.22);
      const sections = Array.from(main.children).filter((n) => n.tagName === "SECTION" || n.tagName === "ARTICLE");
      if (!sections.length) return;
      const first = sections[0];
      let side = 1;
      let y = first.offsetTop + first.offsetHeight * 0.18;
      let d = `M${xs[side] - amp * 2} ${y - 30} C${xs[side]} ${y - 20} ${xs[side]} ${y - 10} ${xs[side]} ${y}`;
      let rest = sections.slice(1);
      // When a figure dances in the hero orb, the ribbon is hers: it leaves her feet, falls through the
      // quiet gap beside the photo and crosses into the page margin under the hero.
      const fig = first.querySelector(".dancer.in-orb svg");
      if (fig && sections[1]) {
        const mr = main.getBoundingClientRect();
        const fr = fig.getBoundingClientRect();
        const fx = fr.left - mr.left + fr.width * 0.5;
        const fy = fr.top - mr.top + fr.height * 0.86;
        side = fx < W / 2 ? 0 : 1;
        const nx = xs[side];
        d = `M${fx.toFixed(1)} ${fy.toFixed(1)} C${fx} ${fy + 56} ${nx} ${fy + 24} ${nx} ${fy + 130}`;
        y = fy + 130;
        rest = sections.slice(2);
      }
      rest.forEach((sec, i) => {
        const by = sec.offsetTop;
        const reach = Math.min(64, Math.max(28, parseFloat(getComputedStyle(sec).paddingTop) * 0.6));
        const x = xs[side];
        const inward = side === 0 ? 1 : -1;
        // sway down the margin, with a small pirouette on every third section
        const mid = (y + by - reach) / 2;
        if (i % 3 === 1 && by - reach - y > 220) {
          const r = Math.max(5, Math.min(18, bleed * 0.25));
          d += ` C${x} ${mid - 60} ${x + inward * amp} ${mid - 30} ${x + inward * amp} ${mid}`;
          d += ` c0 ${-r * 1.6} ${-inward * r * 2.2} ${-r * 1.6} ${-inward * r * 2.2} 0 s${inward * r * 2.2} ${r * 1.6} ${inward * r * 2.2} 0`;
          d += ` C${x + inward * amp} ${mid + 40} ${x} ${by - reach - 40} ${x} ${by - reach}`;
        } else {
          d += ` C${x + inward * amp} ${mid} ${x - inward * amp * 0.6} ${mid + 40} ${x} ${by - reach}`;
        }
        // cross the page in the quiet space between two bands
        const nx = xs[1 - side];
        d += ` C${x} ${by} ${nx} ${by} ${nx} ${by + reach}`;
        side = 1 - side;
        y = by + reach;
      });
      const endY = H - 40;
      const x = xs[side];
      const inward = side === 0 ? 1 : -1;
      d += ` C${x} ${(y + endY) / 2} ${x + inward * amp} ${endY - 60} ${x + inward * amp * 0.4} ${endY - 12}`;
      d += ` c${inward * 10} 8 ${inward * 22} 0 ${inward * 16} -12`;
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      update();
    };

    const update = () => {
      frame = 0;
      if (!length) return;
      const rect = main.getBoundingClientRect();
      const p = calm ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.78 - rect.top) / main.scrollHeight));
      const drawn = length * p;
      path.style.strokeDashoffset = String(length - drawn);
      const pt = path.getPointAtLength(Math.max(0.01, drawn));
      tip.setAttribute("cx", pt.x.toFixed(1));
      tip.setAttribute("cy", pt.y.toFixed(1));
      tip.style.opacity = p > 0.002 && p < 0.998 && !calm ? "1" : "0";
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));
    let pending = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(pending); pending = requestAnimationFrame(build); });
    ro.observe(main);
    cleanups.push(() => ro.disconnect());
    build();
  }

  // ---------- 3. Pause animations (WCAG 2.2.2) ----------
  const KEY = "vida-motion-paused";
  let paused = false;
  try { paused = localStorage.getItem(KEY) === "1"; } catch (e) { /* storage unavailable */ }
  const label = () => paused
    ? (lang === "es" ? "Reanudar animaciones" : "Play animations")
    : (lang === "es" ? "Pausar animaciones" : "Pause animations");
  const apply = () => {
    window.__vidaPaused = paused;
    document.documentElement.classList.toggle("motion-paused", paused);
    if (document.getAnimations) document.getAnimations().forEach((a) => {
      if (a.effect && a.effect.getTiming && a.effect.getTiming().iterations === Infinity) paused ? a.pause() : a.play();
    });
  };
  const bottom = document.querySelector(".footer-bottom");
  if (bottom && !calm) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "motion-toggle";
    btn.setAttribute("aria-pressed", String(paused));
    btn.textContent = label();
    btn.addEventListener("click", () => {
      paused = !paused;
      try { localStorage.setItem(KEY, paused ? "1" : "0"); } catch (e) { /* ignore */ }
      btn.setAttribute("aria-pressed", String(paused));
      btn.textContent = label();
      apply();
    });
    bottom.appendChild(btn);
    cleanups.push(() => btn.remove());
  }
  if (paused) requestAnimationFrame(apply);
})();
