// Run against a local production build or Vercel preview.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath: process.env.CHROMIUM_EXECUTABLE} : {})});
try {
 for (const width of [320, 390, 768, 1024, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const route of ["/", "/about", "/resume", "/contact", "/visual-design", "/product-design"]) {
   assert.ok((await page.goto(base + route, {waitUntil: "domcontentloaded"}))?.ok(), route);
   const main = page.locator("main");
   const text = await main.innerText();
   assert.doesNotMatch(text, /Since March 2022|2012[–-]2022|Production Assistant\s*[·|]?\s*March 2022/);
   assert.equal(await main.locator("h1").count(), 1);
   assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route + " overflow");
   if (route === "/") {
    assert.match(text, /I design how technology\s+explains itself\./);
    assert.match(text, /Years working with Meta Blueprint/);
    assert.match(text, /6\+/);
   }
   if (route === "/about" || route === "/resume") {
    assert.match(text, /Production Assistant[\s\S]{0,120}March 2020\s*[–-]\s*March 2022/);
    for (const term of ["March 2024", "March 2022", "March 2020", "June 2012", "June 2021", "2019", "California Air National Guard", "Contractor"]) assert.ok(text.includes(term), route + " missing " + term);
   }
   if (["/", "/resume", "/contact"].includes(route)) assert.equal(await main.locator('a[href="https://github.com/githubcruz"]').count(), 1);
  }
  await context.close();
 }
 console.log("PASS career positioning across five viewport widths");
} finally { await browser.close(); }
