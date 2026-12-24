// Run against a production build or a preview: CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/audit-home-refinement.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({ headless:true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {}) });
const sizes = [[320,800],[390,844],[768,1024],[1024,768],[1366,900],[1440,900],[1920,1080]];
const contrast = (a,b) => {
  const luminance = value => value.match(/\d+/g).slice(0,3).map(Number).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0);
  const L=[luminance(a),luminance(b)].sort((x,y)=>y-x);
  return (L[0]+.05)/(L[1]+.05);
};
try {
  for(const [width,height] of sizes){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
    const page=await context.newPage();
    assert.ok((await page.goto(base,{waitUntil:"domcontentloaded"})).ok());
    const preview=page.locator("#lab-preview-section");
    const cards=preview.locator("article a");
    assert.equal(await cards.count(),2);
    assert.deepEqual(await cards.evaluateAll(links=>links.map(a=>a.getAttribute("href"))),["/lab/type-in-motion","/lab/dot-field"]);
    assert.equal(await preview.getByRole("link",{name:"Explore the Lab"}).getAttribute("href"),"/lab");
    assert.equal(await page.locator("main h1").count(),1);
    const layout=await page.evaluate(async()=>{
      await document.fonts.ready;
      const lab=document.getElementById("lab-preview-section"), work=document.getElementById("work-section");
      const content=el=>el.firstElementChild.getBoundingClientRect();
      const heading=el=>getComputedStyle(document.querySelector(el)).fontSize;
      const action=getComputedStyle(document.querySelector(".portfolio-hero-primary"));
      const text=getComputedStyle(lab.querySelector("header a"));
      return {
        order:[...document.querySelectorAll("main > section")].map(el=>el.id),
        overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
        labLeft:content(lab).left,labRight:content(lab).right,workLeft:content(work).left,workRight:content(work).right,
        labHeading:heading("#lab-preview-heading"),workHeading:heading("#selected-work-heading"),
        cardBounds:[...lab.querySelectorAll("article a")].map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,height:r.height}}),
        text:text.color,primary:action.color,fill:action.backgroundColor,
        metricLabels:[...document.querySelectorAll("#experience-section dt")].map(el=>el.textContent.trim()),
        metricNums:getComputedStyle(document.querySelector("#experience-section dd")).fontVariantNumeric,
        brand:getComputedStyle(document.documentElement).getPropertyValue("--portfolio-brand").trim()
      };
    });
    assert.ok(layout.overflow<=2);
    assert.ok(layout.order.indexOf("capabilities-section")<layout.order.indexOf("lab-preview-section")&&layout.order.indexOf("lab-preview-section")<layout.order.indexOf("contact-section"));
    assert.ok(Math.abs(layout.labLeft-layout.workLeft)<=1&&Math.abs(layout.labRight-layout.workRight)<=1,"Lab and work columns do not align");
    assert.equal(layout.labHeading,layout.workHeading);
    assert.equal(layout.text,"rgb(0, 88, 201)"); assert.equal(layout.fill,"rgb(0, 88, 201)");
    assert.ok(contrast(layout.primary,layout.fill)>=4.5&&contrast(layout.text,"rgb(255, 255, 255)")>=4.5);
    assert.equal(layout.brand.toUpperCase(),"#0072FF");
    assert.equal(new Set(layout.metricLabels).size,3); assert.equal(layout.metricLabels.length,3);
    assert.match(layout.metricNums,/tabular-nums/);
    for(const card of layout.cardBounds) assert.ok(card.left>=layout.labLeft-1&&card.right<=layout.labRight+1&&card.height>44);
    if(width>=1024){
      const rail=page.getByRole("navigation",{name:"On this page"});
      const jump=rail.getByRole("button",{name:"Jump to Lab"});
      await jump.waitFor({state:"visible"});
      assert.equal(await rail.locator("button").count(),7);
      await jump.click();
      await page.waitForFunction(()=>document.querySelector('button[aria-label="Jump to Lab"]')?.getAttribute("aria-current")==="location");
      await jump.hover();
      const label=await jump.locator("span").last().boundingBox();
      assert.ok(label.x>=layout.labRight-1,"Section label overlaps the reading column: "+JSON.stringify({width,label,right:layout.labRight}));
      assert.ok(label.y>=0&&label.y+label.height<=height);
      await page.mouse.move(1,1);
      await jump.focus();
      assert.equal(await jump.evaluate(el=>el.getAttribute("aria-current")),"location");
    }else{
      assert.equal(await page.getByRole("navigation",{name:"On this page"}).count(),0);
    }
    await cards.first().click();
    await page.waitForURL("**/lab/type-in-motion");
    assert.equal(await page.locator("main h1").count(),1);
    console.log("PASS",width,"homepage Lab, alignment, contrast, navigation and card route");
    await context.close();
  }
  // Still artwork leads; the optional gallery starts only after a visitor chooses it.
  const context=await browser.newContext({viewport:{width:1366,height:900},reducedMotion:"no-preference"});
  const page=await context.newPage();
  await page.goto(base,{waitUntil:"domcontentloaded"});
  const play=page.getByRole("button",{name:"Play animated gallery"});
  const stills=page.getByRole("region",{name:/Selected portfolio artwork/});
  await stills.waitFor({state:"visible"});
  assert.equal(await page.locator(".portfolio-hero-showcase canvas").count(),0);
  const supported=await page.evaluate(()=>{try{return !!document.createElement("canvas").getContext("webgl2")}catch{return false}});
  if(supported){
    await play.waitFor({state:"visible",timeout:15000});
    assert.equal(await play.evaluate(el=>el.parentElement.tagName),"FIGCAPTION");
    await play.click();
    await page.getByRole("button",{name:"Return to still artwork"}).waitFor({state:"visible"});
    await page.getByRole("button",{name:"Return to still artwork"}).click();
    assert.ok(await play.isVisible());
    await stills.waitFor({state:"visible"});
    assert.equal(await page.locator(".portfolio-hero-showcase canvas").count(),0);
    console.log("PASS gallery starts on demand and returns to static artwork");
  }else{
    assert.ok(await page.locator("figure figcaption").count());
    console.log("WebGL unavailable; static gallery fallback and caption present");
  }
  await context.close();
} finally { await browser.close(); }
