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

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function localizePartial(html, language, currentPath, alternatePath) {
  let output = html;
  const textAttr = language === "en" ? "data-text-en" : "data-text-es";
  const hrefAttr = language === "en" ? "data-href-en" : "data-href-es";
  const ariaAttr = language === "en" ? "data-aria-en" : "data-aria-es";

  output = output.replace(/<([a-z][a-z0-9-]*)([^>]*?)data-text-(?:es|en)="([^"]*)"([^>]*)>/gi, (tag, name, before, es, after) => {
    const match = tag.match(/data-text-es="([^"]*)"/i);
    const english = tag.match(/data-text-en="([^"]*)"/i);
    const value = language === "en" ? (english?.[1] || "") : (match?.[1] || "");
    return tag;
  });

  output = output.replace(/(<[^>]+)data-href-es="([^"]*)"([^>]*?)data-href-en="([^"]*)"([^>]*>)/g, (tag, a, es, b, en, c) => {
    return (a + b + c).replace(/\sdata-href-(?:es|en)="[^"]*"/g, "") .replace(/>$/, ' href="' + (language === "en" ? en : es) + '">');
  });

  output = output.replace(/(<[^>]+)data-aria-es="([^"]*)"([^>]*?)data-aria-en="([^"]*)"([^>]*>)/g, (tag, a, es, b, en, c) => {
    return (a + b + c).replace(/\sdata-aria-(?:es|en)="[^"]*"/g, "") .replace(/>$/, ' aria-label="' + (language === "en" ? en : es) + '">');
  });

  output = output.replace(/<([a-z][a-z0-9-]*)([^>]*?)data-text-es="([^"]*)"([^>]*?)data-text-en="([^"]*)"([^>]*)>([\s\S]*?)<\/\1>/gi,
    (full, tag, a, es, b, en, c, inner) => '<' + tag + a + b + c + '>' + (language === "en" ? en : es) + '</' + tag + '>');
  output = output.replace(/\sdata-text-(?:es|en)="[^"]*"/g, "");
  output = output.replace(/\sdata-href-(?:es|en)="[^"]*"/g, "");
  output = output.replace(/\sdata-aria-(?:es|en)="[^"]*"/g, "");

  output = output.replace(/(<a\b[^>]*data-language-switch="es"[^>]*?)href="[^"]*"/, '$1href="' + (language === "es" ? currentPath : alternatePath) + '"' + (language === "es" ? ' aria-current="page"' : ""));
  output = output.replace(/(<a\b[^>]*data-language-switch="en"[^>]*?)href="[^"]*"/, '$1href="' + (language === "en" ? currentPath : alternatePath) + '"' + (language === "en" ? ' aria-current="page"' : ""));
  output = output.replace(/\sdata-language-switch="[^"]*"/g, "");

  output = output.replace(/(<a\b[^>]*data-nav-link[^>]*?)data-match="([^"]*)"([^>]*?)data-match-en="([^"]*)"([^>]*)(>)/g,
    (full, a, es, b, en, c, end) => {
      const match = language === "en" ? en : es;
      const active = c.includes("data-prefix") ? currentPath.startsWith(match) : currentPath === match;
      return a + b + c.replace(/\sdata-prefix="true"/, "") + (active ? ' aria-current="page"' : "") + end;
    });
  output = output.replace(/\sdata-nav-link/g, "").replace(/\sdata-match(?:-en)?="[^"]*"/g, "");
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

const pages = findHtml(OUT);
let rendered = 0;
for (const file of pages) {
  let html = fs.readFileSync(file, "utf8");
  if (!html.includes('id="site-header"') && !html.includes('id="site-footer"')) continue;

  const relative = path.relative(OUT, file).split(path.sep).join("/");
  const language = /^(en\/|en$)/.test(relative) ? "en" : "es";
  const consulting = /^(en\/)?consulting\//.test(relative);
  const area = consulting ? "consulting" : "academy";
  let route = "/" + relative.replace(/index\.html$/, "");
  if (route === "//") route = "/";
  if (!route.endsWith("/")) route += "/";

  const pairs = [
    ["/", "/en/"], ["/about/", "/en/about/"], ["/academy/", "/en/academy/"],
    ["/academy/programas/", "/en/academy/programs/"], ["/academy/campus/", "/en/academy/campuses/"],
    ["/academy/campus/heritage/", "/en/academy/campuses/heritage/"], ["/academy/campus/somerset/", "/en/academy/campuses/somerset/"],
    ["/academy/eventos/", "/en/academy/events/"], ["/academy/tienda/", "/en/store/"],
    ["/inscripcion/", "/en/enrollment/"], ["/blog/", "/en/blog/"], ["/blog/after-school/", "/en/blog/after-school/"],
    ["/blog/arte-y-aprendizaje/", "/en/blog/arts-and-learning/"], ["/blog/la-huella/", "/en/blog/la-huella/"],
    ["/contact/", "/en/contact/"], ["/la-huella/", "/en/la-huella/"], ["/consulting/", "/en/consulting/"],
    ["/consulting/services/", "/en/consulting/services/"], ["/consulting/approach/", "/en/consulting/approach/"],
    ["/consulting/about/", "/en/consulting/about/"], ["/consulting/la-huella/", "/en/consulting/la-huella/"],
    ["/consulting/contact/", "/en/consulting/contact/"]
  ];
  const pair = pairs.find(([es, en]) => (language === "en" ? en : es) === route);
  const alternate = pair ? (language === "en" ? pair[0] : pair[1]) : (language === "en" ? "/" : "/en/");

  const header = localizePartial(fs.readFileSync(path.join(ROOT, "partials", area, "header.html"), "utf8"), language, route, alternate);
  const footer = localizePartial(fs.readFileSync(path.join(ROOT, "partials", area, "footer.html"), "utf8"), language, route, alternate);
  html = html.replace(/<div id="site-header"><\/div>/, header);
  html = html.replace(/<div id="site-footer"><\/div>/, footer);
  html = html.replace(/\s*<script src="\/assets\/site-shell\.js" defer><\/script>/g, "");
  html = html.replace(/<body([^>]*)>/, (tag, attrs) => '<body' + attrs + (attrs.includes(consulting ? "consulting-site" : "academy-site") ? "" : ' class="' + (consulting ? "consulting-site" : "academy-site") + '"') + '>');
  fs.writeFileSync(file, html);
  rendered++;
}
console.log("Built " + rendered + " pages with pre-rendered shared header and footer.");
