// Run against a production build: CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-stitch-polish.mjs http://127.0.0.1:3000
import assert from "node:assert/strict";
import {chromium} from "playwright";

const base=process.argv[2] || "http://127.0.0.1:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const sizes=[[320,800],[390,844],[768,1024],[1024,768],[1280,1024],[1440,900],[1920,1080]];
try{
  for(const [width,height] of sizes){
    const ctx=await browser.newContext({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
    const page=await ctx.newPage();
    assert.ok((await page.goto(base,{waitUntil:"domcontentloaded"})).ok());
    await page.locator('#lab-preview-section article').first().waitFor();
    const result=await page.evaluate(async()=>{
      await document.fonts.ready;
      const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
      const icons=[...document.querySelectorAll("#capabilities-section li > svg")].map(el=>({size:rect(el),hidden:el.getAttribute("aria-hidden"),stroke:el.querySelector("g").getAttribute("stroke")}));
      const projects=[...document.querySelectorAll("#work-section article")].map(el=>{
        const meta=el.querySelector('dl[aria-label="Project details"]'),proof=el.querySelector('dl[aria-label="Contribution and outcome"]');
        const summary=meta.parentElement, media=el.querySelector("[data-project-preview]"),control=el.querySelector("button[data-status]");
        const link=el.querySelector("a[href^='/projects/']"),pill=el.querySelector('[class*="actionLabel"]').parentElement;
        const pillStyle=getComputedStyle(pill);
        return {meta:meta.children.length,proof:proof.children.length,shared:proof.parentElement===summary,bg:getComputedStyle(summary).backgroundColor,card:rect(el),summary:rect(summary),media:rect(media),control:control?rect(control):null,linkColor:getComputedStyle(el.querySelector('[class*="actionLabel"]')).color,pill:rect(pill),pillBg:pillStyle.backgroundColor,pillRadius:parseFloat(pillStyle.borderRadius),pillWithinLink:!link.contains(pill)&&!pill.querySelector("a,button")&&getComputedStyle(link,"::after").position==="absolute",arrowHidden:pill.querySelector("svg").getAttribute("aria-hidden"),details:[...meta.querySelectorAll("dd")].map(x=>x.textContent),outcome:proof.querySelectorAll("dd")[1].textContent};
      });
      const labs=[...document.querySelectorAll("#lab-preview-section article")].map(el=>{const b=el.querySelector("button"),a=el.querySelector("a");return {card:rect(el),button:rect(b),link:rect(a),separate:!a.contains(b),href:a.getAttribute("href")};});
      return {icons,projects,labs,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,metrics:rect(document.querySelector("#experience-section dl")),dotted:getComputedStyle(document.querySelector("main.portfolio-home")).backgroundImage,nav:!!document.querySelector("nav.portfolio-sidebar")};
    });
    assert.ok(result.overflow<=2); assert.equal(result.icons.length,4);
    for(const i of result.icons){assert.equal(i.hidden,"true");assert.equal(i.stroke,"#0058C9");assert.ok(Math.abs(i.size.w-i.size.h)<1);}
    for(const p of result.projects){assert.equal(p.meta,2);assert.equal(p.proof,2);assert.equal(p.shared,true);assert.equal(p.bg,"rgb(248, 250, 252)");assert.equal(p.linkColor,"rgb(0, 88, 201)");assert.ok(p.summary.x>=p.card.x&&p.summary.right<=p.card.right);assert.equal(p.pillBg,"rgb(237, 240, 255)");assert.ok(p.pill.h>=43.5&&p.pillRadius>=100);assert.ok(p.pillWithinLink&&p.pill.x>=p.card.x&&p.pill.right<=p.card.right);assert.equal(p.arrowHidden,"true");if(p.control){assert.ok(p.control.y>=p.media.bottom-1);assert.ok(p.control.h>=43.5);}}
    assert.deepEqual(result.projects[0].details,["Creative Designer","Product & visual systems design"]);
    assert.match(result.projects[0].outcome,/60\+ courses created/);
    assert.deepEqual(result.labs.map(l=>l.href),["/lab/type-in-motion","/lab/dot-field"]);
    for(const l of result.labs){assert.equal(l.separate,true);assert.ok(l.button.h>=43.5&&l.button.bottom<=l.link.y+1);assert.ok(l.button.x>=l.card.x&&l.button.right<=l.card.right);}
    if(width>=1280&&height>=900) assert.ok(result.metrics.bottom<=height);
    assert.match(result.dotted,/radial-gradient/);assert.ok(result.nav);
    const replay=page.getByRole("button",{name:"Replay unavailable: reduced motion enabled"});
    await replay.waitFor();assert.ok(await replay.isDisabled());
    const dots=page.getByRole("button",{name:"Dense dot pattern"});
    assert.equal(await dots.getAttribute("aria-pressed"),"false");
    await dots.click();
    await page.waitForFunction(()=>{const el=document.querySelector('[data-testid="mini-dot-preview"]');return el.dataset.density==="dense"&&getComputedStyle(el,"::before").backgroundSize==="12px 12px";});
    assert.equal(await dots.getAttribute("aria-pressed"),"true");
    const pattern=page.getByTestId("mini-dot-preview");
    assert.equal(await pattern.evaluate(el=>getComputedStyle(el,"::before").backgroundSize),"12px 12px");
    await dots.click();
    await page.waitForFunction(()=>{const el=document.querySelector('[data-testid="mini-dot-preview"]');return el.dataset.density==="sparse"&&getComputedStyle(el,"::before").backgroundSize==="25px 25px";});
    assert.equal(await pattern.evaluate(el=>getComputedStyle(el,"::before").backgroundSize),"25px 25px");
    assert.equal(new URL(page.url()).pathname,"/");
    if(process.env.POLISH_SCREENSHOTS&&[390,1440].includes(width)){
      await page.locator("#capabilities-section").screenshot({path:process.env.POLISH_SCREENSHOTS+"/polish-capabilities-"+width+".png"});
      await page.locator("#lab-preview-section").screenshot({path:process.env.POLISH_SCREENSHOTS+"/polish-lab-"+width+".png"});
      await page.locator("#work-section article").first().screenshot({path:process.env.POLISH_SCREENSHOTS+"/polish-project-"+width+".png"});
    }
    console.log("PASS",width,"icons, summary matrix, control placement, dot toggle, reduced motion, background and nav");
    await ctx.close();
  }
  for(const width of [390,1440]){
    const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:"no-preference",isMobile:width<768,hasTouch:width<768});
    const page=await ctx.newPage();
    await page.goto(base,{waitUntil:"domcontentloaded"});
    const replay=page.getByRole("button",{name:"Replay motion preview"});
    await replay.waitFor();
    // Wait for the client to hydrate, then check the real animation and a second replay.
    await page.locator("nav.portfolio-sidebar time[datetime]").waitFor({state:"attached"});
    const text=page.getByTestId("mini-motion-preview");
    assert.equal(await text.getAttribute("data-replaying"),"false");
    if(width>=1024) {await replay.focus();await replay.press("Enter");}else await replay.click();
    await page.waitForFunction(()=>document.querySelector('[data-testid="mini-motion-preview"]').dataset.replaying==="true");
    assert.notEqual(await text.locator("span").first().evaluate(el=>getComputedStyle(el).animationName),"none");
    const first=await text.elementHandle();
    await replay.click();
    await page.waitForFunction(previous=>!previous.isConnected,first);
    assert.notEqual(await text.locator("span").last().evaluate(el=>getComputedStyle(el).animationName),"none");
    assert.equal(new URL(page.url()).pathname,"/");
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.getByRole("button",{name:"Replay unavailable: reduced motion enabled"}).waitFor();
    assert.equal(await text.locator("span").last().evaluate(el=>getComputedStyle(el).animationName),"none");
    // Existing experiment route remains directly accessible.
    await page.locator('#lab-preview-section article a[href="/lab/type-in-motion"]').click();
    await page.waitForURL("**/lab/type-in-motion");
    console.log("PASS",width,"user-triggered replay, second replay, reduced motion and experiment route");
    await ctx.close();
  }
  const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
  const page=await ctx.newPage();
  await page.goto(new URL("/lab",base).href,{waitUntil:"domcontentloaded"});
  assert.equal(await page.getByRole("button",{name:"Dense dot pattern"}).count(),0);
  assert.equal(await page.getByRole("button",{name:"Replay motion preview"}).count(),0);
  assert.equal(await page.locator('article a[href="/lab/type-in-motion"]').count(),1);
  console.log("PASS dedicated Lab gallery remains static and linked");
  await ctx.close();
}finally{await browser.close();}
