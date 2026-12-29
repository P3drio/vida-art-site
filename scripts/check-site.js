// Site guardrails, no dependencies: `node scripts/check-site.js`. Exits 1 on any failure.
// 1. Stock photos (Pedro, 2026-12-28) are self-hosted in assets/img/stock/, never hotlinked; each one has its source page in docs/photo-plan.md, a file at least 1600 px on its long side, and alt text that never calls it VIDA.
// 2. Every page with a skip link has its #main target.
// 3. Photo placeholders are decorative and name their slot in docs/photo-plan.md.
// 4. Class cards never repeat their heading inside the image area.
// 5. No image loads from GoDaddy (img1.wsimg.com): it breaks when the domain moves.
// 6. Every local image a page uses exists, and has width, height and alt.
// 7. Heroes show a real photo, never an empty slot.
// 8. No all-caps eyebrow labels, decorative numbers or internal notes in visitor copy.
// 9. EN and ES twins have the same sections in the same order.
// 10. A page never shows the same photo twice.
// 11. Headings never skip a level.
// 16. The main landing page is Consulting, with a way to the classes; no second copy at /consulting/.
// 12. The Academy page opens on the dancers and lets a family pick a discipline from a gallery that links into Programs.
// 15. One header nav, no second utility bar; VIDA's typefaces (Fraunces, Source Sans 3).
// 13. The logo is a still image: no script or animation touches it (Pedro, 2026-12-23).
// 14. Pages that sell something end with a next step (a button in <main>).
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const SKIP = new Set([".git", ".vercel", "node_modules", "dist", "docs"]);
const plan = fs.readFileSync(path.join(ROOT, "docs/photo-plan.md"), "utf8");
const failures = [];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  const html = fs.readFileSync(file, "utf8");
  if (/images\.pexels\.com|images\.unsplash\.com|cdn\.pixabay\.com/.test(html)) failures.push(`${rel}: stock photo hotlink`);
  const usesShell = !rel.startsWith("partials") && (html.includes('id="site-header"') || html.includes('class="skip-link"'));
  if (usesShell && !/\sid="main"/.test(html)) failures.push(`${rel}: skip link has no #main target`);
  for (const m of html.matchAll(/<div class="photo-ph[^"]*"([^>]*)>/g)) {
    const attrs = m[1];
    if (!/aria-hidden="true"/.test(attrs)) failures.push(`${rel}: photo placeholder not aria-hidden`);
    const slot = attrs.match(/data-photo="([^"]+)"/);
    if (!slot) failures.push(`${rel}: photo placeholder without data-photo slot`);
    else if (!plan.includes("`" + slot[1] + "`")) failures.push(`${rel}: slot ${slot[1]} missing from docs/photo-plan.md`);
  }
  if (/wsimg\.com/.test(html)) failures.push(`${rel}: image hotlinked from GoDaddy`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const src = (m[0].match(/\ssrc="(\/[^"]+)"/) || [])[1];
    if (src && !fs.existsSync(path.join(ROOT, src))) failures.push(`${rel}: missing image ${src}`);
    if (/^\/assets\/img\/stock\//.test(src || "")) {
      const size = ["width", "height"].map((a) => +(m[0].match(new RegExp(`\\s${a}="(\\d+)"`)) || [, 0])[1]);
      if (Math.max(...size) < 1600) failures.push(`${rel}: low-resolution stock photo: ${src}`);
      if (/\salt="[^"]*VIDA/i.test(m[0])) failures.push(`${rel}: stock photo described as VIDA: ${src}`);
      if (!plan.split("\n").some((l) => l.includes("`" + path.basename(src, ".webp") + "`") && /https:\/\/(www\.pexels\.com|unsplash\.com)\//.test(l))) failures.push(`${rel}: stock photo without a source in docs/photo-plan.md: ${src}`);
    }
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0]) || !/\salt="/.test(m[0])) failures.push(`${rel}: image without width, height or alt: ${src}`);
  }
  for (const m of html.matchAll(/data-photo-src="(\/[^"]+)"/g)) if (!fs.existsSync(path.join(ROOT, m[1]))) failures.push(`${rel}: missing image ${m[1]}`);
  const shown = [...html.matchAll(/<img\b[^>]*\ssrc="(\/assets\/img\/(?:full|stock)\/[^"]+)"/g)].map((m) => m[1]);
  for (const src of new Set(shown.filter((v, i) => shown.indexOf(v) !== i))) failures.push(`${rel}: photo shown twice: ${src}`);
  if (html.includes("<main")) {
    const levels = [...html.slice(html.indexOf("<main")).matchAll(/<h([1-6])\b/g)].map((m) => +m[1]);
    levels.forEach((n, i) => { if (i && n > levels[i - 1] + 1) failures.push(`${rel}: heading jumps from h${levels[i - 1]} to h${n}`); });
  }
  if (/^(es\/)?index\.html$/.test(rel)) {
    if (!/<title>[^<]*VIDA Art Consulting/.test(html)) failures.push(`${rel}: main landing page is not Consulting`);
    if (!/<section class="page-section split-copy families">[\s\S]*?href="\/(es\/)?academy\/"/.test(html)) failures.push(`${rel}: main landing page has no way to the classes`);
  }
  if (/^(es\/)?consulting\/index\.html$/.test(rel)) failures.push(`${rel}: second copy of the main landing page`);
  if (/^(es\/)?academy\/index\.html$/.test(rel)) {
    const figs = [...html.matchAll(/<a class="fig [^"]*" href="\/(?:es\/academy\/programas|academy\/programs)\/#class-[a-z-]+"/g)];
    if (figs.length !== 6) failures.push(`${rel}: the gallery needs 6 disciplines linking to Programs, found ${figs.length}`);
    if (!/<section class="hero-dancers"/.test(html)) failures.push(`${rel}: Academy does not open on the dancers`);
  }
  if (rel.startsWith("partials") && /utility-bar/.test(html)) failures.push(`${rel}: second navigation bar`);
  if (/archivo/i.test(html)) failures.push(`${rel}: preloads a retired typeface`);
  if (/data-photo="[a-z-]*hero"/.test(html)) failures.push(`${rel}: hero without a photo`);
  if (/class="eyebrow"/.test(html)) failures.push(`${rel}: eyebrow label`);
  if (/<(?:span|i)>0\d(?: ·[^<]*)?<\/(?:span|i)>/.test(html)) failures.push(`${rel}: decorative number`);
  if (/To be published|Por publicar|prepared for VIDA|once approved by VIDA|unverified addresses|preparados? para/i.test(html)) failures.push(`${rel}: internal note in visitor copy`);
  if (/class="card-ph"[^>]*>\s*<span>/.test(html)) failures.push(`${rel}: class card repeats its title in the image area`);
}

for (const f of fs.readdirSync(path.join(ROOT, "assets")).filter((n) => n.endsWith(".js"))) if (/brand-logo|vida-logo|dancer-sprite/.test(fs.readFileSync(path.join(ROOT, "assets", f), "utf8"))) failures.push(`assets/${f}: script touches the logo`);
if (/live-logo|\.lg-|vida-perf/.test(fs.readFileSync(path.join(ROOT, "styles.css"), "utf8"))) failures.push("styles.css: animated logo styles");

if (/Archivo/.test(fs.readFileSync(path.join(ROOT, "styles.css"), "utf8"))) failures.push("styles.css: retired typeface");

if (/cobalt|#26278A|#1F4FD1/i.test(fs.readFileSync(path.join(ROOT, "styles.css"), "utf8"))) failures.push("styles.css: a blue that is not in VIDA's palette (wine, red, gold, deep teal, ivory from the logos)");

const { pairs } = require("./routes");
for (const en of ["/about/", "/academy/", "/academy/programs/", "/academy/campuses/", "/academy/events/", "/", "/consulting/services/", "/consulting/approach/", "/consulting/about/", "/consulting/la-huella/"]) {
  for (const url of pairs.find((p) => p[1] === en)) if (!/<main[\s\S]*class="btn[\s\S]*<\/main>/.test(fs.readFileSync(path.join(ROOT, url, "index.html"), "utf8"))) failures.push(`${url}: ends without a next step`);
}
const outline = (url) => {
  const main = (fs.readFileSync(path.join(ROOT, url, "index.html"), "utf8").match(/<main[\s\S]*<\/main>/) || [""])[0];
  return [...main.matchAll(/<(section|article|h1|h2|h3)\b(?:[^>]*?\sclass="([^"]*)")?/g)].map((m) => m[1] + "." + (m[2] || "")).join(" ");
};
for (const [es, en] of pairs) if (outline(es) !== outline(en)) failures.push(`${es}: sections differ from ${en}`);

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log("check-site: all checks passed");
