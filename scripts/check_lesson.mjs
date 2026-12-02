// Screenshot every step of a lesson at desktop and phone width.
// Usage: node scripts/check_lesson.mjs docs/lesson-embedding.html [stepSeconds]
// Needs Playwright (npm i -D playwright). Writes PNGs to .shots/ and prints page errors.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join, resolve, dirname, basename } from "node:path";

const file = resolve(process.argv[2] || "docs/lesson-embedding.html");
const wait = Number(process.argv[3] || 9) * 1000;
const FAST = process.env.FAST === "1"; // jump each step to its end state (fast, for layout checks)
const root = basename(dirname(file)) === "lessons" ? dirname(dirname(file)) : dirname(file); // serve docs/ so ../lib/course.js resolves
const rel = file.slice(root.length + 1);
const types = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".css": "text/css" };
const server = createServer(async (req, res) => {
  try { const p = join(root, decodeURIComponent(req.url.split("?")[0])); const buf = await readFile(p); res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" }); res.end(buf); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/${rel}`;
const SHOTS = process.env.SHOTS || ".shots";
await mkdir(SHOTS, { recursive: true });
const browser = await chromium.launch();
for (const [name, vp] of [["desktop", { width: 1280, height: 860 }], ["phone", { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: vp });
  const errors = [];
  if (process.env.LIBS) { // offline: serve gsap and lucide from a local folder with gsap/ and lucide/ (npm packs)
    await page.route(/cdnjs.*gsap|unpkg.*lucide/, r => r.fulfill({ path: process.env.LIBS + (r.request().url().includes("gsap") ? "/gsap/dist/gsap.min.js" : "/lucide/dist/umd/lucide.min.js"), contentType: "text/javascript" }));
    await page.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort());
  }
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(url);
  await page.waitForTimeout(800);
  const steps = await page.locator("#dots button").count();
  for (let i = 0; i < steps; i++) {
    await page.evaluate(i => document.querySelectorAll("#dots button")[i].click(), i);
    if (FAST) { await page.evaluate(() => { window.__atlas.tl().progress(1); return 1; }); await page.waitForTimeout(250); } else await page.waitForTimeout(wait);
    await page.locator("#stage").screenshot({ path: `${SHOTS}/${name}-step${i}.png` });
  }
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`${name}: ${steps} steps, page width ${width}px (viewport ${vp.width}), errors: ${errors.length ? errors.join(" | ") : "none"}`);
}
await browser.close();
server.close();
