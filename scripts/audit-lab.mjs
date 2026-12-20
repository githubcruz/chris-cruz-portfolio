// Run against a production build or preview. Playwright setup: audit-portfolio.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
});
// The four shipped demo routes are permanent regression cases.
const slugs = ["type-in-motion","dot-field","responsive-patterns","binary-signal"];
const routes = ["/lab", ...slugs.map(slug => "/lab/" + slug)];
const sizes = [[320,800],[390,844],[768,1024],[1024,768],[1440,900]];
const family = value => value.split(",")[0].trim().replace(/^['"]|['"]$/g,"");
async function navigate(page, path) {
  const response = await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
  assert.ok(response?.ok(), path + " failed to load");
  await page.locator("main h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
}

try {
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
    const page = await context.newPage();
    for (const path of routes) {
      await navigate(page,path);
      const result = await page.evaluate(() => {
        const nav = document.querySelector("nav.portfolio-sidebar");
        const rect=nav.getBoundingClientRect();
        const display=getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim();
        const headings=[...document.querySelectorAll("main h1")];
        const targets=[...nav.querySelectorAll(".portfolio-sidebar-item")].map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height}));
        const skip=document.querySelector(".portfolio-skip-link");
        return {
          overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          navCount:targets.length, targets, navRect:{left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom},
          current:nav.querySelector('[aria-current="page"]')?.getAttribute("href"),
          h1s:headings.length,font:headings.length?getComputedStyle(headings[0]).fontFamily:"",
          display,canonical:document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
          skip:!!document.querySelector(skip?.getAttribute("href") || "#missing"),
          responsiveFit: (() => {
            const preview=document.querySelector('[data-testid="responsive-preview"]');
            if (!preview) return true;
            const stage=preview.parentElement.getBoundingClientRect(), card=preview.getBoundingClientRect();
            return card.left>=stage.left && card.right<=stage.right;
          })(),
        };
      });
      assert.equal(result.navCount,6);
      assert.equal(result.current,"/lab");
      assert.equal(result.h1s,1);
      assert.equal(family(result.font),family(result.display));
      assert.ok(result.overflow<=2, width+" "+path+" overflow");
      assert.ok(result.skip,"Skip target missing");
      assert.ok(result.responsiveFit,"Responsive demo clips its content");
      assert.equal(new URL(result.canonical).pathname,path);
      assert.ok(result.navRect.left>=0&&result.navRect.right<=width+1&&result.navRect.top>=0&&result.navRect.bottom<=height+1,"Dock clipped");
      for (const target of result.targets) assert.ok(target.width>=43.5&&target.height>=43.5,"Small navigation hit target");
      console.log("PASS",width,path);
    }
    await context.close();
  }
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
  const page=await context.newPage();
  await navigate(page,"/lab");
  await page.locator("nav.portfolio-sidebar time[datetime]").waitFor();
  const allCount=await page.locator('main article a[href^="/lab/"]').count();
  assert.ok(allCount>=slugs.length);
  await page.getByRole("button",{name:"Motion",exact:true}).click();
  assert.ok(await page.locator('main article a[href="/lab/type-in-motion"]').isVisible());
  assert.equal(await page.locator('main article a[href="/lab/dot-field"]').count(),0);
  assert.equal(await page.getByRole("button",{name:"Motion",exact:true}).getAttribute("aria-pressed"),"true");
  await page.getByRole("button",{name:"All",exact:true}).click();
  assert.equal(await page.locator('main article a[href^="/lab/"]').count(),allCount);
  await page.locator('main article a[href="/lab/type-in-motion"]').click();
  await page.waitForURL("**/lab/type-in-motion");
  await page.getByRole("button",{name:"Static",exact:true}).click();
  assert.ok(await page.getByRole("button",{name:"Replay"}).isDisabled());
  await page.getByRole("button",{name:"Measured"}).click();
  assert.ok(await page.getByRole("button",{name:"Replay"}).isEnabled());
  await page.getByRole("button",{name:"Replay"}).click();
  await page.locator('nav[aria-label="More experiments"] a[href="/lab/dot-field"]').click();
  await page.waitForURL("**/lab/dot-field");
  const spacing=page.getByLabel("Spacing");
  await spacing.focus(); await spacing.press("End");
  assert.equal(await spacing.inputValue(),"40");
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('[data-testid="dot-pattern"]')).backgroundSize==="40px 40px");
  await page.getByLabel("Fade toward the edges").uncheck();
  await page.waitForFunction(()=>document.querySelector('[data-testid="dot-pattern"]').dataset.fade==="false");
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  assert.equal(await spacing.inputValue(),"24");
  await page.emulateMedia({forcedColors:"active",reducedMotion:"reduce"});
  assert.equal(await page.getByTestId("dot-pattern").evaluate(el=>getComputedStyle(el).display),"none");
  await page.emulateMedia({forcedColors:"none",reducedMotion:"reduce"});
  await page.locator('nav[aria-label="More experiments"] a[href="/lab/responsive-patterns"]').click();
  await page.waitForURL("**/lab/responsive-patterns");
  await page.getByRole("button",{name:"Compact",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('[data-testid="responsive-preview"]').getBoundingClientRect().width===250);
  assert.equal(await page.getByTestId("responsive-card").evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length),1);
  await page.getByRole("button",{name:"Wide",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('[data-testid="responsive-preview"]').getBoundingClientRect().width>360);
  assert.equal(await page.getByTestId("responsive-card").evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length),2);
  await page.locator('nav[aria-label="More experiments"] a[href="/lab/binary-signal"]').click();
  await page.waitForURL("**/lab/binary-signal");
  await page.getByRole("button",{name:"Play motion"}).click();
  const binary=page.getByTestId("binary-field");
  assert.equal(await binary.getAttribute("data-playing"),"true");
  assert.equal(await binary.locator("div").first().evaluate(el=>getComputedStyle(el).animationName),"none");
  await page.emulateMedia({reducedMotion:"no-preference",forcedColors:"none"});
  assert.notEqual(await binary.locator("div").first().evaluate(el=>getComputedStyle(el).animationName),"none");
  await page.getByLabel("Intensity").focus();
  await page.getByLabel("Intensity").press("End");
  assert.equal(await page.getByLabel("Intensity").inputValue(),"60");
  await page.getByRole("button",{name:"Reset"}).click();
  assert.equal(await binary.getAttribute("data-playing"),"false");
  await page.emulateMedia({forcedColors:"active",reducedMotion:"reduce"});
  assert.equal(await binary.evaluate(el=>getComputedStyle(el).display),"none");
  const missing=await page.goto(new URL("/lab/not-an-experiment",base).href);
  assert.equal(missing.status(),404);
  console.log("PASS gallery filters, motion replay, dot controls, forced colors, width presets, binary controls and unknown route");
  await context.close();
} finally {
  await browser.close();
}
