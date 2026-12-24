// Run against a production build or preview: CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/audit-precision-brand.mjs http://localhost:3000
import assert from "node:assert/strict";
import {chromium} from "playwright";
const base=process.argv[2]||"http://localhost:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
 for(const width of [320,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",isMobile:width<768,hasTouch:width<1024});
  const page=await context.newPage();
  assert.ok((await page.goto(base,{waitUntil:"domcontentloaded"}))?.ok());
  assert.match(await page.locator("main h1").innerText(),/I design how technology\s+explains itself\./);
  const stills=page.getByRole("region",{name:/Selected portfolio artwork/});
  await stills.waitFor({state:"visible"});
  assert.equal(await page.locator(".portfolio-hero-showcase canvas").count(),0);
  assert.equal(await page.getByRole("button",{name:"Play animated gallery"}).count(),0);
  assert.ok(await stills.locator("img").first().evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.ok((await page.goto(base+"/projects/meta-blueprint",{waitUntil:"domcontentloaded"}))?.ok());
  const opening=page.locator("[data-blueprint-opening-artwork]");
  assert.equal(await opening.locator("img").count(),2);
  assert.match(await opening.locator("figcaption").innerText(),/Fictional businesses/);
  for(const img of await opening.locator("img").all()) assert.ok(await img.evaluate(async el=>{await el.decode();return el.naturalWidth>0}));
  const bounds=await opening.boundingBox();
  assert.ok(bounds.x>=0 && bounds.x+bounds.width<=width+1);
  if(width>=1440) assert.ok(bounds.y<600 && bounds.y+bounds.height<=920,"Featured art is not in the first desktop viewport");
  assert.equal(await page.locator("dl[data-case-study-facts] dt").count(),3);
  assert.equal(await page.getByRole("list",{name:"Illustrative ad-testing sequence"}).locator("li").count(),3);
  assert.match(await page.getByRole("list",{name:"Illustrative ad-testing sequence"}).locator("..").innerText(),/not an original course screenshot/);
  const video=page.locator("#blueprint-motion-showcase video");
  assert.equal(await video.getAttribute("src"),null);
  assert.equal(await page.getByRole("button",{name:"Play Meta Blueprint video preview"}).count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const first=opening.locator("a").first();
  await first.focus();await first.press("Enter");
  const dialog=page.getByRole("dialog",{name:"Expanded portfolio image"});
  await dialog.waitFor({state:"visible"});
  await page.getByRole("button",{name:"Close expanded image"}).click();
  await dialog.waitFor({state:"hidden"});
  assert.ok(await first.evaluate(el=>document.activeElement===el));
  console.log("PASS",width,"headline, stills, art, accurate scope, static video, lightbox, responsive width");
  await context.close();
 }
}finally{await browser.close()}
