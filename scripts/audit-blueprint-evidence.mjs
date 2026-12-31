// Run against a production build or preview:
// CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-blueprint-evidence.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const expectedLinks = [
  "https://www.facebook.com/business/learn/lessons/make-ig-posts",
  "https://www.facebookblueprint.com/student/path/253144-ai-course"
];
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
  for (const width of [320,390,768,1024,1440]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    try {
      assert.ok((await page.goto(base+"/projects/meta-blueprint",{waitUntil:"domcontentloaded"}))?.ok());
      const section = page.getByRole("region",{name:"Published work",exact:true});
      assert.equal(await section.count(),1);
      assert.equal(await section.getByRole("heading",{level:3}).count(),2);
      const links = section.getByRole("link");
      assert.deepEqual(await links.evaluateAll(items=>items.map(a=>a.getAttribute("href"))),expectedLinks);
      for (const link of await links.all()) {
        assert.equal(await link.getAttribute("target"),"_blank");
        assert.match(await link.getAttribute("rel"),/noopener/);
        assert.ok((await link.boundingBox()).height>=43.5,"Link target undersized");
        assert.match(await link.getAttribute("aria-label"),/opens in a new tab/);
      }
      const rebrand = page.locator('section[aria-labelledby="blueprint-rebrand"]');
      assert.match(await rebrand.innerText(),/background colors and gradients, icon colors, cutout imagery, UI callouts and hero images/);
      assert.match(await rebrand.innerText(),/Other team members adopted Figma design resources I introduced/);
      assert.match(await rebrand.innerText(),/16-course team refresh/);
      assert.match(await rebrand.innerText(),/course hero templates, UI callout components and the asset-export workflow/);
      assert.match(await rebrand.innerText(),/target faster loading without sacrificing visual quality/);
      const outcome = page.locator('section[aria-labelledby="outcome"]');
      assert.match(await outcome.innerText(),/Production scope/);
      assert.match(await outcome.innerText(),/not measured changes in learner engagement/);
      assert.deepEqual(await page.locator('dl[aria-label="Project scale and reach"] dd').allTextContents(),["60+","16","20+"]);
      assert.equal(await page.locator('[data-case-study-chapters] a[data-chapter-label]').count(),4);
      const more=page.locator('section[aria-labelledby="blueprint-more-evidence"]');
      assert.equal(await more.locator(':scope > details:not([open])').count(),5);
      assert.equal(await page.locator('a[href*="blueprint-cms-figma-original"],a[href*="blueprint-cms-editor-original"],img[src*="blueprint-cms-figma-original"],img[src*="blueprint-cms-editor-original"]').count(),0);
      const evidence=more.locator(':scope > details').first();
      await evidence.locator('summary').first().click();
      assert.ok(await evidence.getByRole('heading',{name:'Making AI advertising easier to understand.'}).isVisible());
      await evidence.locator('summary').first().click();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow at "+width);
      assert.equal(await page.locator("main h1").count(),1);
    } finally { await page.close(); }
  }
  console.log("PASS Blueprint evidence across five viewport widths");
} finally { await browser.close(); }
