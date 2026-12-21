// Run against a production build: CHROMIUM_EXECUTABLE=/path/to/chromium node scripts/audit-modern-product.mjs http://127.0.0.1:3000
import assert from "node:assert/strict";
import {chromium} from "playwright";
const base=process.argv[2] || "http://127.0.0.1:3000";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE}: {})});
const sizes=[[320,800],[390,844],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080]];
const slugs=["meta-blueprint","meta-image-privacy","bart-fare-gates"];
const names=["Meta Blueprint","SafeShare","BART Fare Gates"];
const statuses=["Published work","Hackathon · Unshipped concept","School project for BART"];
const hrefs=slugs.map(slug=>"/projects/"+slug);
const path=p=>new URL(p,base).href;
async function navigate(page,p){
  assert.ok((await page.goto(path(p),{waitUntil:"domcontentloaded"}))?.ok());
  await page.locator("main h1").waitFor();
  await page.evaluate(()=>document.fonts.ready);
}
try{
  for(const [width,height] of sizes){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
    const page=await context.newPage();
    for(const route of ["/","/projects"]){
      await navigate(page,route);
      const cards=page.locator("#work-section article");
      assert.equal(await cards.count(),3);
      const layout=await page.evaluate(()=>{
        const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
        const projects=[...document.querySelectorAll("#work-section article")].map(el=>{
          const link=el.querySelector("a[href^='/projects/']");
          const meta=link.querySelector('dl[aria-label="Project details"]');
          const proof=link.querySelector('dl[aria-label="Contribution and outcome"]');
          const img=el.querySelector("picture img");
          const media=img.closest("[class*='media']");
          const title=link.querySelector("h3");
          return {card:rect(el),media:rect(media),copy:rect(title),href:link.getAttribute("href"),
            name:title.innerText.trim(),labels:[...meta.querySelectorAll("dt")].map(el=>el.innerText),
            details:[...meta.querySelectorAll("dd")].map(el=>el.innerText),
            proof:[...proof.querySelectorAll("dt")].map(el=>el.innerText),
            fact:[...proof.querySelectorAll("dd")].map(el=>el.innerText),
            status:link.querySelector('[class*="status"]').innerText,
            fit:getComputedStyle(img).objectFit,radius:getComputedStyle(el).borderRadius,
            border:getComputedStyle(el).borderTopWidth, buttonOutside:!link.querySelector("button"),
            control:el.querySelector("button[data-status]")?rect(el.querySelector("button[data-status]")):null};
        });
        const metrics=document.querySelector("#experience-section dl");
        const figure=document.querySelector(".portfolio-hero-showcase");
        return {projects,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          h1:document.querySelectorAll("main h1").length,
          metrics:metrics?{rect:rect(metrics),values:[...metrics.querySelectorAll("dd")].map(el=>el.innerText.trim()),labels:[...metrics.querySelectorAll("dt")].map(el=>el.innerText.trim())}:null,
          figure:figure?{rect:rect(figure),radius:getComputedStyle(figure).borderRadius,caption:!!figure.querySelector("figcaption")}:null};
      });
      assert.equal(layout.h1,1); assert.ok(layout.overflow<=2, width+" "+route+" overflow");
      for(const [i,p] of layout.projects.entries()){
        assert.equal(p.href,hrefs[i]); assert.equal(p.name,names[i]); assert.equal(p.status,statuses[i]);
        assert.deepEqual(p.labels,["Role","Scope"]); assert.ok(p.details.every(Boolean));
        assert.deepEqual(p.proof,["My contribution","Project result"]); assert.ok(p.fact.every(Boolean));
        assert.equal(p.fit,"contain"); assert.equal(p.radius,"16px"); assert.equal(p.border,"1px");
        assert.equal(p.buttonOutside,true);
        if(p.control) assert.ok(p.control.y>=p.media.bottom-1,"Playback control covers project artwork");
        assert.ok(Math.abs(p.media.w/p.media.h-1.6)<.03);
        assert.ok(p.card.x>=0 && p.card.right<=width+1);
        if(width>=1280) assert.ok(p.media.right<=p.copy.x-8,"desktop media must precede copy");
        else assert.ok(p.media.bottom<=p.copy.y-8,"stacked media must precede copy");
        if(i) assert.ok(Math.abs(p.card.x-layout.projects[0].card.x)<1 && Math.abs(p.card.w-layout.projects[0].card.w)<1, "uneven project card alignment");
      }
      if(route==="/projects"){
        const ending=page.getByRole("navigation",{name:"Explore portfolio"});
        assert.equal(await ending.count(),1);
        assert.equal(await ending.getByRole("link",{name:"Back to homepage"}).getAttribute("href"),"/");
        assert.equal(await ending.getByRole("link",{name:"Explore more brand work"}).getAttribute("href"),"/creative");
        const navLayout=await ending.evaluate(el=>{
          const footer=document.querySelector("main > footer").getBoundingClientRect();
          const nav=el.getBoundingClientRect(),cards=[...document.querySelectorAll("#work-section article")];
          const last=cards.at(-1).getBoundingClientRect();
          return {x:nav.x,lastX:last.x,width:nav.width,lastWidth:last.width,gap:footer.top-nav.bottom,cardGap:nav.top-last.bottom,links:[...el.querySelectorAll("a")].map(a=>a.getBoundingClientRect().height)};
        });
        assert.ok(Math.abs(navLayout.x-navLayout.lastX)<1&&Math.abs(navLayout.width-navLayout.lastWidth)<1);
        assert.ok(navLayout.gap>=0&&navLayout.gap<=45&&navLayout.cardGap<=32);
        assert.ok(navLayout.links.every(height=>height>=43.5));
      }
      if(route==="/"){
        assert.deepEqual(layout.metrics.values,["6+","60+","20+"]);
        assert.equal(new Set(layout.metrics.labels).size,3);
        assert.ok(layout.figure.caption&&layout.figure.radius==="16px");
        assert.ok(layout.figure.rect.bottom<=layout.metrics.rect.y);
        if(width>=1280&&height>=900) assert.ok(layout.metrics.rect.bottom<=height,"proof strip below first viewport");
      }
      console.log("PASS",width,route,"project metadata, media, links, framing and responsive layout");
      if(process.env.MODERN_SCREENSHOTS&&route==="/"&&[390,1440].includes(width)){
        await page.screenshot({path:process.env.MODERN_SCREENSHOTS+"/modern-hero-"+width+".png"});
        await page.locator("#work-section article").first().scrollIntoViewIfNeeded();
        await page.locator("#work-section article").first().screenshot({path:process.env.MODERN_SCREENSHOTS+"/modern-card-"+width+".png"});
      }
    }
    await context.close();
  }
  for(const width of [390,1440]){
    const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",isMobile:width<768,hasTouch:width<768});
    const page=await context.newPage();
    for(const [i,slug] of slugs.entries()){
      await navigate(page,"/projects/"+slug);
      const summary=page.locator("dl[data-case-study-facts]");
      assert.equal(await summary.count(),1);
      assert.equal(await summary.locator("dt").count(),i===0?3:4);
      assert.equal(await summary.locator("dd").count(),i===0?3:4);
      const result=await summary.evaluate(el=>({grid:getComputedStyle(el).gridTemplateColumns.split(" ").length,width:el.getBoundingClientRect().width,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,radius:getComputedStyle(el).borderRadius}));
      assert.ok(result.overflow<=2); assert.equal(result.radius,"16px"); assert.equal(result.grid,width===390?1:i===0?3:4);
      console.log("PASS",width,slug,"case-study facts panel");
    }
    await context.close();
  }
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
  const page=await context.newPage();
  await navigate(page,"/");
  await page.getByRole("link",{name:"View Meta Blueprint case study",exact:true}).focus();
  assert.equal(await page.getByRole("link",{name:"View Meta Blueprint case study",exact:true}).evaluate(el=>getComputedStyle(el,"::after").outlineStyle),"solid");
  await page.getByRole("link",{name:"View Meta Blueprint case study",exact:true}).press("Enter");
  await page.waitForURL("**/projects/meta-blueprint");
  await page.locator("dl[data-case-study-facts]").waitFor();
  console.log("PASS keyboard access and case-study navigation");
  await context.close();
} finally { await browser.close(); }
