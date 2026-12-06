(() => {
  "use strict";

  // Pointer light and ambient lean. Fine pointers only; nothing runs when the
  // visitor prefers reduced motion. Writes CSS custom properties, styles do the rest.
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || calm) return;

  const cards = ".path-card,.tile,.service-card,.class-card,.blog-card,.partner-models>article,.enroll-steps article,.programs>article,.campus-cards>article";
  let frame = 0;
  let pending = null;

  document.addEventListener("pointermove", (event) => {
    pending = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const e = pending;
      const card = e.target instanceof Element ? e.target.closest(cards) : null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      }
      const hero = e.target instanceof Element ? e.target.closest(".hero,.page-hero,.enroll-hero") : null;
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", (((e.clientX - r.left) / r.width) - 0.5).toFixed(3));
        hero.style.setProperty("--py", (((e.clientY - r.top) / r.height) - 0.5).toFixed(3));
      }
    });
  }, { passive: true });
})();
