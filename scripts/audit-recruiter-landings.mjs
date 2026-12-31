// Run against a local production build or a Vercel preview.
// CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/audit-recruiter-landings.mjs http://localhost:3000
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {portfolioSearchEntries,searchPortfolio} from "../src/data/portfolioSearch.js";
import {selectedCreativeSlugs} from "../src/data/creativeEditorial.js";

const base = process.argv[2] || "http://localhost:3000";
assert.equal(new Set(portfolioSearchEntries.map(item=>item.href)).size,portfolioSearchEntries.length);
for(const role of ["visual","product"]) assert.ok(searchPortfolio(role+" design portfolio").some(item=>item.href==="/"+role+"-design"));
assert.ok(searchPortfolio("bargate").some(item=>item.href==="/projects/bart-fare-gates"));
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const targets={
 "visual-design":{role:"Senior Visual Designer", resume:"Visual", section:"Selected brand & visual work", paths:selectedCreativeSlugs.map(slug=>"/creative/"+slug),other:"/product-design"},
 "product-design":{role:"Senior Product Designer", resume:"Product", section:"Selected product case studies",paths:["/projects/meta-image-privacy","/projects/bart-fare-gates"],other:"/visual-design"},
};
try {
 for(const width of [320,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
  const page=await context.newPage();
  for(const [route,expect] of Object.entries(targets)){
   const res=await page.goto(base+"/"+route,{waitUntil:"domcontentloaded"});
   assert.ok(res?.ok(),route);
   await page.locator("main h1").waitFor();
   assert.equal(await page.locator("main h1").count(),1);
   assert.match(await page.locator("#portfolio-content-start > header").innerText(),new RegExp(expect.role));
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://www.chriscruz.tech/"+route);
   const selected=page.locator('section[aria-labelledby="selected-recruiter"]');
   assert.deepEqual(await selected.locator('a[href^="/creative/"],a[href^="/projects/"]').evaluateAll(links=>links.map(a=>a.getAttribute("href"))),expect.paths);
   assert.equal(await page.locator('#recruiter-work a[href="/projects/meta-blueprint"]').count(),1);
   const cv=page.getByRole("link",{name:"Download résumé"});
   assert.equal(await cv.getAttribute("href"),"/Chris_Cruz_"+expect.resume+"_Designer_ATS.pdf");
   assert.equal((await page.request.get(base+await cv.getAttribute("href"))).status(),200);
   assert.equal(await page.locator('#portfolio-content-start > header a[href="'+expect.other+'"]').count(),1);
   assert.equal(await page.getByRole("navigation",{name:"Main navigation"}).count(),1);
   assert.equal(await page.locator('main > a.portfolio-skip-link').getAttribute("href"),"#portfolio-content-start");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"horizontal overflow");
   const cover=page.locator("#recruiter-work img").first();
   await cover.scrollIntoViewIfNeeded();
   await cover.evaluate(img=>img.decode());
   console.log("PASS",width,route,"role, canonical, work order, links, asset and responsive width");
  }
  await page.goto(base,{waitUntil:"domcontentloaded"});
  assert.equal(await page.locator('#home-intro a[href="/product-design"],#home-intro a[href="/visual-design"]').count(),0);
  assert.equal(await page.locator('#work-section a[href="/product-design"]').count(),1);
  assert.equal(await page.locator('#creative-highlights-section a[href="/visual-design"]').count(),1);
  assert.ok(await page.evaluate(()=>document.querySelector("#creative-highlights-section").compareDocumentPosition(document.querySelector("#work-section"))&Node.DOCUMENT_POSITION_FOLLOWING));
  assert.match(await page.locator("#creative-highlights-section h3").first().innerText(),/Raíces Real Estate/);
  await context.close();
 }
 const page=await browser.newPage();
 await page.goto(base+"/projects/meta-blueprint",{waitUntil:"domcontentloaded"});
 assert.equal(await page.getByRole("heading",{name:"Brand storytelling in practice"}).count(),1);
 assert.ok(await page.getByRole("heading",{name:"Brand storytelling in practice"}).locator("..").locator("figure").count()===3);
 console.log("PASS Blueprint fictional business examples");
} finally { await browser.close(); }
