// Run against an ungated preview or public production URL. No credentials or mutations.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base=process.argv[2]||"http://localhost:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
 const page=await browser.newPage({reducedMotion:"reduce"});
 for(const path of ["/not-a-real-page","/projects/not-a-real-case","/creative/not-a-real-project","/lab/not-a-real-experiment","/projects/meta-blueprint/stale-link"]){
  const response=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
  assert.equal(response?.status(),404,path);
  assert.equal(new URL(page.url()).pathname,path,"Address remains unchanged");
  assert.match(await page.title(),/Page Not Found/i);
  const robots=await page.locator('meta[name="robots"]').evaluateAll(elements=>elements.map(el=>el.content));
  assert.ok(robots.some(value=>/noindex/i.test(value)),path+" noindex");
  assert.ok(robots.every(value=>!/(?:^|,\s*)index(?:,|$)/i.test(value)),path+" no conflicting index");
  assert.match(await page.locator("main h1").innerText(),/Lost your\s*way/i);
  assert.equal(await page.getByRole("link",{name:/Back to home/i}).getAttribute("href"),"/");
  assert.equal(await page.getByRole("link",{name:/Explore work/i}).getAttribute("href"),"/projects");
 }
 for(const path of ["/","/projects/meta-blueprint","/creative/raices-real-estate","/lab/dibs-marketplace","/portfolio-access"]){
  const response=await page.request.get(new URL(path,base).href,{maxRedirects:0});
  assert.equal(response.status(),200,path);
 }
 for(const path of ["/admin","/admin/login","/project/example","/coming-soon"]){
  const response=await page.request.get(new URL(path,base).href,{maxRedirects:0});
  assert.ok([302,303,307,308].includes(response.status()),path);
  assert.equal(new URL(response.headers().location,base).pathname,"/portfolio-access",path);
 }
 // Compare the 404 to the existing standalone recruiter page, rather than
 // maintaining an independent error-page color or typography scale.
 for(const width of [390,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto(new URL("/product-design",base).href,{waitUntil:"domcontentloaded"});
  await page.evaluate(()=>document.fonts.ready);
  const reference=await page.evaluate(()=>{
   const tokens=el=>{const s=getComputedStyle(el);return [s.fontSize,s.fontFamily,s.backgroundColor,s.color,s.borderTopColor,s.borderRadius,s.minHeight,s.fontWeight]};
   return {titleSize:getComputedStyle(document.querySelector("h1.portfolio-page-title")).fontSize,primary:tokens(document.querySelector("a.portfolio-action--primary")),secondary:tokens(document.querySelector("a.portfolio-action--secondary"))};
  });
  await page.goto(new URL("/not-a-real-page",base).href,{waitUntil:"domcontentloaded"});
  await page.locator("#not-found-heading").waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const current=await page.evaluate(()=>{
   const tokens=el=>{const s=getComputedStyle(el);return [s.fontSize,s.fontFamily,s.backgroundColor,s.color,s.borderTopColor,s.borderRadius,s.minHeight,s.fontWeight]};
   const section=document.querySelector("#portfolio-content-start"), heading=document.querySelector("#not-found-heading");
   return {titleSize:getComputedStyle(heading).fontSize,weight:getComputedStyle(heading).fontWeight,primary:tokens(section.querySelector("a.portfolio-action--primary")),secondary:tokens(section.querySelector("a.portfolio-action--secondary")),fits:document.documentElement.scrollWidth<=innerWidth+1,buttons:[...section.querySelectorAll("a")].every(el=>el.getBoundingClientRect().height>=47.5)};
  });
  assert.equal(current.titleSize,reference.titleSize,width+" shared page title scale");
  assert.equal(current.weight,"600",width+" restrained heading weight");
  assert.deepEqual(current.primary,reference.primary,width+" shared primary action");
  assert.deepEqual(current.secondary,reference.secondary,width+" shared secondary action");
  assert.ok(current.fits&&current.buttons,width+" responsive layout and touch targets");
 }
 // A private API GET must be rejected by middleware, before its handler runs.
 const response=await page.request.get(new URL("/api/inquiries",base).href,{maxRedirects:0});
 assert.equal(response.status(),401);
 console.log("PASS public 404 status, metadata, recovery links, public routes and anonymous private-route protections");
} finally {await browser.close();}
