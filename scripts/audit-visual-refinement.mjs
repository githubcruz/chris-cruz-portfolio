// Run against a local build or a preview (Playwright setup matches audit-portfolio.mjs).
// node scripts/audit-visual-refinement.mjs http://localhost:3000
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
});
const sizes = [[320,800],[390,844],[768,1024],[1024,768],[1440,900]];
const routes = ["/","/projects","/about","/contact","/resume"];
const navigate = async (page, path) => {
  const response = await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
  assert.ok(response?.ok(), path+" did not load");
  await page.locator("main nav.portfolio-sidebar").waitFor({state:"visible"});
};

try {
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
    const page = await context.newPage();
    for (const path of routes) {
      await navigate(page,path);
      const result = await page.evaluate(async () => {
        await document.fonts.ready;
        const family = value => value.split(",")[0].trim().replace(/^['"]|['"]$/g,"");
        const root = getComputedStyle(document.documentElement);
        const display = family(root.getPropertyValue("--font-display"));
        const reading = family(root.getPropertyValue("--font-geist-sans"));
        const fontOf = selector => {
          const el = document.querySelector(selector);
          return el ? family(getComputedStyle(el).fontFamily) : null;
        };
        const displayLoaded = [...document.fonts].some(font => family(font.family) === display && font.status === "loaded");
        const nav = document.querySelector("nav.portfolio-sidebar");
        const navRect = nav.getBoundingClientRect();
        const actions = [...document.querySelectorAll(".portfolio-action")].map(el => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {height:rect.height,left:rect.left,right:rect.right,radius:style.borderRadius, color:style.color,
            primary:el.classList.contains("portfolio-action--primary"),background:style.backgroundColor};
        });
        const decoration = getComputedStyle(document.querySelector("main.portfolio-light"));
        return {
          overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          typography:{display,reading,displayLoaded,heading:fontOf("main h1"),nav:fontOf("nav.portfolio-sidebar"),body:fontOf("body"),
            heroBody:fontOf(".portfolio-home-intro"),metric:fontOf("#experience-section dd"),heroButton:fontOf(".portfolio-hero-primary")},
          nav:{left:navRect.left,right:navRect.right,top:navRect.top,bottom:navRect.bottom,radius:getComputedStyle(nav).borderRadius},
          current:nav.querySelectorAll('[aria-current="page"],[aria-current="location"]').length,
          actions, dot:{image:decoration.backgroundImage,clip:decoration.backgroundClip,origin:decoration.backgroundOrigin},
        };
      });
      assert.ok(result.overflow<=2, width+" "+path+" overflow");
      const type = result.typography;
      assert.ok(type.display && type.display !== type.reading && type.displayLoaded, "Display font did not load");
      assert.equal(type.heading,type.display,"Page heading must use display font");
      assert.equal(type.nav,type.reading,"Navigation must use Geist");
      assert.equal(type.body,type.reading,"Body must use Geist");
      if (path==="/") {
        assert.equal(type.heroBody,type.reading,"Hero body must use Geist");
        assert.equal(type.heroButton,type.reading,"CTA must use Geist");
        assert.equal(type.metric,type.display,"Metrics must use display font");
      }
      assert.ok(result.nav.left>=0 && result.nav.right<=width+1 && result.nav.top>=0 && result.nav.bottom<=height+1, "navigation clipped");
      assert.notEqual(result.nav.radius,"0px");
      if (path!=="/resume") assert.equal(result.current,1);
      for (const a of result.actions) {
        assert.ok(a.height>=43.5 && a.left>=-1 && a.right<=width+1, "CTA clipped or undersized");
        assert.equal(a.radius,"999px");
        if (a.primary) {assert.equal(a.color,"rgb(255, 255, 255)");assert.equal(a.background,"rgb(0, 88, 201)");}
      }
      assert.match(result.dot.image,/radial-gradient/);
      assert.match(result.dot.clip,/content-box/);
      assert.match(result.dot.origin,/content-box/);
      if (path==="/") {
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(()=>document.activeElement.classList.contains("portfolio-skip-link")),true);
        const heroAction=page.locator(".portfolio-hero-primary");
        await heroAction.focus();
        assert.equal(await heroAction.evaluate(el=>getComputedStyle(el).outlineStyle),"solid");
      }
      console.log("PASS",width,path);
    }
    await context.close();
  }

  const context = await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
  const page = await context.newPage();
  await navigate(page,"/");
  const nav=page.locator("nav.portfolio-sidebar");
  // The clock obtains its datetime only after hydration. Wait for scroll listeners too.
  await page.locator("nav.portfolio-sidebar time[datetime]").waitFor();
  await page.evaluate(()=>window.scrollTo(0,650));
  await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.collapsed==="true");
  await nav.hover();
  await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.collapsed==="false");
  await page.mouse.move(1200,80);
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.waitForFunction(()=>document.querySelector("nav.portfolio-sidebar").dataset.collapsed==="false");
  const work=page.locator(".portfolio-hero-primary");
  await work.hover();
  await page.waitForFunction(()=>getComputedStyle(document.querySelector(".portfolio-hero-primary")).backgroundColor==="rgb(0, 84, 199)");
  // Check both edges across wide viewports, including the former truncated right edge.
  for (const width of [1440, 2560]) {
    await page.setViewportSize({width,height:900});
    for (const [edge,delta] of [["top",-120],["bottom",120]]) {
      await page.evaluate(edge=>window.scrollTo(0,edge==="top"?0:document.documentElement.scrollHeight),edge);
      await page.waitForFunction(edge=>edge==="top"?window.scrollY<=2:window.scrollY>=document.documentElement.scrollHeight-innerHeight-2,edge);
      await page.mouse.move(width-100,450);
      await page.mouse.wheel(0,delta);
      const overlay=page.locator(".portfolio-edge-"+edge);
      await page.waitForFunction(edge=>document.querySelector(".portfolio-edge-"+edge).dataset.active==="true",edge);
      const geometry=()=>overlay.evaluate(el=>{
        const dot=el.querySelector(".portfolio-edge-dots"), main=document.querySelector("main.portfolio-light");
        const rect=el.getBoundingClientRect(), field=dot.getBoundingClientRect(), pageRect=main.getBoundingClientRect();
        const style=getComputedStyle(dot), pageStyle=getComputedStyle(main);
        return {left:rect.left,right:rect.right,fieldRight:field.right,fieldLeft:field.left,fieldTop:field.top,
          pointer:getComputedStyle(el).pointerEvents,pattern:style.backgroundImage,step:parseFloat(pageStyle.getPropertyValue("--portfolio-dot-step")),
          blueSize:style.backgroundSize,graySize:pageStyle.backgroundSize.split(",")[2].trim(),
          blueX:field.left+parseFloat(style.backgroundPositionX),blueY:field.top+parseFloat(style.backgroundPositionY),
          grayX:pageRect.left+parseFloat(pageStyle.borderLeftWidth)+parseFloat(pageStyle.paddingLeft),
          grayY:pageRect.top+parseFloat(pageStyle.borderTopWidth)+parseFloat(pageStyle.paddingTop)};
      });
      const verifyGrid=result=>{
        const phaseError=(a,b)=>Math.abs(a-b-Math.round((a-b)/result.step)*result.step);
        assert.equal(result.left,0);
        assert.ok(result.right>=width-20);
        assert.equal(result.fieldRight,result.right);
        assert.equal(result.fieldLeft,result.left);
        assert.equal(result.pointer,"none");
        assert.match(result.pattern,/radial-gradient/);
        assert.equal(result.blueSize,result.graySize);
        assert.ok(phaseError(result.blueX,result.grayX)<0.1,"blue/gray x grid mismatch");
        assert.ok(phaseError(result.blueY,result.grayY)<0.1,"blue/gray y grid mismatch");
      };
      const first=await geometry();
      verifyGrid(first);
      // The dot field must stay in place as a larger overscroll band is revealed.
      await page.mouse.wheel(0,delta);
      const second=await geometry();
      verifyGrid(second);
      assert.ok(Math.abs(second.fieldTop-first.fieldTop)<0.1,"dot field shifted as the edge expanded");
      await page.waitForFunction(edge=>!document.querySelector(".portfolio-edge-"+edge).hasAttribute("data-active"),edge);
    }
  }
  await page.emulateMedia({forcedColors:"active",reducedMotion:"reduce"});
  assert.equal(await page.locator("main.portfolio-light").evaluate(el=>getComputedStyle(el).backgroundImage),"none");
  assert.equal(await page.locator(".portfolio-edge-top").evaluate(el=>getComputedStyle(el).display),"none");
  console.log("PASS desktop collapse, hover expansion, CTA hover, aligned full-width edge reveal, forced colors");
  await context.close();
} finally {
  await browser.close();
}
