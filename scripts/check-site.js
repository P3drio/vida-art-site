// Site guardrails, no dependencies: `node scripts/check-site.js`. Exits 1 on any failure.
// 1. No stock-photo hotlinks (Pexels): VIDA's own photos replace them (docs/photo-plan.md).
// 2. Every page with a skip link has its #main target.
// 3. Photo placeholders are decorative and name their slot in docs/photo-plan.md.
// 4. Class cards never repeat their heading inside the image area.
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
  if (/images\.pexels\.com/.test(html)) failures.push(`${rel}: Pexels hotlink`);
  const usesShell = !rel.startsWith("partials") && (html.includes('id="site-header"') || html.includes('class="skip-link"'));
  if (usesShell && !/\sid="main"/.test(html)) failures.push(`${rel}: skip link has no #main target`);
  for (const m of html.matchAll(/<div class="photo-ph[^"]*"([^>]*)>/g)) {
    const attrs = m[1];
    if (!/aria-hidden="true"/.test(attrs)) failures.push(`${rel}: photo placeholder not aria-hidden`);
    const slot = attrs.match(/data-photo="([^"]+)"/);
    if (!slot) failures.push(`${rel}: photo placeholder without data-photo slot`);
    else if (!plan.includes("`" + slot[1] + "`")) failures.push(`${rel}: slot ${slot[1]} missing from docs/photo-plan.md`);
  }
  if (/class="card-ph"[^>]*>\s*<span>/.test(html)) failures.push(`${rel}: class card repeats its title in the image area`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log("check-site: all checks passed");
