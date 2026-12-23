#!/usr/bin/env python3
"""Generate the shared header/footer partials for Academy and Consulting.

Run from the repo root: python3 scripts/gen-partials.py
English is the primary language (root); Spanish lives under /es/.
The build (scripts/build-static.js) resolves data-text-*/data-href-* per page.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOCIAL = (ROOT / "scripts" / "partials-social.html").read_text(encoding="utf-8").strip()


def t(es, en):
    return f'<span data-text-es="{es}" data-text-en="{en}"></span>'


def link(es_href, en_href, inner, cls="", nav=False, prefix=False, extra=""):
    attrs = []
    if cls:
        attrs.append(f'class="{cls}"')
    if nav:
        attrs.append("data-nav-link")
        attrs.append(f'data-match="{es_href}" data-match-en="{en_href}"')
        if prefix:
            attrs.append('data-prefix="true"')
    attrs.append(f'data-href-es="{es_href}" data-href-en="{en_href}" href="{en_href}"')
    if extra:
        attrs.append(extra)
    return f'<a {" ".join(attrs)}>{inner}</a>'


AREAS = {
    "academy": {
        "home": ("/es/", "/"),
        "brand": (
            '<img src="/brand/logo/vida-logo-academy-on-light.webp" width="149" height="56" '
            'alt="VIDA Art Academy" decoding="async">'
        ),
        "footer_logo": ("/brand/logo/vida-logo-academy-on-dark.webp", "VIDA Art Academy"),
        "nav_label": ("Navegación de Academy", "Academy navigation"),
        "nav": [
            ("/es/academy/programas/", "/academy/programs/", "Programas", "Programs", False),
            ("/es/academy/campus/", "/academy/campuses/", "Campus", "Campuses", True),
            ("/es/academy/eventos/", "/academy/events/", "Eventos", "Events", False),
            ("/es/academy/tienda/", "/store/", "Tienda", "Store", False),
            ("/es/about/", "/about/", "Nosotros", "About", False),
            ("/es/contact/", "/contact/", "Contacto", "Contact", False),
        ],
        "cta": ("/es/inscripcion/", "/enrollment/", "Inscríbete", "Enroll now"),
        "footer_title": ("Academy", "Academy"),
        "footer_nav": [
            ("/es/academy/", "/academy/", "VIDA Art Academy", "VIDA Art Academy"),
            ("/es/academy/programas/", "/academy/programs/", "Programas", "Programs"),
            ("/es/academy/campus/", "/academy/campuses/", "Campus", "Campuses"),
            ("/es/academy/eventos/", "/academy/events/", "Eventos", "Events"),
            ("/es/academy/tienda/", "/store/", "Tienda", "Store"),
            ("/es/inscripcion/", "/enrollment/", "Inscripción", "Enrollment"),
        ],
        "footer_more": [
            ("/es/about/", "/about/", "Nosotros", "About"),
            ("/es/blog/", "/blog/", "Blog", "Blog"),
            ("/es/la-huella/", "/la-huella/", "La Huella de España", "La Huella de España"),
            ("/es/consulting/", "/consulting/", "VIDA Art Consulting", "VIDA Art Consulting"),
            ("/es/contact/", "/contact/", "Contacto", "Contact"),
        ],
        "tagline": ("Artes, cultura y educación en Miami-Dade desde 2012.", "Arts, culture and education in Miami-Dade since 2012."),
    },
    "consulting": {
        "home": ("/es/consulting/", "/consulting/"),
        "brand": (
            '<img src="/brand/logo/vida-logo-consulting-on-light.webp" width="149" height="56" '
            'alt="VIDA Art Consulting" decoding="async">'
        ),
        "footer_logo": ("/brand/logo/vida-logo-consulting-on-dark.webp", "VIDA Art Consulting"),
        "nav_label": ("Navegación de Consulting", "Consulting navigation"),
        "nav": [
            ("/es/consulting/services/", "/consulting/services/", "Servicios", "Services", False),
            ("/es/consulting/approach/", "/consulting/approach/", "Enfoque", "Approach", False),
            ("/es/consulting/about/", "/consulting/about/", "Nosotros", "About", False),
            ("/es/consulting/la-huella/", "/consulting/la-huella/", "La Huella", "La Huella", False),
            ("/es/consulting/contact/", "/consulting/contact/", "Contacto", "Contact", False),
        ],
        "cta": ("/es/consulting/contact/", "/consulting/contact/", "Solicitar servicios", "Request services"),
        "footer_title": ("Consulting", "Consulting"),
        "footer_nav": [
            ("/es/consulting/", "/consulting/", "VIDA Art Consulting", "VIDA Art Consulting"),
            ("/es/consulting/services/", "/consulting/services/", "Servicios", "Services"),
            ("/es/consulting/approach/", "/consulting/approach/", "Enfoque", "Approach"),
            ("/es/consulting/about/", "/consulting/about/", "Nosotros", "About"),
            ("/es/consulting/la-huella/", "/consulting/la-huella/", "La Huella de España", "La Huella de España"),
            ("/es/consulting/contact/", "/consulting/contact/", "Contacto", "Contact"),
        ],
        "footer_more": [
            ("/es/academy/", "/academy/", "VIDA Art Academy", "VIDA Art Academy"),
            ("/es/academy/programas/", "/academy/programs/", "Programas", "Programs"),
            ("/es/blog/", "/blog/", "Blog", "Blog"),
            ("/es/", "/", "Inicio VIDA Art", "VIDA Art home"),
        ],
        "tagline": ("Estrategia educativa y artes para escuelas e instituciones.", "Education strategy and the arts for schools and institutions."),
    },
}


# Consulting is reached by email and WhatsApp only (no phone line, no forms).
UTILITY_CONTACT = {
    "academy": '<a class="utility-phone" href="tel:+17867680422">(786) 768-0422</a>',
    "consulting": '<a class="utility-phone" href="https://wa.me/17867680422" target="_blank" rel="noopener">WhatsApp (786) 768-0422</a>',
}
FOOTER_CONTACT = {
    "academy": '<a class="tel" href="tel:+17867680422">+1&nbsp;(786)&nbsp;768-0422</a>',
    "consulting": '<a href="https://wa.me/17867680422" target="_blank" rel="noopener">WhatsApp +1&nbsp;(786)&nbsp;768-0422</a>',
}


def header(area):
    a = AREAS[area]
    switch = [
        link("/es/academy/", "/academy/", "VIDA Art Academy", cls="is-active" if area == "academy" else "",
             extra='aria-current="true"' if area == "academy" else ""),
        link("/es/consulting/", "/consulting/", "VIDA Art Consulting", cls="is-active" if area == "consulting" else "",
             extra='aria-current="true"' if area == "consulting" else ""),
    ]
    nav = "\n".join(
        link(es, en, t(tes, ten), nav=True, prefix=pre) for es, en, tes, ten, pre in a["nav"]
    )
    cta_es, cta_en, cta_tes, cta_ten = a["cta"]
    return f"""<a class="skip-link" href="#main">{t("Saltar al contenido", "Skip to content")}</a>
<nav class="utility-bar {area}-utility" data-aria-es="Áreas de VIDA, teléfono e idioma" data-aria-en="VIDA areas, phone and language">
<div class="utility-inner">
<div class="identity-switch" role="group" data-aria-es="Elige un área de VIDA" data-aria-en="Choose a VIDA area">
{switch[0]}
{switch[1]}
</div>
<div class="utility-meta">
{UTILITY_CONTACT[area]}
<div class="lang-toggle" role="group" aria-label="Language / Idioma">
<a data-language-switch="en" href="/" lang="en">EN</a><a data-language-switch="es" href="/es/" lang="es">ES</a>
</div>
</div>
</div>
</nav>
<header class="header {area}-header" data-site-header>
<div class="header-inner">
{link(a["home"][0], a["home"][1], a["brand"], cls="brand-logo brand-" + area)}
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-{area}" data-aria-es="Menú" data-aria-en="Menu"><span class="nav-toggle-bars" aria-hidden="true"></span><span class="nav-toggle-label">{t("Menú", "Menu")}</span></button>
<div class="header-panel" id="site-nav-{area}">
<nav class="main-nav" data-aria-es="{a["nav_label"][0]}" data-aria-en="{a["nav_label"][1]}">
{nav}
</nav>
{link(cta_es, cta_en, t(cta_tes, cta_ten), cls="btn btn-primary btn-sm header-cta")}
</div>
</div>
</header>
<script src="/assets/nav.js" defer></script>
<script src="/assets/reveal.js" defer></script>
<script src="/assets/lines.js" defer></script>
<script src="/assets/fx.js" defer></script>
"""


def footer(area):
    a = AREAS[area]
    nav = "\n".join(link(es, en, t(tes, ten)) for es, en, tes, ten in a["footer_nav"])
    more = "\n".join(link(es, en, t(tes, ten)) for es, en, tes, ten in a["footer_more"])
    logo_src, logo_alt = a["footer_logo"]
    footer_logo = f'<img src="{logo_src}" width="149" height="56" alt="{logo_alt}" loading="lazy" decoding="async">'
    return f"""<footer class="site-footer {area}-footer">
<div class="footer-inner">
<div class="footer-brand-info">
{link(a["home"][0], a["home"][1], footer_logo, cls="footer-logo")}
<p class="footer-tagline">{t(a["tagline"][0], a["tagline"][1])}</p>
<p class="footer-region">Miami-Dade County, Florida</p>
</div>
<nav class="footer-col" data-aria-es="Páginas de {a["footer_title"][0]}" data-aria-en="{a["footer_title"][1]} pages">
<h2 class="footer-heading">{a["footer_title"][1]}</h2>
{nav}
</nav>
<nav class="footer-col" data-aria-es="Más de VIDA" data-aria-en="More from VIDA">
<h2 class="footer-heading">{t("Más de VIDA", "More from VIDA")}</h2>
{more}
</nav>
<div class="footer-col footer-contact">
<h2 class="footer-heading">{t("Contacto", "Contact")}</h2>
<a href="mailto:vidaartacademy@gmail.com">vidaartacademy@gmail.com</a>
{FOOTER_CONTACT[area]}
</div>
</div>
<div class="footer-bottom">
<span>© 2026 VIDA Art</span>
<span>{t("Arte con propósito. Cultura con raíces.", "Art with purpose. Culture with roots.")}</span>
<span class="footer-lang"><a data-language-switch="en" href="/" lang="en">English</a><a data-language-switch="es" href="/es/" lang="es">Español</a></span>
</div>
<nav class="ft-social" data-aria-es="Síguenos" data-aria-en="Follow VIDA">{SOCIAL}</nav>
</footer>
"""


for area in AREAS:
    out = ROOT / "partials" / area
    out.mkdir(parents=True, exist_ok=True)
    (out / "header.html").write_text(header(area), encoding="utf-8")
    (out / "footer.html").write_text(footer(area), encoding="utf-8")
    print("wrote", out)
