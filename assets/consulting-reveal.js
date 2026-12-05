(() => {
  const body = document.body;
  const main = body?.classList.contains("consulting-site")
    ? body.querySelector("main.multi-page")
    : null;

  if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const targets = new Set([
    ...main.querySelectorAll(":scope > .page-hero > :not(.dancer)"),
    ...main.querySelectorAll(":scope > section:not(.page-hero)"),
    ...main.querySelectorAll(".service-grid > .service-card"),
    ...main.querySelectorAll(".tile-grid > .tile"),
    ...main.querySelectorAll(".service-long > article"),
    ...main.querySelectorAll(".contact-layout > .tile"),
    ...main.querySelectorAll(".founder")
  ]);

  if (!targets.size) {
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-revealed");
      activeObserver.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.12
  });

  targets.forEach((element) => {
    const siblings = Array.from(element.parentElement?.children ?? []);
    const index = Math.max(0, siblings.indexOf(element));
    const delay = Math.min(index, 4) * 65;

    element.setAttribute("data-consulting-reveal", "");
    element.style.setProperty("--consulting-reveal-delay", delay + "ms");
  });

  body.classList.add("consulting-reveal-ready");
  targets.forEach((element) => observer.observe(element));
})();
