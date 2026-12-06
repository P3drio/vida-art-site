(() => {
  "use strict";

  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const toggle = header.querySelector(".nav-toggle");
  const panel = toggle && document.getElementById(toggle.getAttribute("aria-controls"));
  const compact = window.matchMedia("(max-width: 960px)");

  function setOpen(open, { returnFocus = false } = {}) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("nav-open", open);
    if (open) {
      const first = panel.querySelector("a[href]");
      if (first) first.focus({ preventScroll: true });
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        setOpen(false, { returnFocus: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (!header.classList.contains("is-open")) return;
      if (!header.contains(event.target)) setOpen(false);
    });

    panel.addEventListener("click", (event) => {
      if (event.target.closest("a[href]")) setOpen(false);
    });

    compact.addEventListener("change", (event) => {
      if (!event.matches) setOpen(false);
    });
  }

  // Header gains a hairline shadow once the page scrolls under it.
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.className = "header-sentinel";
  header.before(sentinel);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      header.classList.toggle("is-scrolled", !entry.isIntersecting);
    }).observe(sentinel);
  }
})();
