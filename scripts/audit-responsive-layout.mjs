// CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-responsive-layout.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base=process.argv[2]||"http://localhost:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const routes=["/","/about","/contact","/projects","/creative","/lab","/product-design","/visual-design","/resume","/projects/meta-blueprint","/projects/meta-image-privacy","/projects/bart-fare-gates","/creative/raices-real-estate","/lab/dibs-marketplace"];
const selector="#portfolio-content-start, #home-intro, #about-section, #contact-section, #work-section";
try{
 for(const width of [320,390,768,1024,1280,1440]){
  const ctx=await browser.newContext({viewport:{width,height:844},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
  const page=await ctx.newPage();
  for(const route of routes){
   const res=await page.goto(base+route,{waitUntil:"domcontentloaded"});
   assert.equal(res.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   const data=await page.evaluate(selector=>{
    const main=document.querySelector("main.portfolio-light");
    const nav=main.querySelector("nav.portfolio-sidebar");
    const content=main.querySelector(selector);
    const gutter=getComputedStyle(content).paddingInlineStart;
    const token=getComputedStyle(main).getPropertyValue("--portfolio-page-gutter").trim();
    const probe=document.createElement("span");probe.style.paddingInlineStart=token;main.append(probe);
    const expected=getComputedStyle(probe).paddingInlineStart;probe.remove();
    const hitTargets=[...nav.querySelectorAll(".portfolio-sidebar-item")].map(el=>{const r=el.getBoundingClientRect();return [r.width,r.height]});
    const current=nav.querySelector("[aria-current]");
    const rootStyle=getComputedStyle(document.documentElement);
    return {gutter,expected,hitTargets,active:current?.getAttribute("href"),current:current?.getAttribute("aria-current"),overflow:document.documentElement.scrollWidth-innerWidth,clearance:parseFloat(rootStyle.scrollPaddingBottom),bottomPadding:parseFloat(getComputedStyle(main).paddingBottom),columns:main.classList.contains("portfolio-home")?getComputedStyle(main.querySelector(".portfolio-home-hero-grid")).gridTemplateColumns.split(" ").length:0};
   },selector);
   if(width<1440)assert.equal(data.gutter,data.expected,width+" "+route+" gutter");
   assert.ok(data.hitTargets.every(([w,h])=>w>=43.5&&h>=43.5),width+" "+route+" dock targets");
   assert.ok(data.overflow<=2,width+" "+route+" horizontal overflow");
   if(route==="/")assert.equal(data.columns,width>=768?2:1,"hero columns");
   if(width<1024){ assert.ok(data.clearance>=100);assert.ok(data.bottomPadding>=data.clearance); }
   if(route==="/visual-design"){assert.ok(["/projects","/creative"].includes(data.active));assert.equal(data.current,"location");}
   else if(route==="/product-design"){assert.equal(data.active,"/projects");assert.equal(data.current,"location");}
   else if(route==="/projects/meta-blueprint"){assert.equal(data.active,"/projects");assert.equal(data.current,"location");}
   else if(route!=="/resume"&&!route.slice(1).includes("/")) assert.equal(data.current,"page",route);
   console.log("PASS",width,route);
  }
  if(width<1024){
   await page.goto(base,{waitUntil:"domcontentloaded"});
   const dock=page.locator("nav.portfolio-sidebar");
   await dock.locator("time[datetime]").waitFor({state:"attached"});
   await page.evaluate(()=>window.scrollTo(0,500));
   await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.dockHidden==="true");
   // A hidden dock remains keyboard-reachable and becomes visible on focus.
   await dock.getByRole("link",{name:/^(Selected work|Product design)$/}).focus();
   assert.equal(await dock.evaluate(el=>getComputedStyle(el).pointerEvents),"auto");
   await page.evaluate(()=>document.activeElement.blur());
   await page.evaluate(()=>window.scrollTo(0,350));
   await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.dockHidden==="false");
   await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
   await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.dockHidden==="false");
  }
  await ctx.close();
 }
}finally{await browser.close()}
