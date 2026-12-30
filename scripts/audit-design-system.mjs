// Run against a production build: CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/audit-design-system.mjs http://localhost:3000
// Compare computed styles with the homepage, including all indexed public detail pages.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const title = el => {
 const s=getComputedStyle(el);
 return Object.fromEntries(["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","color"].map(k=>[k,s[k]]));
};
const action = el => {
 const s=getComputedStyle(el);
 return Object.fromEntries(["backgroundColor","color","borderRadius","fontSize","fontWeight","minHeight","borderTopColor"].map(k=>[k,s[k]]));
};
const mismatches=[];
function record(error,label){
 const result={label,message:error.message,actual:error.actual,expected:error.expected};
 mismatches.push(result);
 console.error("FAIL",JSON.stringify(result));
}
function compare(actual,expected,label){
 try{assert.deepEqual(actual,expected,label);}catch(error){record(error,label);}
}
try {
 const discovery=await browser.newPage();
 const xml=await (await discovery.request.get(new URL("/sitemap.xml",base).href)).text();
 const paths=[...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))];
 assert.ok(paths.length>=25,"Expected public portfolio sitemap routes");
 await discovery.close();
 for(const width of [320,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
  const page=await context.newPage();
  await page.goto(base,{waitUntil:"domcontentloaded"});
  await page.evaluate(()=>document.fonts.ready);
  const reference=await page.locator("#home-heading").evaluate(title);
  const section=await page.locator("#selected-work-heading").evaluate(title);
  const primary=await page.locator(".portfolio-hero-actions .portfolio-action--primary").evaluate(action);
  const secondary=await page.locator(".portfolio-hero-actions .portfolio-action--secondary").evaluate(action);
  assert.equal(reference.fontWeight,"600");
  assert.equal(primary.color,"rgb(255, 255, 255)");
  for(const path of [...paths,"/__design-system-404-check"]){
   const before=mismatches.length;
   try{
   const response=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
   assert.equal(response.status(),path.includes("__design-system")?404:200,path);
   await page.evaluate(()=>document.fonts.ready);
   const h=page.locator("main h1");
   await h.first().waitFor({state:"visible",timeout:8000});
   assert.equal(await h.count(),1,path);
   assert.ok((await h.getAttribute("class")).includes("portfolio-page-title"),path);
   compare(await h.evaluate(title),reference,width+" "+path+" title");
   for(const el of await page.locator("main .portfolio-section-heading").all()){
    compare(await el.evaluate(title),section,width+" "+path+" section "+(await el.innerText()).slice(0,60));
   }
   for(const [selector,expected] of [[".portfolio-action--primary",primary],[".portfolio-action--secondary",secondary]]){
    for(const el of await page.locator("main "+selector+":not(.portfolio-action--compact)").all()){
     // Contact submit has a functional motion/state implementation; compare the shared visual roles, not its extra width.
     compare(await el.evaluate(action),expected,width+" "+path+" "+selector+" "+(await el.innerText()).slice(0,60));
    }
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),width+" "+path+" overflow");
   if(mismatches.length===before)console.log("PASS",width,path);
   }catch(error){record(error,width+" "+path);}
  }
  await context.close();
 }
} finally { await browser.close(); }
assert.equal(mismatches.length,0,"Design system mismatches; see individual FAIL records above.");
