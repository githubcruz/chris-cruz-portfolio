// Run against a local production build or preview:
// CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-safeshare-evidence.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
  for (const width of [320,390,768,1024,1440]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    try {
      assert.ok((await page.goto(base+"/projects/meta-image-privacy",{waitUntil:"domcontentloaded"}))?.ok());
      const jump = page.getByRole("link",{name:"See my contribution and project evidence"});
      assert.equal(await jump.getAttribute("href"),"#safeshare-contribution");
      const contribution = page.locator("#safeshare-contribution");
      const links = contribution.getByRole("link");
      const hrefs = await links.evaluateAll(items=>items.map(a=>a.getAttribute("href")));
      assert.deepEqual(hrefs,["#safeshare-exploration","#safeshare-final-ui","#safeshare-concept-video"]);
      for (const href of hrefs) assert.equal(await page.locator(href).count(),1);
      for (const link of [jump,...await links.all()]) assert.ok((await link.boundingBox()).height>=43.5, "Link target undersized");
      const outcome = contribution.getByRole("complementary",{name:"Project outcome"});
      assert.match(await outcome.innerText(),/as reported by the project team/);
      assert.match(await outcome.innerText(),/unshipped hackathon concept/);
      assert.match(await page.locator("#safeshare-validation").innerText(),/proposed validation activities, not completed tests/);
      assert.equal(await page.locator("main h1").count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow at "+width);
    } finally { await page.close(); }
  }
  console.log("PASS SafeShare evidence across five viewport widths");
} finally { await browser.close(); }
