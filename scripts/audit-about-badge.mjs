// Run against a built preview: node scripts/audit-about-badge.mjs https://preview.example.com
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {})});
try {
 for (const width of [320,390,768,1024,1440]) {
  for (const reducedMotion of ["reduce","no-preference"]) {
   const context = await browser.newContext({viewport:{width,height:900},reducedMotion,isMobile:width<768,hasTouch:width<768});
   try {
    const page = await context.newPage();
    assert.ok((await page.goto(new URL("/about",base).href,{waitUntil:"load"})).ok());
    const badge = page.getByTestId("about-badge");
    await badge.getByRole("img",{name:"Illustrated Chris Cruz designer badge"}).waitFor();
    const artwork = badge.locator('img[src="/card-front.webp"]');
    await artwork.waitFor({state:"visible"});
    await page.waitForFunction(()=>document.querySelector('[data-testid="about-badge"] img')?.naturalWidth>0);
    assert.equal(await badge.getAttribute("data-mode"),"static");
    assert.equal(await badge.locator("canvas").count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=2));
    const play = badge.getByRole("button",{name:"Play with the badge"});
    if (reducedMotion==="reduce") {
     assert.equal(await play.count(),0);
    } else {
     await play.waitFor();
     assert.ok((await play.boundingBox()).height>=44);
     if (width===390 || width===1440) {
      // The original artwork stays displayed until the first rendered frame.
      const initial = await badge.boundingBox();
      await play.press("Enter");
      await page.waitForFunction(()=> {
       const mode=document.querySelector('[data-testid="about-badge"]')?.dataset.mode;
       return mode==="interactive" || !!document.querySelector('[data-testid="about-badge"] [role="status"]')?.textContent.includes("unavailable");
      },undefined,{timeout:30000});
      assert.equal((await badge.boundingBox()).height,initial.height);
      if (await badge.getAttribute("data-mode")==="interactive") {
       assert.equal(await badge.locator("canvas").count(),1);
       await badge.getByRole("button",{name:"Stop interactive badge"}).press("Enter");
       await artwork.waitFor({state:"visible"});
       assert.equal(await badge.locator("canvas").count(),0);
       assert.equal(await badge.getAttribute("data-mode"),"static");
      } else {
       assert.equal(await badge.locator("canvas").count(),0);
       await artwork.waitFor({state:"visible"});
       console.log("WebGL unavailable; static fallback verified",width);
      }
      await page.emulateMedia({reducedMotion:"reduce"});
      await play.waitFor({state:"detached"});
      assert.equal(await badge.locator("canvas").count(),0);
     }
    }
    console.log("PASS",width,reducedMotion,"static artwork, reserved layout and motion preference");
   } finally { await context.close(); }
  }
 }
} finally { await browser.close(); }
