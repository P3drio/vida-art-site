(() => {
  "use strict";

  // Playbill: pointing at, focusing or (on touch) scrolling past a discipline shows its photo.
  // The names are plain links to the class on the Programs page, so nothing depends on this script.
  if (window.__vidaPlaybill) window.__vidaPlaybill();
  const section = document.querySelector(".playbill");
  if (!section) return;
  const stage = section.querySelector(".playbill-stage");
  const links = Array.from(section.querySelectorAll("a[data-photo-src]"));
  if (!stage || !links.length) return;

  let current = links.find((a) => a.classList.contains("is-on")) || links[0];

  function show(link) {
    if (link === current) return;
    current = link;
    links.forEach((a) => a.classList.toggle("is-on", a === link));
    const img = new Image();
    img.alt = "";
    img.className = "is-entering";
    if (link.dataset.photoPos) img.style.setProperty("--focus-point", link.dataset.photoPos);
    img.src = link.dataset.photoSrc;
    // Swap only once the photo is ready, and only if the visitor is still on that name.
    img.decode().then(() => {
      if (current !== link) return;
      stage.append(img);
      img.getBoundingClientRect(); // start from transparent
      img.classList.remove("is-entering");
      setTimeout(() => { while (stage.children.length > 1 && stage.lastElementChild === img) stage.firstElementChild.remove(); }, 460);
    }).catch(() => { /* keep the photo on stage */ });
  }

  const hover = window.matchMedia("(hover: hover) and (min-width: 901px)");
  links.forEach((a) => {
    a.addEventListener("pointerenter", () => { if (hover.matches) show(a); });
    a.addEventListener("focus", () => show(a));
  });

  // Touch and narrow screens: the name crossing the reading line under the photo is the one on stage.
  let frame = 0;
  const onScroll = () => {
    if (frame || hover.matches) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = section.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const line = stage.getBoundingClientRect().bottom + 90;
      let best = links[0];
      for (const a of links) if (a.getBoundingClientRect().top <= line) best = a;
      show(best);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.__vidaPlaybill = () => window.removeEventListener("scroll", onScroll);
})();
