// Run against a production build or preview:
// CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-bart-evidence.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
  for (const width of [320,390,768,1024,1440]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    try {
      assert.ok((await page.goto(base+"/projects/bart-fare-gates",{waitUntil:"domcontentloaded"}))?.ok());
      const evidence = page.getByRole("group",{name:"Research evidence"});
      const links = evidence.getByRole("link");
      const hrefs = await links.evaluateAll(items=>items.map(a=>a.getAttribute("href")));
      assert.deepEqual(hrefs,["#bart-research","#bart-prototyping","#bart-results"]);
      for (const href of hrefs) assert.equal(await page.locator(href).count(),1);
      for (const link of await links.all()) assert.ok((await link.boundingBox()).height>=43.5);
      const results = page.locator("#bart-results");
      const cards = results.locator("figure");
      assert.equal(await cards.count(),4);
      for (const [i,value] of ["63.6%","96.2%","92.3%","53.8%"].entries()) {
        const t=await cards.nth(i).innerText();
        assert.ok(t.includes(value));
        assert.match(t,/Design response:/);
        if(i>1) assert.match(t,/Sample size not documented/);
      }
      const afterward=page.locator("#bart-real-world-parallel");
      assert.match(await afterward.innerText(),/firsthand experience/);
      assert.match(await afterward.innerText(),/not as independent verification/);
      assert.equal(await afterward.getByRole("link",{name:/official project page/}).getAttribute("href"),"https://www.bart.gov/about/projects/fare-gate");
      assert.equal(await page.locator("main h1").count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow at "+width);
    } finally { await page.close(); }
  }
  console.log("PASS BART evidence across five viewport widths");
} finally { await browser.close(); }
