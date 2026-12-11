// Consulting ready for its own domain: run with `node tests/consulting-domain.test.js`
// Builds dist/ with CONSULTING_ORIGIN set and checks the built Consulting pages.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const ROOT = path.join(__dirname, "..");
const ORIGIN = "https://consulting.example.test";
execFileSync("node", ["scripts/build-static.js"], { cwd: ROOT, env: { ...process.env, CONSULTING_ORIGIN: ORIGIN }, stdio: "ignore" });

const read = (p) => fs.readFileSync(path.join(ROOT, "dist", p, "index.html"), "utf8");
const pages = ["consulting", "consulting/services", "consulting/approach", "consulting/about", "consulting/la-huella", "consulting/contact"];
const all = pages.flatMap((p) => [p, "es/" + p]);
let failures = 0;
const check = (name, fn) => { try { fn(); console.log("ok   " + name); } catch (e) { failures++; console.log("FAIL " + name + "\n     " + e.message); } };

for (const p of all) {
  const html = read(p);
  check(p + ": no forms, iframes or tel: links", () => {
    assert.ok(!/<form|<iframe|<input|href="tel:/i.test(html), "found form/iframe/input/tel");
  });
  check(p + ": email and WhatsApp in footer", () => {
    assert.match(html, /mailto:vidaartacademy@gmail\.com/);
    assert.match(html, /https:\/\/wa\.me\/17867680422/);
  });
  check(p + ": canonical on the Consulting origin", () => {
    assert.match(html, new RegExp('rel="canonical" href="' + ORIGIN + "/" + p + '/"'));
  });
}
for (const p of ["consulting/contact", "es/consulting/contact"]) {
  check(p + ": main contact offers email and WhatsApp", () => {
    const main = read(p).match(/<main[\s\S]*?<\/main>/)[0];
    assert.match(main, /mailto:/);
    assert.match(main, /wa\.me\/17867680422/);
  });
}
check("academy pages keep the main origin", () => {
  assert.match(read("academy"), /rel="canonical" href="https:\/\/vida-art-site\.vercel\.app\/academy\/"/);
});
for (const [p, words] of [["consulting/approach", ["Curriculum alignment", "Coaching and professional development", "Academic and cultural programming"]],
                          ["es/consulting/approach", ["Alineación curricular", "Coaching y desarrollo profesional", "Programación académica y cultural"]]]) {
  check(p + ": does not repeat the Services catalog", () => {
    const main = read(p).match(/<main[\s\S]*?<\/main>/)[0];
    for (const w of words) assert.ok(!main.includes(w), "still lists: " + w);
  });
}
for (const p of ["consulting", "es/consulting"]) {
  check(p + ": overview has no founder bio", () => {
    assert.ok(!/class="founder"|Adriana Vega/.test(read(p)), "founder bio on overview");
  });
}
check("vercel.json sends vidaartconsulting.com root to Consulting", () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  const hit = (src) => cfg.redirects.find((r) => r.source === src && (r.has || []).some((h) => h.type === "host" && h.value === "vidaartconsulting.com"));
  assert.equal(hit("/")?.destination, "/consulting/");
  assert.equal(hit("/es/")?.destination, "/es/consulting/");
});
console.log(failures ? failures + " failing" : "all passing");
process.exit(failures ? 1 : 0);
