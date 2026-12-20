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
      const result = await page.evaluate(() => {
        const nav = document.querySelector("nav.portfolio-sidebar");
        const navRect = nav.getBoundingClientRect();
        const actions = [...document.querySelectorAll(".portfolio-action")].map(el => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {height:rect.height,left:rect.left,right:rect.right,radius:style.borderRadius, color:style.color,
            primary:el.classList.contains("portfolio-action--primary"),background:style.backgroundColor};
        });
        const hero = document.querySelector(".portfolio-home-hero");
        const decoration = hero && getComputedStyle(hero,"::before");
        return {
          overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          nav:{left:navRect.left,right:navRect.right,top:navRect.top,bottom:navRect.bottom,radius:getComputedStyle(nav).borderRadius},
          current:nav.querySelectorAll('[aria-current="page"]').length,
          actions, dot:decoration && {image:decoration.backgroundImage,mask:decoration.maskImage,pointer:decoration.pointerEvents},
        };
      });
      assert.ok(result.overflow<=2, width+" "+path+" overflow");
      assert.ok(result.nav.left>=0 && result.nav.right<=width+1 && result.nav.top>=0 && result.nav.bottom<=height+1, "navigation clipped");
      assert.notEqual(result.nav.radius,"0px");
      if (path!=="/resume") assert.equal(result.current,1);
      for (const a of result.actions) {
        assert.ok(a.height>=43.5 && a.left>=-1 && a.right<=width+1, "CTA clipped or undersized");
        assert.equal(a.radius,"999px");
        if (a.primary) {assert.equal(a.color,"rgb(255, 255, 255)");assert.equal(a.background,"rgb(0, 95, 204)");}
      }
      if (path==="/") {
        assert.match(result.dot.image,/radial-gradient/);
        assert.match(result.dot.mask,/radial-gradient/);
        assert.equal(result.dot.pointer,"none");
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(()=>document.activeElement.classList.contains("portfolio-skip-link")),true);
        const heroAction=page.locator(".portfolio-hero-primary");
        await heroAction.focus();
        assert.equal(await heroAction.evaluate(el=>getComputedStyle(el).outlineStyle),"solid");
      } else assert.equal(result.dot,null);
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
  await page.emulateMedia({forcedColors:"active",reducedMotion:"reduce"});
  assert.equal(await page.locator(".portfolio-home-hero").evaluate(el=>getComputedStyle(el,"::before").display),"none");
  console.log("PASS desktop collapse, hover expansion, CTA hover, forced colors");
  await context.close();
} finally {
  await browser.close();
}
