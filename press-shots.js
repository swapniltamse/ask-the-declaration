// Captures the media-kit screenshots from the live site into public/press/.
// Usage: node press-shots.js [baseUrl]
const puppeteer = require("puppeteer-core");
const fs = require("fs");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = (process.argv[2] || "https://askthedeclaration.com").replace(/\/$/, "");
const OUT = "public/press";
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
  const page = await browser.newPage();

  // 1. Home, desktop
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle2" });
  await page.screenshot({ path: `${OUT}/home-desktop.png` });
  console.log("saved home-desktop.png");

  // 2. A real search with a curated answer and citations
  await page.waitForSelector(".status.ready", { timeout: 180000 });
  await page.type("#q", "is free speech protected");
  await page.click("#go");
  await page.waitForSelector("#results .result", { timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1500));
  const box = await page.$("#results");
  await box.scrollIntoView();
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: `${OUT}/search-free-speech.png` });
  console.log("saved search-free-speech.png");

  // 3. A "your rights" page (gun owner)
  await page.goto(`${BASE}/rights/gun-owner.html`, { waitUntil: "networkidle2" });
  await page.screenshot({ path: `${OUT}/rights-gun-owner.png` });
  console.log("saved rights-gun-owner.png");

  // 4. Home, phone
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle2" });
  await page.screenshot({ path: `${OUT}/home-phone.png` });
  console.log("saved home-phone.png");

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
