// Checks that every old GoDaddy URL in docs/launch/old-urls.txt has a permanent
// redirect (or still exists at the same path) in vercel.json and that the destination page exists in this repo.
// Run: node scripts/check-redirects.js
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
const oldUrls = fs
  .readFileSync(path.join(ROOT, "docs/launch/old-urls.txt"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"));

function toRegex(source) {
  const pattern = source
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\/:\w+\*/g, "(?:/.*)?")
    .replace(/:\w+/g, "[^/]+");
  return new RegExp("^" + pattern + "/?$");
}

function pageExists(destination) {
  const clean = destination.split(/[?#]/)[0].replace(/^\/|\/$/g, "");
  return fs.existsSync(path.join(ROOT, clean, "index.html"));
}

const failures = [];
for (const url of oldUrls) {
  const rule = (config.redirects || []).find((r) => toRegex(r.source).test(url));
  if (!rule && pageExists(url)) continue; // same path still exists on the new site
  if (!rule) failures.push(url + " -> no redirect");
  else if (rule.permanent !== true && rule.statusCode !== 301) failures.push(url + " -> redirect is not permanent (301/308)");
  else if (!pageExists(rule.destination)) failures.push(url + " -> " + rule.destination + " does not exist");
}

if (failures.length) {
  console.error("Redirect check FAILED:\n  " + failures.join("\n  "));
  process.exit(1);
}
console.log("Redirect check passed: " + oldUrls.length + " old URLs redirect to existing pages.");
