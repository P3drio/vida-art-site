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

  // Render the shared header synchronously to avoid a blank header during navigation.
  const headerTemplates = {
    academy: "<header class=\"header academy-header\">\n<a class=\"brand-logo\" data-href-es=\"/\" data-href-en=\"/en/\" href=\"/\"><img src=\"/brand/logo/vida-logo-header-on-light-1200x300.png\" alt=\"VIDA Art\"></a>\n<div class=\"header-main\">\n<div class=\"identity-switch\" role=\"group\" data-aria-es=\"Elige un área de VIDA\" data-aria-en=\"Choose a VIDA area\">\n<a class=\"is-active\" data-href-es=\"/academy/\" data-href-en=\"/en/academy/\" href=\"/academy/\" aria-current=\"true\">VIDA Art Academy</a>\n<a data-href-es=\"/consulting/\" data-href-en=\"/en/consulting/\" href=\"/consulting/\">VIDA Art Consulting</a>\n</div>\n<nav class=\"main-nav\" data-aria-es=\"Navegación de Academy\" data-aria-en=\"Academy navigation\">\n<a data-nav-link data-match=\"/\" data-match-en=\"/en/\" data-href-es=\"/\" data-href-en=\"/en/\" href=\"/\"><span data-text-es=\"Inicio\" data-text-en=\"Home\"></span></a>\n<a data-nav-link data-match=\"/academy/programas/\" data-match-en=\"/en/academy/programs/\" data-href-es=\"/academy/programas/\" data-href-en=\"/en/academy/programs/\" href=\"/academy/programas/\"><span data-text-es=\"Programas\" data-text-en=\"Programs\"></span></a>\n<a data-nav-link data-match=\"/academy/campus/\" data-match-en=\"/en/academy/campuses/\" data-prefix=\"true\" data-href-es=\"/academy/campus/\" data-href-en=\"/en/academy/campuses/\" href=\"/academy/campus/\"><span data-text-es=\"Campus\" data-text-en=\"Campuses\"></span></a>\n<a data-nav-link data-match=\"/academy/eventos/\" data-match-en=\"/en/academy/events/\" data-href-es=\"/academy/eventos/\" data-href-en=\"/en/academy/events/\" href=\"/academy/eventos/\"><span data-text-es=\"Eventos\" data-text-en=\"Events\"></span></a>\n<a data-nav-link data-match=\"/academy/tienda/\" data-match-en=\"/en/store/\" data-href-es=\"/academy/tienda/\" data-href-en=\"/en/store/\" href=\"/academy/tienda/\"><span data-text-es=\"Tienda\" data-text-en=\"Store\"></span></a>\n<a data-nav-link data-match=\"/about/\" data-match-en=\"/en/about/\" data-href-es=\"/about/\" data-href-en=\"/en/about/\" href=\"/about/\"><span data-text-es=\"Nosotros\" data-text-en=\"About us\"></span></a>\n<a data-nav-link data-match=\"/blog/\" data-match-en=\"/en/blog/\" data-prefix=\"true\" data-href-es=\"/blog/\" data-href-en=\"/en/blog/\" href=\"/blog/\"><span data-text-es=\"Blog\" data-text-en=\"Blog\"></span></a>\n<a data-nav-link data-match=\"/contact/\" data-match-en=\"/en/contact/\" data-href-es=\"/contact/\" data-href-en=\"/en/contact/\" href=\"/contact/\"><span data-text-es=\"Contacto\" data-text-en=\"Contact\"></span></a>\n<a class=\"nav-enroll\" data-nav-link data-match=\"/inscripcion/\" data-match-en=\"/en/enrollment/\" data-href-es=\"/inscripcion/\" data-href-en=\"/en/enrollment/\" href=\"/inscripcion/\"><span data-text-es=\"Inscripción\" data-text-en=\"Enrollment\"></span></a>\n</nav>\n</div>\n<div class=\"head-cta\">\n<div class=\"lang-toggle\" role=\"group\" aria-label=\"Idioma / Language\">\n<a data-language-switch=\"es\" href=\"/\">ES</a><a data-language-switch=\"en\" href=\"/en/\">EN</a>\n</div>\n<a class=\"btn dark sm\" data-href-es=\"/inscripcion/\" data-href-en=\"/en/enrollment/\" href=\"/inscripcion/\"><span data-text-es=\"Inscríbete\" data-text-en=\"Enroll\"></span></a>\n</div>\n</header>",
    consulting: "<header class=\"header consulting-header\">\n<a class=\"brand-logo\" data-href-es=\"/\" data-href-en=\"/en/\" href=\"/\"><img src=\"/brand/logo/vida-logo-header-on-light-1200x300.png\" alt=\"VIDA Art\"></a>\n<div class=\"header-main\">\n<div class=\"identity-switch\" role=\"group\" data-aria-es=\"Seleccionar sección de VIDA\" data-aria-en=\"Choose a VIDA section\">\n<a data-href-es=\"/academy/\" data-href-en=\"/en/academy/\" href=\"/academy/\">VIDA Academy</a>\n<a class=\"is-active\" data-href-es=\"/consulting/\" data-href-en=\"/en/consulting/\" href=\"/consulting/\" aria-current=\"true\">VIDA Consulting</a>\n</div>\n<nav class=\"main-nav\" data-aria-es=\"Navegación de Consulting\" data-aria-en=\"Consulting navigation\">\n<a data-nav-link data-match=\"/consulting/\" data-match-en=\"/en/consulting/\" data-href-es=\"/consulting/\" data-href-en=\"/en/consulting/\" href=\"/consulting/\"><span data-text-es=\"Inicio\" data-text-en=\"Overview\"></span></a>\n<a data-nav-link data-match=\"/consulting/services/\" data-match-en=\"/en/consulting/services/\" data-href-es=\"/consulting/services/\" data-href-en=\"/en/consulting/services/\" href=\"/consulting/services/\"><span data-text-es=\"Servicios\" data-text-en=\"Services\"></span></a>\n<a data-nav-link data-match=\"/consulting/approach/\" data-match-en=\"/en/consulting/approach/\" data-href-es=\"/consulting/approach/\" data-href-en=\"/en/consulting/approach/\" href=\"/consulting/approach/\"><span data-text-es=\"Enfoque\" data-text-en=\"Approach\"></span></a>\n<a data-nav-link data-match=\"/consulting/about/\" data-match-en=\"/en/consulting/about/\" data-href-es=\"/consulting/about/\" data-href-en=\"/en/consulting/about/\" href=\"/consulting/about/\"><span data-text-es=\"Nosotros\" data-text-en=\"About us\"></span></a>\n<a data-nav-link data-match=\"/consulting/contact/\" data-match-en=\"/en/consulting/contact/\" data-href-es=\"/consulting/contact/\" data-href-en=\"/en/consulting/contact/\" href=\"/consulting/contact/\"><span data-text-es=\"Contacto\" data-text-en=\"Contact\"></span></a>\n</nav>\n</div>\n<div class=\"head-cta\">\n<div class=\"lang-toggle\" role=\"group\" aria-label=\"Idioma / Language\">\n<a data-language-switch=\"es\" href=\"/consulting/\">ES</a><a data-language-switch=\"en\" href=\"/en/consulting/\">EN</a>\n</div>\n<a class=\"btn dark sm\" data-href-es=\"/consulting/contact/\" data-href-en=\"/en/consulting/contact/\" href=\"/consulting/contact/\"><span data-text-es=\"Solicitar servicios\" data-text-en=\"Request services\"></span></a>\n</div>\n</header>"
  };
  const headerSlot = document.getElementById('site-header');
  if (headerSlot) {
    headerSlot.innerHTML = headerTemplates[area];
    localize(headerSlot);
    markCurrentNavigation(headerSlot);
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