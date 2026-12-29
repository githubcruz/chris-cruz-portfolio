// Run against a production build or preview. Playwright setup: audit-portfolio.mjs.
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {portfolioSearchEntries,searchPortfolio} from "../src/data/portfolioSearch.js";
import {creativeProjects} from "../src/data/creativeProjects.js";
const base=process.argv[2]||"http://localhost:3000";
assert.equal(new Set(portfolioSearchEntries.map(item=>item.href)).size,portfolioSearchEntries.length);
for(const project of creativeProjects)assert.ok(searchPortfolio(project.title).some(item=>item.href==="/creative/"+project.slug));
assert.ok(searchPortfolio("raices real estate").some(item=>item.href==="/creative/raices-real-estate"));
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const cases=[["meta-blueprint","meta-image-privacy",10],["meta-image-privacy","bart-fare-gates",8],["bart-fare-gates","meta-blueprint",10]];
async function load(page,path){
 const r=await page.goto(base+path,{waitUntil:"domcontentloaded"});
 assert.equal(r?.status(),200);
 await page.locator("nav.portfolio-sidebar time[datetime]").waitFor({state:"attached"});
}
try{
 for(const width of [320,390,768,1024,1440]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
  const page=await ctx.newPage();
  await load(page,"/");
  const home=page.locator("main.portfolio-home");
  assert.equal(await home.locator("#work-section h3").count(),1);
  assert.equal(await home.getByRole("link",{name:"View featured work",exact:true}).getAttribute("href"),"#work-section");
  assert.ok(await home.locator("#work-section").evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#creative-highlights-section"))&Node.DOCUMENT_POSITION_FOLLOWING)));
  assert.ok(await home.locator("nav.portfolio-sidebar .portfolio-sidebar-item").evaluateAll(items=>items.every(item=>{
   const r=item.getBoundingClientRect(),icon=item.querySelector("svg"),style=getComputedStyle(icon);
   return r.width>=43.5&&r.height>=43.5&&style.width==="24px"&&style.height==="24px"&&parseFloat(style.strokeWidth)===1.5;
  })),width+" navigation sizing and icon stroke");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+" home overflow");
  if(width>=1024){
   const rail=page.getByRole("navigation",{name:"On this page"});
   await rail.waitFor();
   assert.deepEqual(await rail.getByRole("button").evaluateAll(buttons=>buttons.map(b=>b.getAttribute("aria-label"))),["Jump to Overview","Jump to Experience","Jump to Selected work","Jump to Creative work","Jump to Capabilities","Jump to Lab","Jump to Contact"]);
  }
  for(const [slug,next,count] of cases){
   await load(page,"/projects/"+slug);
   const original=page.locator("[data-case-study-chapters]");
   const chapters=await original.locator("a[data-chapter-label]").evaluateAll(links=>links.map(a=>({id:a.hash.slice(1),label:a.dataset.chapterLabel})));
   assert.equal(chapters.length,count);
   if(slug==="meta-blueprint"){
    assert.deepEqual(chapters.find(chapter=>chapter.id==="outcome"),{id:"outcome",label:"Results & impact"});
    const shortcut=page.locator('a[href="#outcome"]:not([data-chapter-label])').filter({hasText:"Results & impact"}).first();
    assert.equal(await shortcut.count(),1);
    const shortcutStyle=await shortcut.evaluate(el=>({color:getComputedStyle(el).color,bg:getComputedStyle(el).backgroundColor,height:el.getBoundingClientRect().height}));
    assert.equal(shortcutStyle.color,"rgb(0, 88, 201)");
    assert.equal(shortcutStyle.bg,"rgb(237, 240, 255)");
    assert.ok(shortcutStyle.height>=43.5);
    await shortcut.focus();
    await shortcut.press("Enter");
    await page.waitForURL("**#outcome");
    await page.waitForFunction(()=>{const r=document.getElementById("outcome").getBoundingClientRect();return r.top>=0&&r.top<innerHeight/2});
    assert.equal(await page.evaluate(()=>document.activeElement.id),"outcome");
   }
   if(slug==="meta-image-privacy"){
    const persona=page.locator("#safeshare-user");
    assert.equal(await persona.locator("figure").count(),1);
    assert.equal(await persona.locator("h3").count(),0);
    assert.match(await persona.locator("figcaption").innerText(),/Illustrative design persona, not a research participant/);
    const exploration=page.locator("#safeshare-exploration");
    assert.match(await exploration.getByText("My contribution:",{exact:true}).locator("..").innerText(),/designed the proposed author and viewer interaction states/);
    assert.equal(await exploration.getByText("Direction selected",{exact:true}).count(),1);
    assert.equal(await exploration.getByText("Trade-off",{exact:true}).count(),1);
    const notice=page.getByRole("complementary",{name:"Context for the original concept artwork"});
    assert.match(await notice.innerText(),/aspiration, not verified platform behavior/);
    assert.match(await notice.innerText(),/exploratory concept rather than a requirement/);
    assert.equal(await page.locator('#safeshare-solution a[href="/safeshare/ui-flow-final.webp"]').count(),2);
    for(const selector of ["#safeshare-challenge p","#safeshare-exploration p"]){
     assert.equal(await page.locator(selector).first().evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
    }
    const collection=page.getByRole("region",{name:"Four SafeShare feed-post interaction screens and a separate Stories activity concept"});
    assert.equal(await collection.getByRole("listitem").count(),5);
    assert.deepEqual(await collection.locator("h3").allTextContents(),["Choose a photo","Set protection","View the post","Explain the restriction","Explore Stories feedback"]);
    assert.match(await collection.getByRole("listitem").last().innerText(),/not a continuation of the feed-post flow/);
    assert.equal(await collection.getByRole("link").last().getAttribute("href"),"/safeshare/safeshare-05-activity.webp");
    assert.ok(await collection.evaluate(el=>el.scrollWidth>=el.clientWidth));
   }
   if(slug==="bart-fare-gates"){
    const overview=page.getByRole("group",{name:"2019 concept test preferences"});
    assert.equal(await overview.getByRole("heading",{name:"2019 concept testing — participant preferences"}).count(),1);
    const reader=overview.getByText("Preferred top-mounted reader",{exact:true}).locator("..");
    const gate=overview.getByText("Preferred single gate",{exact:true}).locator("..");
    assert.match(await reader.innerText(),/25 of 26[\s\S]*26 participants/);
    assert.match(await gate.innerText(),/63\.6%[\s\S]*22 participants/);
    assert.match(await overview.innerText(),/not measurements of station performance/);
    assert.doesNotMatch(await overview.innerText(),/92\.3%/);
    const discovery=page.locator("#bart-research");
    assert.match(await discovery.innerText(),/narrowed its design exploration to station entrances/);
    assert.equal(await discovery.locator("figure").count(),2);
    const results=page.locator("#bart-results");
    assert.match(await results.innerText(),/I helped develop the usability-test questions, conduct UX testing, and analyze participant preferences/);
    const cards=await results.locator("figure figcaption").allTextContents();
    assert.equal(cards.length,4);
    assert.match(cards[0],/63\.6%/);
    assert.match(cards[1],/25 of 26/);
    assert.match(cards[2],/92\.3%/);
    assert.match(cards[3],/53\.8%/);
    assert.match(await results.innerText(),/archived summary does not establish sample sizes/);
    assert.equal(await page.locator("#bart-iteration h3").count(),1);
    assert.match(await page.locator("#bart-iteration").innerText(),/sliding doors remained a narrower preference/);
    for(const locator of [page.locator("#bart-research p").first(),discovery.getByRole("link",{name:"Original source ↗"}).first(),page.getByRole("link",{name:"Explore the concept tests ↓"})]){
     assert.equal(await locator.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
    }
    assert.equal(await discovery.getByText("Redrawn from the archived 2019 project materials.").first().evaluate(el=>getComputedStyle(el).color),"rgb(83, 98, 115)");
    assert.equal(await discovery.getByText("Redrawn from the archived 2019 project materials.").first().evaluate(el=>getComputedStyle(el).fontSize),"14px");
   }
   const menu=page.locator("details:has(nav[aria-label='Case study chapter navigation'])");
   await page.evaluate(id=>{const target=document.getElementById(id);window.scrollTo(0,target.getBoundingClientRect().top+window.scrollY-90)},chapters[1].id);
   await page.waitForFunction(()=>document.querySelector("details:has(nav[aria-label='Case study chapter navigation'])")?.dataset.visible==="true");
   await menu.locator("summary").click();
   assert.equal(await menu.locator("nav a").count(),count+1);
   await page.waitForFunction(id=>document.querySelector("nav[aria-label='Case study chapter navigation'] a[aria-current='location']")?.hash==="#"+id,chapters[1].id);
   const rect=await menu.locator("nav").boundingBox();
   assert.ok(rect.x>=0&&rect.x+rect.width<=width+1);
   await menu.locator("nav a").last().click();
   await page.waitForURL("**#"+chapters.at(-1).id);
   assert.equal(await page.evaluate(()=>document.activeElement.id),chapters.at(-1).id);
   assert.equal(await menu.evaluate(el=>el.open),false);
   const nextLink=page.locator('nav[aria-label="Continue exploring projects"] a[href="/projects/'+next+'"]');
   assert.equal(await nextLink.count(),1);
   if(slug==="meta-blueprint") assert.equal(await nextLink.locator("strong").innerText(),"SafeShare — Screenshot Protection");
   await nextLink.scrollIntoViewIfNeeded();
   const box=await nextLink.boundingBox();
   assert.ok(box.x>=-1&&box.x+box.width<=width+1);
   await nextLink.locator("img").evaluate(img=>img.decode());
   assert.ok(await nextLink.locator("img").evaluate(img=>img.naturalWidth>0));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=2));
   console.log("PASS",width,slug,"chapter tracking, jump, next preview");
  }
  await load(page,"/about");
  const about=page.locator("#about-section");
  assert.match(await about.innerText(),/I served in the U\.S\. Air Force/);
  assert.match(await about.innerText(),/responsive HTML\/CSS/);
  assert.match(await about.innerText(),/running or exploring somewhere new with my family/);
  assert.equal(await about.getByRole("link",{name:"View Résumé",exact:true}).getAttribute("href"),"/resume");
  assert.equal(await about.getByRole("link",{name:"Explore case studies",exact:true}).getAttribute("href"),"/projects");
  assert.equal(await about.getByRole("img",{name:"Illustrated Chris Cruz designer badge"}).count(),1);
  const toolkit=about.getByRole("region",{name:"Design & development toolkit"});
  const core=toolkit.getByRole("list",{name:"Core tools"});
  assert.deepEqual(await core.locator("li").allTextContents(),["Figma","HTML5","CSS","GitHub","Framer","After Effects"]);
  const remaining=toolkit.getByRole("list",{name:"Additional tools"});
  assert.deepEqual(await remaining.locator("li").allTextContents(),["Sketch","Premiere Pro","Photoshop","Illustrator","Procreate"]);
  assert.equal(await toolkit.getByRole("link",{name:"Explore the Lab",exact:true}).getAttribute("href"),"/lab");
  assert.match(await toolkit.innerText(),/Figma AI and Google Stitch/);
  assert.equal(await toolkit.getByRole("button",{name:"Pause scrolling and show all tools"}).count(),0);
  for(const list of [core,remaining]){
   assert.ok(await list.evaluate(el=>[...el.querySelectorAll("li")].every(li=>{const r=li.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.width>0})));
  }
  const experience=about.getByRole("region",{name:"Experience"});
  assert.deepEqual(await experience.locator("ol li p:first-of-type").allTextContents(),["Creative Designer","Content Developer","Production Assistant"]);
  assert.match(await experience.innerText(),/6\+ years of professional growth/);
  assert.match(await experience.innerText(),/Staff Sergeant/);
  for(const el of [about.getByText("About Me",{exact:true}),toolkit.getByRole("heading",{name:"Design & development toolkit"}),experience.getByRole("heading",{name:"Experience"}),about.getByRole("link",{name:"Explore case studies",exact:true})]){
   assert.equal(await el.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  }
  assert.equal(await page.getByRole("navigation",{name:"On this page",exact:true}).count(),0);
  assert.equal(await page.locator("html").getAttribute("data-section-rail"),null);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=2));
  console.log("PASS",width,"About narrative, CTAs, toolkit, experience, contrast and rail");
  await ctx.close();
 }
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
 const page=await context.newPage();
 await load(page,"/");
 const sidebarSearch=page.locator('nav[aria-label="Main navigation"] button[aria-label="Search portfolio"]');
 await sidebarSearch.click();
 const dialog=page.getByRole("dialog",{name:"Search portfolio"});
 const input=dialog.getByRole("searchbox");
 await dialog.waitFor({state:"visible"});
 assert.equal(await dialog.locator("a").count(),portfolioSearchEntries.length);
 assert.equal(await dialog.getByRole("region",{name:"Creative projects"}).locator("a").count(),creativeProjects.length);
 // A typed search must close on the first Escape and restore its trigger.
 await input.fill("Blueprint");
 assert.equal(await dialog.getByRole("link",{name:"Meta Blueprint",exact:true}).count(),1);
 await input.press("Escape");
 await dialog.waitFor({state:"hidden"});
 assert.ok(await sidebarSearch.evaluate(el=>el===document.activeElement));
 await sidebarSearch.click();
 await dialog.waitFor({state:"visible"});
 await input.fill("Optik");
 assert.equal(await dialog.getByRole("link",{name:"Optik",exact:true}).getAttribute("href"),"/creative/optik");
 await input.fill("raices real estate");
 assert.equal(await dialog.getByRole("link",{name:"Raíces Real Estate",exact:true}).getAttribute("href"),"/creative/raices-real-estate");
 await input.fill("safeshare");
 assert.equal(await dialog.locator("a").count(),1);
 await input.press("ArrowDown");
 assert.ok(await page.evaluate(()=>document.activeElement.getAttribute("href")==="/projects/meta-image-privacy"));
 await page.keyboard.press("Escape");
 await dialog.waitFor({state:"hidden"});
 assert.ok(await sidebarSearch.evaluate(el=>el===document.activeElement));
 await page.keyboard.press("Control+k");
 await input.fill("zzzz-no-result");
 assert.equal(await dialog.locator("a").count(),0);
 await input.fill("Air Drone Visuals");
 await input.press("Enter");
 await page.waitForURL("**/creative/drone-emblem");
 await dialog.waitFor({state:"hidden"});
 await page.keyboard.press("Control+k");
 await input.fill("resume");
 assert.equal(await dialog.locator("a").count(),1);
 await input.press("Enter");
 await page.waitForURL("**/resume");
 await dialog.waitFor({state:"hidden"});
 await page.keyboard.press("Meta+k");
 await input.fill("binary");
 await dialog.getByRole("link",{name:"Binary signal"}).click();
 await page.waitForURL("**/lab/binary-signal");
 // The recruiter-specific landing pages share the same search controls.
 for(const path of ["/visual-design","/product-design"]){
  await load(page,path);
  await sidebarSearch.click();
  await dialog.waitFor({state:"visible"});
  await input.fill("Blueprint");
  assert.equal(await dialog.getByRole("link",{name:"Meta Blueprint",exact:true}).getAttribute("href"),"/projects/meta-blueprint");
  await input.press("Escape");
  await dialog.waitFor({state:"hidden"});
  assert.ok(await sidebarSearch.evaluate(el=>el===document.activeElement));
  await page.keyboard.press("Control+k");
  await dialog.waitFor({state:"visible"});
  await dialog.getByRole("button",{name:"Close search"}).click();
  await dialog.waitFor({state:"hidden"});
 }
 await context.close();
 const motionContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 const motionPage=await motionContext.newPage();
 await load(motionPage,"/");
 await motionPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor();
 const featured=motionPage.locator("#work-section");
 const preview=featured.locator("video");
 if(await preview.count()){
  await featured.getByRole("button",{name:"Play Meta Blueprint video preview"}).scrollIntoViewIfNeeded();
  assert.ok(await preview.evaluate(v=>v.paused&&!v.getAttribute("src")),"Featured video should not load before activation");
 }

 await motionPage.locator('nav.portfolio-sidebar a[href="/about"]').click();
 await motionPage.waitForURL("**/about");
 await motionPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor({state:"detached"});
 await motionPage.waitForFunction(()=>!document.documentElement.hasAttribute("data-section-rail"));
 const toolsRegion=motionPage.getByRole("region",{name:"Design & development toolkit"});
 const coreList=toolsRegion.getByRole("list",{name:"Core tools"});
 assert.equal(await coreList.locator("li").count(),6);
 await toolsRegion.getByRole("button",{name:"Pause scrolling and show all tools"}).click();
 const extraList=toolsRegion.getByRole("list",{name:"Additional tools"});
 assert.equal(await extraList.locator("..").evaluate(el=>getComputedStyle(el).animationName),"none");
 assert.ok(await extraList.evaluate(el=>[...el.querySelectorAll("li")].every(li=>{const r=li.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.width>0})));
 await toolsRegion.getByRole("button",{name:"Resume scrolling tools"}).click();
 assert.notEqual(await extraList.locator("..").evaluate(el=>getComputedStyle(el).animationName),"none");
 await motionPage.locator('nav.portfolio-sidebar a[href="/"]').first().click();
 await motionPage.waitForURL(base+"/");
 await motionPage.getByRole("navigation",{name:"On this page",exact:true}).waitFor();
 await motionContext.close();
 console.log("PASS About motion controls and rail removal/restoration across client navigation");
 const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
 const mp=await mobile.newPage();
 await load(mp,"/lab");
 await mp.locator('footer button[aria-label="Search portfolio"]').click();
 await mp.getByRole("searchbox").fill("Pekaboo");
 await mp.getByRole("link",{name:"Pekaboo",exact:true}).click();
 await mp.waitForURL("**/creative/pekaboo");
 await mp.locator('footer button[aria-label="Search portfolio"]').click();
 await mp.getByRole("searchbox").fill("BART");
 await mp.getByRole("link",{name:"BART Fare Gates",exact:true}).click();
 await mp.waitForURL("**/projects/bart-fare-gates");
 await mobile.close();
 console.log("PASS search trigger, keyboard shortcuts, empty results, focus restoration, routing, mobile search");
} finally {await browser.close()}
