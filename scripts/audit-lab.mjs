// Run against a production build or preview. Playwright setup: audit-portfolio.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { labCategories, labExperiments } from "../src/data/labExperiments.js";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
});
// The four shipped demo routes are permanent regression cases.
const slugs = ["type-in-motion","dot-field","responsive-patterns","binary-signal"];
const routes = ["/lab", ...slugs.map(slug => "/lab/" + slug), "/lab/dibs-marketplace"];
const sizes = [[320,800],[390,844],[768,1024],[1024,768],[1440,900]];
const family = value => value.split(",")[0].trim().replace(/^['"]|['"]$/g,"");
async function navigate(page, path) {
  const response = await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
  assert.ok(response?.ok(), path + " failed to load");
  await page.locator("main h1").waitFor();
  await page.locator("nav.portfolio-sidebar time[datetime]").waitFor({state:"attached"});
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
          current:nav.querySelector('[aria-current="page"],[aria-current="location"]')?.getAttribute("href"),
          h1s:headings.length,font:headings.length?getComputedStyle(headings[0]).fontFamily:"",
          display,canonical:document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
          ogImage:document.querySelector('meta[property="og:image"]')?.getAttribute("content"),
          twitterImage:document.querySelector('meta[name="twitter:image"]')?.getAttribute("content"),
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
      assert.ok(result.ogImage&&result.twitterImage,"Missing social image");
      assert.equal(new URL(result.ogImage).pathname,path==="/lab"?"/photo/chris-headshot-large.png":(labExperiments.find(item=>path==="/lab/"+item.slug)?.media.cover?.src??"/photo/chris-headshot-large.png"));
      assert.ok(result.navRect.left>=0&&result.navRect.right<=width+1&&result.navRect.top>=0&&result.navRect.bottom<=height+1,"Dock clipped");
      for (const target of result.targets) assert.ok(target.width>=43.5&&target.height>=43.5,"Small navigation hit target");
      assert.equal(await page.getByRole("navigation",{name:"On this page",exact:true}).count(),0);
      assert.equal(await page.locator("html").getAttribute("data-section-rail"),null);
      if(path==="/lab"){
        const grid=page.locator("#lab-experiment-results");
        assert.equal(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length),width<640?1:2);
        assert.equal(await grid.locator("article").count(),labExperiments.length);
        assert.equal(await page.getByRole("status").filter({hasText:/experiments?$/}).innerText(),`${labExperiments.length} ${labExperiments.length===1?"experiment":"experiments"}`);
        const filters=page.getByRole("group",{name:"Filter experiments"});
        assert.deepEqual(await filters.getByRole("button").allTextContents(),["All",...labCategories.filter(category=>labExperiments.some(experiment=>experiment.category===category))]);
        assert.equal(await filters.getByRole("button",{name:"All",exact:true}).getAttribute("aria-pressed"),"true");
        for (const experiment of labExperiments) {
          const link=grid.locator(`a[href="/lab/${experiment.slug}"]`);
          assert.equal(await link.count(),1);
          assert.ok((await link.innerText()).includes(experiment.formatLabel??(experiment.media.type==="demo"?"Interactive demo":"Visual study")));
          assert.deepEqual(await link.getByRole("list",{name:"Key technologies"}).locator("li").allTextContents(),experiment.tools.slice(0,2));
        }
        const firstLink=grid.locator("article a").first();
        assert.equal(await firstLink.locator("svg").last().evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
        assert.equal(await grid.getByText("More focus.",{exact:true}).evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
        // The binary texture is visual-only; its digits must not become link text for assistive technology.
        const binaryField=grid.getByTestId("binary-field");
        assert.equal(await binaryField.getAttribute("aria-hidden"),"true");
        assert.ok(await binaryField.evaluate(el=>Boolean(el.parentElement.closest('[aria-hidden="true"]'))));
        const binaryLink=grid.locator('a[href="/lab/binary-signal"]');
        assert.equal(await binaryLink.and(grid.getByRole("link",{name:/Binary signal/})).count(),1);
        assert.equal(await binaryLink.and(grid.getByRole("link",{name:/(?:[01]\s+){12}[01]/})).count(),0);
        assert.equal(await grid.getByTestId("binary-field").getAttribute("data-playing"),"false");
        assert.equal(await grid.getByTestId("binary-field").locator("div").first().evaluate(el=>getComputedStyle(el).animationName),"none");
        await filters.getByRole("button").last().focus();
        assert.equal(await filters.getByRole("button").last().evaluate(el=>getComputedStyle(el).outlineColor),"rgb(0, 88, 201)");
        await page.keyboard.press("Tab");
        assert.ok(await firstLink.evaluate(el=>el===document.activeElement));
        assert.equal(await firstLink.evaluate(el=>getComputedStyle(el).outlineColor),"rgb(0, 88, 201)");
      } else if (path==="/lab/dibs-marketplace") {
        const detail=page.locator("article#portfolio-content-start");
        assert.deepEqual(await detail.locator("h2").allTextContents(),["Make local discovery feel simpler.","A little more personality, less noise.","Let the photography do the talking.","From a good find to a conversation.","AI should assist, not decide.","A concept is a starting point, not a result."]);
        assert.match(await detail.innerText(),/Interactive prototype · not launched/);
        const demo=detail.getByRole("link",{name:"Open Dibs demo (opens in a new tab)",exact:true});
        assert.equal(await demo.count(),1);
        assert.equal(await demo.getAttribute("href"),labExperiments.find(item=>item.slug==="dibs-marketplace").demoUrl);
        assert.equal(await demo.getAttribute("target"),"_blank");
        assert.match(await demo.getAttribute("rel"),/noopener/);
        assert.match(await detail.getByRole("complementary",{name:"Interactive Dibs prototype"}).innerText(),/No real accounts, payments, or AI service/);
        const demoRect=await demo.boundingBox();
        assert.ok(demoRect&&demoRect.height>=43.5&&demoRect.x>=0&&demoRect.x+demoRect.width<=width+1,"Demo CTA must fit and have a large touch target");
        assert.ok(await demo.isVisible());
        assert.match(await detail.innerText(),/no real marketplace, backend, user testing or measured business outcomes/);
        const evidence=detail.getByRole("navigation",{name:"Dibs design evidence"});
        const evidenceLinks=evidence.getByRole("link");
        const hrefs=await evidenceLinks.evaluateAll(items=>items.map(a=>a.getAttribute("href")));
        assert.deepEqual(hrefs,["#dibs-iteration","#dibs-buyer","#dibs-seller","#dibs-reflection"]);
        for(const href of hrefs) assert.equal(await detail.locator(href).count(),1);
        for(const link of await evidenceLinks.all()) assert.ok((await link.boundingBox()).height>=43.5);
        assert.match(await detail.innerText(),/fixes still need a manual walkthrough/);
        assert.match(await detail.innerText(),/keyboard behavior is not yet verified/);
        const images=detail.locator('a[aria-label^="View full-size image: "][href^="/portfolio-media/dibs/"] img');
        assert.equal(await images.count(),25);
        assert.equal(await detail.locator('a[aria-label^="View full-size image: "][href*="/high-fidelity/"] img').count(),22);
        const archive=detail.locator('details').filter({hasText:'Additional high-fidelity screen exports'});
        assert.equal(await archive.count(),1);
        assert.equal(await archive.locator('a').count(),28);
        const fullSizeLinks=await detail.locator('a[href*="/high-fidelity/"]').evaluateAll(items=>items.map(a=>a.getAttribute("href")));
        assert.equal(fullSizeLinks.length,50);
        assert.equal(new Set(fullSizeLinks).size,50);
        if(width===1440) {
          for(const href of fullSizeLinks) {
            const asset=await context.request.get(new URL(href,base).href);
            assert.ok(asset.ok(),href+" failed to load");
            assert.match(asset.headers()["content-type"]||"",/^image\/webp\b/);
          }
        }
        for (const img of await images.all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate(el=>el.decode());
          assert.ok(await img.evaluate(el=>el.naturalWidth>0&&el.getBoundingClientRect().right<=window.innerWidth+1));
          assert.ok(await img.getAttribute("alt"));
        }
        assert.equal(await detail.getByRole("link",{name:/View full-size image:/}).count(),25);
        assert.match(await detail.locator('nav[aria-label="More experiments"]').innerText(),/Next:/);
      } else {
        const experiment=labExperiments.find(item=>path==="/lab/"+item.slug);
        const detail=page.locator("article#portfolio-content-start");
        assert.deepEqual(await detail.locator("h2").allTextContents(),["Try the experiment","What I explored & why","How it works","Tools & constraints","What I learned"]);
        assert.deepEqual(await detail.getByRole("list",{name:"Key technologies"}).locator("li").allTextContents(),experiment.tools.slice(0,2));
        assert.deepEqual(await detail.getByRole("list",{name:"Tools used",exact:true}).locator("li").allTextContents(),experiment.tools);
        assert.match(await detail.locator('section[aria-labelledby="lab-tools"]').innerText(),/constraints/i);
        assert.equal(await detail.locator('section[aria-labelledby="lab-takeaways"] li').count(),experiment.takeaways.length);
        assert.ok((await detail.locator("[data-practical-application]").innerText()).includes(experiment.application));
        assert.match(await detail.locator('nav[aria-label="More experiments"]').innerText(),/Next:/);
      }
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
  await page.getByRole("button",{name:"AI design",exact:true}).click();
  assert.equal(await page.locator('main article a[href="/lab/dibs-marketplace"]').count(),1);
  assert.equal(await page.getByRole("status").filter({hasText:/experiments?$/}).innerText(),"1 experiment");
  await page.getByRole("button",{name:"Motion",exact:true}).click();
  assert.ok(await page.locator('main article a[href="/lab/type-in-motion"]').isVisible());
  assert.equal(await page.locator('main article a[href="/lab/dot-field"]').count(),0);
  assert.equal(await page.getByRole("button",{name:"Motion",exact:true}).getAttribute("aria-pressed"),"true");
  const motionCount=labExperiments.filter(item=>item.category==="Motion").length;
  assert.equal(await page.getByRole("status").filter({hasText:/experiments?$/}).innerText(),`${motionCount} ${motionCount===1?"experiment":"experiments"}`);
  assert.equal(await page.getByRole("button",{name:"All",exact:true}).getAttribute("aria-pressed"),"false");
  await page.getByRole("button",{name:"All",exact:true}).click();
  assert.equal(await page.locator('main article a[href^="/lab/"]').count(),allCount);
  assert.equal(await page.getByRole("status").filter({hasText:/experiments?$/}).innerText(),`${allCount} ${allCount===1?"experiment":"experiments"}`);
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
  assert.equal(await binary.getAttribute("aria-hidden"),"true","Binary digits are decorative, including in the live demo");
  assert.equal(await page.getByRole("slider",{name:"Intensity"}).count(),1);
  assert.equal(await page.getByRole("button",{name:"Pause motion"}).count(),1);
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
  const railContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
  const railPage=await railContext.newPage();
  await navigate(railPage,"/");
  await railPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor();
  await railPage.locator('nav.portfolio-sidebar a[href="/lab"]').click();
  await railPage.waitForURL("**/lab");
  await railPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor({state:"detached"});
  await railPage.waitForFunction(()=>!document.documentElement.hasAttribute("data-section-rail"));
  await railPage.locator('nav.portfolio-sidebar a[href="/"]').first().click();
  await railPage.waitForURL(new URL("/",base).href);
  await railPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor();
  await railContext.close();
  console.log("PASS Lab-only section rail removal and home rail restoration");
} finally {
  await browser.close();
}
