const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const OUT = path.join(ROOT, "dist");
const SKIP = new Set([".git", ".vercel", "node_modules", "dist"]);

function copyTree(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) copyTree(from, to);
    else fs.copyFileSync(from, to);
  }
}

function localizePartial(html, language, currentPath, alternatePath) {
  let output = html;

  output = output.replace(/<([a-z][a-z0-9-]*)([^>]*)>([^<]*)<\/\1>/gi, (full, tag, attrs, inner) => {
    const es = attrs.match(/\sdata-text-es="([^"]*)"/);
    const en = attrs.match(/\sdata-text-en="([^"]*)"/);
    if (!es && !en) return full;
    const text = language === "en" ? (en?.[1] || es?.[1] || "") : (es?.[1] || en?.[1] || "");
    return "<" + tag + attrs.replace(/\sdata-text-(?:es|en)="[^"]*"/g, "") + ">" + text + "</" + tag + ">";
  });

  output = output.replace(/<([a-z][a-z0-9-]*)([^>]*)>/gi, (full, tag, attrs) => {
    let next = attrs;
    const esHref = next.match(/\sdata-href-es="([^"]*)"/);
    const enHref = next.match(/\sdata-href-en="([^"]*)"/);
    if (esHref || enHref) {
      const href = language === "en" ? (enHref?.[1] || esHref[1]) : (esHref?.[1] || enHref[1]);
      if (/\shref="[^"]*"/.test(next)) next = next.replace(/\shref="[^"]*"/, ' href="' + href + '"');
      else next += ' href="' + href + '"';
    }
    next = next.replace(/\sdata-href-(?:es|en)="[^"]*"/g, "");

    const esAria = next.match(/\sdata-aria-es="([^"]*)"/);
    const enAria = next.match(/\sdata-aria-en="([^"]*)"/);
    if (esAria || enAria) {
      const label = language === "en" ? (enAria?.[1] || esAria[1]) : (esAria?.[1] || enAria[1]);
      if (/\saria-label="[^"]*"/.test(next)) next = next.replace(/\saria-label="[^"]*"/, ' aria-label="' + label + '"');
      else next += ' aria-label="' + label + '"';
    }
    next = next.replace(/\sdata-aria-(?:es|en)="[^"]*"/g, "");

    const langSwitch = next.match(/\sdata-language-switch="(es|en)"/);
    if (langSwitch) {
      const selected = langSwitch[1] === language;
      const href = selected ? currentPath : alternatePath;
      if (/\shref="[^"]*"/.test(next)) next = next.replace(/\shref="[^"]*"/, ' href="' + href + '"');
      if (selected && !/\saria-current=/.test(next)) next += ' aria-current="page"';
      if (!selected) next = next.replace(/\saria-current="page"/, "");
    }

    const navLink = /\sdata-nav-link/.test(next);
    const matchEs = next.match(/\sdata-match="([^"]*)"/);
    const matchEn = next.match(/\sdata-match-en="([^"]*)"/);
    if (navLink && (matchEs || matchEn)) {
      const match = language === "en" ? (matchEn?.[1] || matchEs[1]) : (matchEs?.[1] || matchEn[1]);
      const prefix = /\sdata-prefix="true"/.test(next);
      const active = prefix ? currentPath.startsWith(match) : currentPath === match;
      next = next.replace(/\saria-current="page"/g, "");
      if (active) next += ' aria-current="page"';
    }
    next = next.replace(/\sdata-language-switch="[^"]*"/g, "")
      .replace(/\sdata-nav-link/g, "")
      .replace(/\sdata-match(?:-en)?="[^"]*"/g, "")
      .replace(/\sdata-prefix="true"/g, "");
    return "<" + tag + next + ">";
  });
  return output;
}

function findHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findHtml(full, list);
    else if (entry.isFile() && entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

fs.rmSync(OUT, { recursive: true, force: true });
copyTree(ROOT, OUT);

// [Spanish, English]. English is the primary language at the root; Spanish lives under /es/.
const pairs = [
  ["/es/", "/"], ["/es/about/", "/about/"], ["/es/academy/", "/academy/"],
  ["/es/academy/programas/", "/academy/programs/"], ["/es/academy/campus/", "/academy/campuses/"],
  ["/es/academy/campus/heritage/", "/academy/campuses/heritage/"], ["/es/academy/campus/somerset/", "/academy/campuses/somerset/"],
  ["/es/academy/eventos/", "/academy/events/"], ["/es/academy/tienda/", "/store/"],
  ["/es/inscripcion/", "/enrollment/"], ["/es/blog/", "/blog/"], ["/es/blog/after-school/", "/blog/after-school/"],
  ["/es/blog/arte-y-aprendizaje/", "/blog/arts-and-learning/"], ["/es/blog/la-huella/", "/blog/la-huella/"],
  ["/es/contact/", "/contact/"], ["/es/la-huella/", "/la-huella/"], ["/es/consulting/", "/consulting/"],
  ["/es/consulting/services/", "/consulting/services/"], ["/es/consulting/approach/", "/consulting/approach/"],
  ["/es/consulting/about/", "/consulting/about/"], ["/es/consulting/la-huella/", "/consulting/la-huella/"],
  ["/es/consulting/contact/", "/consulting/contact/"]
];

const SITE = "https://vida-art-site.vercel.app";
// Consulting's own domain: set CONSULTING_ORIGIN (e.g. in Vercel env) once it is live.
const CONSULTING_ORIGIN = (process.env.CONSULTING_ORIGIN || SITE).replace(/\/$/, "");

function headTags(language, route, alternate, html, origin) {
  const SITE = origin;
  const es = language === "es" ? route : alternate;
  const en = language === "en" ? route : alternate;
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "VIDA Art";
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const image = SITE + "/brand/logo/vida-logo-2048.png";
  return [
    '<meta name="theme-color" content="#FBF4E9">',
    '<link rel="canonical" href="' + SITE + route + '">',
    '<link rel="alternate" hreflang="en" href="' + SITE + en + '">',
    '<link rel="alternate" hreflang="es" href="' + SITE + es + '">',
    '<link rel="alternate" hreflang="x-default" href="' + SITE + en + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="VIDA Art">',
    '<meta property="og:locale" content="' + (language === "es" ? "es_US" : "en_US") + '">',
    '<meta property="og:title" content="' + title + '">',
    description ? '<meta property="og:description" content="' + description + '">' : "",
    '<meta property="og:url" content="' + SITE + route + '">',
    '<meta property="og:image" content="' + image + '">',
    '<meta name="twitter:card" content="summary_large_image">'
  ].filter(Boolean).join("");
}

let rendered = 0;
for (const file of findHtml(OUT)) {
  let html = fs.readFileSync(file, "utf8");
  if (!html.includes('id="site-header"') && !html.includes('id="site-footer"')) continue;

  const relative = path.relative(OUT, file).split(path.sep).join("/");
  const language = relative.startsWith("es/") ? "es" : "en";
  const consulting = /^(es\/)?consulting\//.test(relative);
  const area = consulting ? "consulting" : "academy";
  let route = "/" + relative.replace(/index\.html$/, "");
  if (!route.endsWith("/")) route += "/";
  const pair = pairs.find(([es, en]) => (language === "en" ? en : es) === route);
  const alternate = pair ? (language === "en" ? pair[0] : pair[1]) : (language === "en" ? "/es/" : "/");

  const header = localizePartial(fs.readFileSync(path.join(ROOT, "partials", area, "header.html"), "utf8"), language, route, alternate);
  const footer = localizePartial(fs.readFileSync(path.join(ROOT, "partials", area, "footer.html"), "utf8"), language, route, alternate);
  html = html.replace(/<div id="site-header"><\/div>/, header);
  html = html.replace(/<div id="site-footer"><\/div>/, footer);
  html = html.replace(/\s*<script src="\/assets\/site-shell\.js" defer><\/script>/g, "");
  html = html.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "");
  if (!html.includes('rel="canonical"')) html = html.replace("</head>", headTags(language, route, alternate, html, consulting ? CONSULTING_ORIGIN : SITE) + "</head>");
  html = html.replace(/<body([^>]*)>/, (full, attrs) => {
    const className = consulting ? "consulting-site" : "academy-site";
    if (/\sclass="[^"]*"/.test(attrs)) {
      attrs = attrs.replace(/\sclass="([^"]*)"/, (match, classes) => ' class="' + (classes.split(/\s+/).includes(className) ? classes : classes + " " + className) + '"');
    } else attrs += ' class="' + className + '"';
    return "<body" + attrs + ">";
  });
  fs.writeFileSync(file, html);
  rendered++;
}
console.log("Built " + rendered + " HTML pages with shared header and footer rendered at build time.");
