(() => {
  const pathname = window.location.pathname;
  const language = (document.documentElement.lang || "").toLowerCase().startsWith("en") ? "en" : "es";
  const isConsulting = /^\/(?:en\/)?consulting(?:\/|$)/.test(pathname);
  const area = isConsulting ? "consulting" : "academy";

  document.body.classList.add(isConsulting ? "consulting-site" : "academy-site");

  const localePairs = [
    ["/", "/en/"],
    ["/about/", "/en/about/"],
    ["/academy/", "/en/academy/"],
    ["/academy/programas/", "/en/academy/programs/"],
    ["/academy/campus/", "/en/academy/campuses/"],
    ["/academy/campus/heritage/", "/en/academy/campuses/heritage/"],
    ["/academy/campus/somerset/", "/en/academy/campuses/somerset/"],
    ["/academy/eventos/", "/en/academy/events/"],
    ["/academy/tienda/", "/en/store/"],
    ["/inscripcion/", "/en/enrollment/"],
    ["/blog/", "/en/blog/"],
    ["/blog/after-school/", "/en/blog/after-school/"],
    ["/blog/arte-y-aprendizaje/", "/en/blog/arts-and-learning/"],
    ["/blog/la-huella/", "/en/blog/la-huella/"],
    ["/contact/", "/en/contact/"],
    ["/la-huella/", "/en/la-huella/"],
    ["/consulting/", "/en/consulting/"],
    ["/consulting/services/", "/en/consulting/services/"],
    ["/consulting/approach/", "/en/consulting/approach/"],
    ["/consulting/about/", "/en/consulting/about/"],
    ["/consulting/la-huella/", "/en/consulting/la-huella/"],
    ["/consulting/contact/", "/en/consulting/contact/"]
  ];
  const esToEn = new Map(localePairs);
  const enToEs = new Map(localePairs.map(([es, en]) => [en, es]));
  const currentPath = pathname.endsWith("/") ? pathname : pathname + "/";
  const alternatePath = language === "en"
    ? (enToEs.get(currentPath) || "/")
    : (esToEn.get(currentPath) || "/en/");

  function localize(root) {
    root.querySelectorAll("[data-text-es]").forEach((element) => {
      element.textContent = element.getAttribute(language === "en" ? "data-text-en" : "data-text-es") || "";
    });

    root.querySelectorAll("[data-href-es][data-href-en]").forEach((element) => {
      element.setAttribute("href", element.getAttribute(language === "en" ? "data-href-en" : "data-href-es"));
    });

    root.querySelectorAll("[data-aria-es][data-aria-en]").forEach((element) => {
      element.setAttribute("aria-label", element.getAttribute(language === "en" ? "data-aria-en" : "data-aria-es"));
    });

    root.querySelectorAll("[data-language-switch]").forEach((element) => {
      const targetLanguage = element.getAttribute("data-language-switch");
      if (targetLanguage === language) {
        element.setAttribute("href", currentPath);
        element.setAttribute("aria-current", "page");
      } else {
        element.setAttribute("href", alternatePath);
        element.removeAttribute("aria-current");
      }
    });
  }

  function markCurrentNavigation(root) {
    root.querySelectorAll("[data-nav-link]").forEach((link) => {
      const match = link.getAttribute(language === "en" ? "data-match-en" : "data-match") || link.getAttribute("data-match");
      const prefix = link.hasAttribute("data-prefix");
      const active = prefix ? currentPath.startsWith(match) : currentPath === match;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  async function loadPartial(slotId, file) {
    const slot = document.getElementById(slotId);
    if (!slot) return;

    try {
      const response = await fetch(`/partials/${area}/${file}.html`, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Unable to load ${file}: HTTP ${response.status}`);
      slot.innerHTML = await response.text();
      localize(slot);
      if (file === "header") markCurrentNavigation(slot);
    } catch (error) {
      console.error("[VIDA site shell]", error);
    }
  }

  Promise.all([
    loadPartial("site-header", "header"),
    loadPartial("site-footer", "footer")
  ]);

  // Warm same-origin document navigations before the visitor clicks.
  const prefetched = new Set();
  const canPrefetch = !navigator.connection?.saveData &&
    !["slow-2g", "2g"].includes(navigator.connection?.effectiveType);

  function prefetchPage(anchor) {
    if (!canPrefetch || !(anchor instanceof HTMLAnchorElement)) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;
    let url;
    try { url = new URL(anchor.href, window.location.href); } catch { return; }
    if (url.origin !== window.location.origin) return;
    if (!/^https?:$/.test(url.protocol)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    if (url.hash && url.pathname === window.location.pathname && url.search === window.location.search) return;
    if (prefetched.has(url.href)) return;
    prefetched.add(url.href);
    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.as = "document";
    hint.href = url.href;
    hint.fetchPriority = "low";
    document.head.appendChild(hint);
  }

  document.addEventListener("pointerover", (event) => {
    const anchor = event.target.closest?.("a[href]");
    if (anchor) prefetchPage(anchor);
  }, { passive: true });
  document.addEventListener("focusin", (event) => {
    const anchor = event.target.closest?.("a[href]");
    if (anchor) prefetchPage(anchor);
  });

})();