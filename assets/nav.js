(() => {
  "use strict";

  const dropdowns = Array.from(
    document.querySelectorAll(".main-nav .nav-dropdown")
  );

  if (!dropdowns.length) return;

  const isMobile = () => window.matchMedia("(max-width: 680px)").matches;

  const syncDropdown = (details) => {
    const summary = details.querySelector("summary");
    const menu = details.querySelector(".nav-menu");

    if (!summary || !menu) return;

    summary.setAttribute("aria-expanded", String(details.open));

    if (details.open && isMobile()) {
      const bounds = summary.getBoundingClientRect();
      const safeTop = Math.max(16, Math.min(bounds.bottom + 12, window.innerHeight - 180));
      menu.style.setProperty("--nav-menu-top", safeTop + "px");
    } else {
      menu.style.removeProperty("--nav-menu-top");
    }
  };

  dropdowns.forEach((details) => {
    const summary = details.querySelector("summary");
    const menu = details.querySelector(".nav-menu");

    syncDropdown(details);

    details.addEventListener("toggle", () => {
      if (details.open) {
        dropdowns.forEach((other) => {
          if (other !== details && other.open) {
            other.open = false;
            syncDropdown(other);
          }
        });
      }
      syncDropdown(details);
    });

    if (menu) {
      menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          details.open = false;
          syncDropdown(details);
        }
      });
    }

    window.addEventListener("resize", () => {
      if (details.open) syncDropdown(details);
    });

    if (summary) {
      summary.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && details.open) {
          details.open = false;
          syncDropdown(details);
          summary.focus();
        }
      });
    }
  });

  document.addEventListener("click", (event) => {
    dropdowns.forEach((details) => {
      if (details.open && !details.contains(event.target)) {
        details.open = false;
        syncDropdown(details);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const openDropdown = dropdowns.find((details) => details.open);
    if (!openDropdown) return;

    const summary = openDropdown.querySelector("summary");
    openDropdown.open = false;
    syncDropdown(openDropdown);
    if (summary) summary.focus();
  });
})();
