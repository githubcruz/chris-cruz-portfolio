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
 // A private API GET must be rejected by middleware, before its handler runs.
 const response=await page.request.get(new URL("/api/inquiries",base).href,{maxRedirects:0});
 assert.equal(response.status(),401);
 console.log("PASS public 404 status, metadata, recovery links, public routes and anonymous private-route protections");
} finally {await browser.close();}
