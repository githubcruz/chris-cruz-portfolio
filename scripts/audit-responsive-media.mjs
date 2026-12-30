// Compare cold, reduced-motion 390px Chrome page loads after scrolling.
// Usage: node scripts/audit-responsive-media.mjs BASELINE_URL CANDIDATE_URL
// Requires Playwright and installed Chromium. These are lab measurements, not field CWV.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const [baseline,candidate]=process.argv.slice(2);
assert.ok(baseline&&candidate,"Provide baseline and candidate URLs");
const paths=["/projects/meta-blueprint","/creative/raices-real-estate","/creative","/lab/dibs-marketplace"];
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
async function measure(base,path){
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:"reduce"});
 try{
  const page=await context.newPage();
  const nav=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
  assert.equal(nav?.status(),200,path);
  await page.evaluate(()=>document.fonts.ready);
  // Scroll the displayed content without opening archives or full-size links.
  await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}});
  const images=await page.locator("main img:visible").all();
  for(const image of images){await image.scrollIntoViewIfNeeded();await image.evaluate(i=>i.decode());}
  const result=await page.evaluate(()=>{
   const nav=performance.getEntriesByType("navigation")[0], resources=performance.getEntriesByType("resource");
   const images=resources.filter(r=>r.initiatorType==="img"||new URL(r.name).pathname==="/_next/image");
   return {totalBytes:(nav?.transferSize||0)+resources.reduce((n,r)=>n+r.transferSize,0),imageBytes:images.reduce((n,r)=>n+r.transferSize,0),optimizedRequests:images.filter(r=>new URL(r.name).pathname==="/_next/image").length,broken:[...document.querySelectorAll("main img")].filter(i=>i.getClientRects().length&&i.complete&&i.currentSrc&&!i.naturalWidth).map(i=>i.currentSrc),overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
  });
  assert.equal(result.broken.length,0,path+" broken media");
  assert.ok(result.overflow<=2,path+" horizontal overflow");
  return {...result,visibleImages:images.length};
 }finally{await context.close();}
}
try{for(const path of paths){const before=await measure(baseline,path),after=await measure(candidate,path);assert.ok(after.optimizedRequests>0,path+" responsive images");console.log(JSON.stringify({path,before,after,imageBytesSaved:before.imageBytes-after.imageBytes,totalBytesSaved:before.totalBytes-after.totalBytes}));}}finally{await browser.close();}
