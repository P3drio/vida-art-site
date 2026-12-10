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
      ["", "M250 96c4-14-6-28-20-28-13 0-22 11-19 24 3 12 16 18 27 13"], ["", "M214 80a8 8 0 1 0 1 1"],
      ["", "M230 118c-8 20-4 40-12 62-8 24-24 38-22 66"], ["", "M232 128c22-10 40-30 52-56 8-18 10-32 20-36 8-3 14 4 8 10"],
      ["g", "M312 46c20-14 34-30 60-26 24 4 22 30 0 36-18 4-20-20 4-30"], ["", "M226 136c-30 8-58 28-80 56-14 18-26 40-34 62"],
      ["", "M196 246c-30 20-62 60-84 108-12 26-26 48-44 60"], ["", "M198 246c26 30 40 80 46 130 4 30 18 52 34 62"],
      ["g", "M68 414c30 10 52 24 80 22 30-2 48 12 76 10 24-2 40 2 54-8"], ["g", "M196 256c-14 40-36 86-74 130"],
      ["g", "M200 258c6 46 4 100-6 168"], ["", "M200 440l-10 50M236 438l18 44"],
    ],
    ballet: [
      ["", "M214 84c2-12-8-22-20-20-11 2-17 14-12 24 5 9 18 11 26 4"], ["", "M186 66a7 7 0 1 0 1 1"],
      ["", "M200 104c4 30 10 56 24 84"], ["", "M206 118c34-14 70-26 110-54"], ["", "M202 122c-34 4-70-6-104-26"],
      ["g", "M164 196c30-16 80-22 124-8M172 208c32 8 74 8 110-4"], ["", "M224 200c-4 70-8 150-6 228l8 36"],
      ["", "M214 200c-40 16-92 12-152-6l-26-8"], ["g", "M318 62c22-14 34-38 26-56"],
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
    document.querySelectorAll(".dancer").forEach((spot) => spot.replaceChildren(figureSvg(name)));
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
      sections.slice(1).forEach((sec, i) => {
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
