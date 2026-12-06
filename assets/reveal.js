(() => {
  "use strict";

  // One restrained reveal for every page. Content is visible without JS,
  // nothing above the fold is hidden, and reduced-motion users see no motion.
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const main = document.querySelector("main");
  if (!main) return;

  const selector = [
    ":scope > section:not(:first-child) .section-head",
    ":scope > section:not(:first-child) .section-heading",
    ":scope > section:not(:first-child) .vc-head",
    ":scope > section.split-copy:not(:first-child) > div",
    ":scope > section.feature-row > div",
    ":scope > section.cta-panel > *",
    ".tile", ".service-card", ".path-card", ".class-card", ".blog-card",
    ".programs > article", ".campus-cards > article", ".program-list > article",
    ".service-long > article", ".partner-models > article", ".enroll-steps > article",
    ".founder", ".manifesto-grid", ".consulting-copy", ".consulting-photo"
  ].join(",");

  const fold = window.innerHeight * 0.92;
  const targets = Array.from(main.querySelectorAll(selector))
    .filter((el) => el.getBoundingClientRect().top > fold);
  if (!targets.length) return;

  targets.forEach((el) => {
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
    const index = Math.max(0, siblings.indexOf(el));
    el.style.setProperty("--reveal-delay", Math.min(index, 4) * 70 + "ms");
    el.setAttribute("data-reveal", "");
  });
  document.documentElement.classList.add("reveal-ready");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });

  targets.forEach((el) => observer.observe(el));
})();
