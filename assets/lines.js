(() => {
  "use strict";

  // VIDA lines (2026-12). Three pieces, all decorative and aria-hidden:
  // 1. A dancer drawn in a few loose strokes, filling the empty hero arch (or the small dancer spot).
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

  // ---------- 1. The dancer ----------
  // viewBox 0 0 400 520. Class "g" = gold strokes (skirt ruffles, ribbon).
  const DANCER = [
    ["", "M250 96c4-14-6-28-20-28-13 0-22 11-19 24 3 12 16 18 27 13"],
    ["", "M214 80a8 8 0 1 0 1 1"],
    ["", "M230 118c-8 20-4 40-12 62-8 24-24 38-22 66"],
    ["", "M232 128c22-10 40-30 52-56 8-18 10-32 20-36 8-3 14 4 8 10"],
    ["g", "M312 46c20-14 34-30 60-26 24 4 22 30 0 36-18 4-20-20 4-30"],
    ["", "M226 136c-30 8-58 28-80 56-14 18-26 40-34 62"],
    ["", "M196 246c-30 20-62 60-84 108-12 26-26 48-44 60"],
    ["", "M198 246c26 30 40 80 46 130 4 30 18 52 34 62"],
    ["g", "M68 414c30 10 52 24 80 22 30-2 48 12 76 10 24-2 40 2 54-8"],
    ["g", "M196 256c-14 40-36 86-74 130"],
    ["g", "M200 258c6 46 4 100-6 168"],
    ["", "M200 440l-10 50M236 438l18 44"],
  ];

  function dancerSvg() {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 400 520");
    svg.setAttribute("class", "vl");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    DANCER.forEach(([cls, d], i) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("pathLength", "1");
      if (cls) p.setAttribute("class", cls);
      p.style.setProperty("--i", i);
      svg.appendChild(p);
    });
    return svg;
  }

  if (!consulting) {
    document.querySelectorAll(".dancer").forEach((spot) => {
      const hero = spot.closest(".hero,.page-hero,.enroll-hero");
      const frame = hero && hero.querySelector(".hero-photo,.page-hero-image");
      const empty = frame && !frame.querySelector("img") ? frame : null;
      const host = empty ? document.createElement("div") : spot;
      if (empty) {
        host.className = "dancer in-arch";
        host.setAttribute("aria-hidden", "true");
        empty.appendChild(host);
        spot.hidden = true;
      }
      host.replaceChildren(dancerSvg());
    });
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
