// Run against a public production build or preview:
// CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-discoverability.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";
import {siteUrl, portfolioDescription,portraitImage,homeStructuredData,aboutStructuredData,serializeJsonLd} from "../src/data/portfolioSeo.js";

const base=process.argv[2]||"http://localhost:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
try {
 const page=await browser.newPage({reducedMotion:"reduce"});
 const sitemap=await page.request.get(base+"/sitemap.xml");
 assert.ok(sitemap.ok());
 const urls=[...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.ok(urls.length>=27);
 assert.equal(new Set(urls).size,urls.length);
 assert.ok(urls.every(url=>url.startsWith(siteUrl+"/")));
 assert.ok(urls.every(url=>!/(?:\/admin|\/portfolio-access|\/coming-soon)(?:\/|$)/.test(url)));
 const robots=await page.request.get(base+"/robots.txt");
 assert.ok(robots.ok());
 assert.match(await robots.text(),/Sitemap: https:\/\/www\.chriscruz\.tech\/sitemap\.xml/);
 const portrait=await page.request.get(base+portraitImage.url);
 assert.ok(portrait.ok());
 assert.match(portrait.headers()["content-type"]??"",/^image\/jpeg/i);
 assert.ok((await portrait.body()).length<150000,"Social portrait must remain below 150 kB");
 const titles=new Set();
 for(const url of urls){
   const path=new URL(url).pathname;
   const response=await page.goto(base+path,{waitUntil:"domcontentloaded"});
   assert.ok(response?.ok(),path);
   await page.locator('link[rel="canonical"]').waitFor({state:"attached"});
   const head=await page.evaluate(()=>({
     title:document.title,
     canonical:document.querySelector('link[rel="canonical"]')?.href,
     description:document.querySelector('meta[name="description"]')?.content,
     robots:document.querySelector('meta[name="robots"]')?.content,
     ogDescription:document.querySelector('meta[property="og:description"]')?.content,
     ogImage:document.querySelector('meta[property="og:image"]')?.content,
     twitterImage:document.querySelector('meta[name="twitter:image"]')?.content,
     schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent))
   }));
   assert.equal(head.canonical,url,path+" canonical");
   assert.ok(head.title&&head.description&&head.ogDescription&&head.ogImage&&head.twitterImage,path+" missing metadata");
   assert.ok(!titles.has(head.title),path+" duplicate title"); titles.add(head.title);
   assert.doesNotMatch(head.robots??"",/noindex/i,path);
   assert.doesNotMatch(response.headers()["x-robots-tag"]??"",/noindex/i,path);
   if(path==="/"){
     assert.equal(head.description,portfolioDescription);
     assert.equal(head.ogDescription,portfolioDescription);
     assert.deepEqual(head.schema.find(s=>s["@graph"]),homeStructuredData);
   }
   if(["/about","/contact","/resume"].includes(path)){
     assert.equal(head.ogImage,siteUrl+portraitImage.url,path+" social portrait");
     assert.equal(head.twitterImage,siteUrl+portraitImage.url,path+" Twitter portrait");
   }
   if(path==="/" || path==="/projects"){
     const level=path==="/" ? 3 : 2;
     for(const name of (path==="/" ? ["Meta Blueprint"] : ["Meta Blueprint","SafeShare","BART Fare Gates"])){
       assert.equal(await page.locator("#work-section").getByRole("heading",{level,name:new RegExp(name)}).count(),1,path+" project heading "+name);
     }
     if(path==="/"){
       assert.equal(await page.locator("#work-section h3").count(),1,"Curated homepage");
       assert.ok(await page.locator("#work-section").evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#creative-highlights-section"))&Node.DOCUMENT_POSITION_FOLLOWING)),"Meta precedes client work");
       assert.equal(await page.locator('#home-intro a[href="#work-section"]').count(),1);
       assert.equal(await page.locator('#work-section a[href="/projects"]').count(),1,"Full case-study index link retained");
       assert.equal(await page.locator('#creative-highlights-section a[href="/creative/raices-real-estate"]').count(),1,"Raíces remains featured");
     }
   }
   if(path==="/about") assert.deepEqual(head.schema.find(s=>s["@type"]==="ProfilePage"),aboutStructuredData);
 }
 const gate=await page.goto(base+"/portfolio-access",{waitUntil:"domcontentloaded"});
 assert.ok(gate?.ok());
 assert.match(gate.headers()["x-robots-tag"]??"",/noindex/i);
 assert.match(await page.locator('meta[name="robots"]').getAttribute("content"),/noindex/i);
 assert.ok(!serializeJsonLd({name:"</script>"}).includes("<"));
 console.log("PASS canonical URLs, metadata, indexing and structured data for "+urls.length+" sitemap pages and the visitor access screen");
} finally {await browser.close();}
