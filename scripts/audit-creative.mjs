// Run against a production build or preview. Playwright setup matches audit-portfolio.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { creativeProjects } from "../src/data/creativeProjects.js";
import { creativeMedia } from "../src/data/creativeMedia.js";
import { editorialProjects, selectedCreativeSlugs, getCreativeProjectsInEditorialOrder, getCreativeCover, getEditorialArtwork } from "../src/data/creativeEditorial.js";

const base=process.argv[2]||"http://localhost:3000";
const ordered=getCreativeProjectsInEditorialOrder(creativeProjects);
assert.deepEqual(selectedCreativeSlugs,["raices-real-estate","elite-barbershop","optik","pekaboo"]);
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const artworkCredit=media=>media.type==="Conceptual application"?"Concept mockup":media.type==="Independent redesign"?"Independent redesign":"Original artwork";
// Next Image may serve a responsive rendition; decode its source URL for asset identity checks.
const previewSource=src=>{const url=new URL(src,"https://portfolio.test");return url.pathname==="/_next/image" ? url.searchParams.get("url") : url.pathname+url.search;};
const originalPath=media=>media.src.includes("/cleaned/")?media.src.replace("/cleaned/","/work/"):media.src;

async function navigate(page,path){
 const response=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded"});
 assert.equal(response?.status(),200,path);
 await page.locator("nav.portfolio-sidebar time[datetime]").waitFor({state:"attached"});
 await page.evaluate(()=>document.fonts.ready);
}
async function assertFits(page){
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=2),"Horizontal overflow");
}
async function auditGallery(page,width) {
 await navigate(page,"/creative");
 const selected=page.getByRole("region",{name:"Selected creative work"});
 const more=page.getByRole("region",{name:"More creative work"});
 assert.deepEqual(await selected.locator("article a").evaluateAll(links=>links.map(a=>a.getAttribute("href"))),selectedCreativeSlugs.map(slug=>"/creative/"+slug));
 assert.deepEqual(await more.locator("article a").evaluateAll(links=>links.map(a=>a.getAttribute("href"))),ordered.slice(selectedCreativeSlugs.length).map(p=>"/creative/"+p.slug));
 assert.equal(await selected.locator("article").count(),4);
 assert.equal(await more.locator("article").count(),6);
 assert.equal(await page.getByText("Cover: concept mockup",{exact:true}).count(),0);
 assert.deepEqual(await selected.locator("[data-delivery-status]").allTextContents(),ordered.filter(p=>p.evidence).map(p=>p.evidence.cardNote));
 assert.match(await page.locator("#portfolio-content-start").innerText(),/Client work, student projects and independent concepts are labeled throughout the gallery/);
 const intro=page.locator("#portfolio-content-start header p").last();
 const crossLink=page.locator('#portfolio-content-start header a[href="/projects"]');
 assert.equal(await crossLink.count(),1);
 const paragraphBox=await intro.boundingBox(),linkBox=await crossLink.boundingBox();
 assert.ok(linkBox.y>=paragraphBox.y+paragraphBox.height-1);
 assert.ok(Math.abs(linkBox.x-paragraphBox.x)<=1);
 assert.ok(linkBox.height>=43.5);
 assert.equal(await crossLink.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
 const first=selected.locator("article a").first();
 const second=selected.locator("article a").nth(1);
 assert.equal(await first.locator("img").getAttribute("loading"),"eager");
 assert.equal(await selected.locator("article img").nth(2).getAttribute("loading"),"lazy");
 assert.ok(await more.locator("article img").evaluateAll(imgs=>imgs.every(img=>img.loading==="lazy")));
 assert.equal(previewSource(await first.locator("img").getAttribute("src")),getCreativeCover(selectedCreativeSlugs[0]).src);
 const firstRect=await first.boundingBox(),secondRect=await second.boundingBox();
 if(width>=768) assert.ok(Math.abs(firstRect.y-secondRect.y)<=1&&secondRect.x>firstRect.x);
 else assert.ok(secondRect.y>=firstRect.y+firstRect.height-1);
 await first.focus();
 assert.equal(await first.evaluate(el=>getComputedStyle(el).outlineColor),"rgb(0, 88, 201)");
 assert.equal(await first.locator("img").evaluate(el=>getComputedStyle(el).transform),"none");
 await assertFits(page);
}

async function auditDetail(page,project,checkLightbox=false){
 await navigate(page,"/creative/"+project.slug);
 const content=page.locator("article#portfolio-content-start");
 assert.deepEqual(await content.locator("h2").allTextContents(),["Brief & role","Creative direction","Visual system & applications","Status & next project"]);
 const brief=content.locator('section[aria-labelledby="creative-brief-role"]');
 const direction=content.locator('section[aria-labelledby="design-direction"]');
 const status=content.locator('section[aria-labelledby="creative-status-next"]');
 assert.ok((await brief.innerText()).includes(project.concept?.brief??project.details[0]));
 assert.ok((await brief.innerText()).includes(project.role));
 assert.ok((await brief.innerText()).includes(project.status));
 const evidence=brief.getByRole("navigation",{name:"Project evidence"});
 assert.equal(await evidence.count(),project.evidence?1:0);
 if(project.evidence){
  const links=evidence.getByRole("link");
  assert.deepEqual(await links.evaluateAll(items=>items.map(a=>a.getAttribute("href"))),project.evidence.links.map(item=>item.href));
  for(const item of project.evidence.links) assert.equal(await content.locator(item.href).count(),1);
  for(const link of await links.all()) assert.ok((await link.boundingBox()).height>=43.5);
 }
 assert.ok((await direction.innerText()).includes(project.concept?.solution??project.details[1]));
 assert.ok((await status.innerText()).includes(project.details[2]));
 assert.equal(await content.locator("#creative-brief-role").evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
 const layout=editorialProjects[project.slug];
 const cover=getCreativeCover(project.slug);
 const openingArt=layout.openingArt?getEditorialArtwork(project.slug,layout.openingArt):null;
 const shown=new Set([layout.cover,...(openingArt?[openingArt.index]:[]),...layout.groups.flatMap(group=>group.rows.flat()),...(layout.exclude??[])]);
 const mainMedia=[openingArt,cover,...layout.groups.flatMap(group=>group.rows.flat().map(index=>getEditorialArtwork(project.slug,index)))].filter(Boolean);
 const archivalMedia=creativeMedia[project.slug].filter(media=>!shown.has(media.index)).map(media=>getEditorialArtwork(project.slug,media.index));
 const expected=mainMedia.concat(archivalMedia);
 const links=content.locator('a[aria-label^="View full-size image: "]').filter({hasNot:page.getByRole("img",{name:"Actual Raíces website homepage",exact:true})});
 const actual=await links.evaluateAll(elements=>elements.map(el=>({
   src:el.querySelector("img")?.getAttribute("src"),
   href:el.getAttribute("href"),
   credit:el.closest("figure")?.querySelector("figcaption")?.textContent,
 })));
 assert.equal(actual.length,expected.length,project.slug);
 for(let i=0;i<expected.length;i++){
  assert.equal(previewSource(actual[i].src),expected[i].src);
  assert.equal(actual[i].href,originalPath(expected[i]));
  assert.ok(actual[i].credit.includes(artworkCredit(expected[i])),project.slug+" artwork credit missing");
 }
 const next=ordered[(ordered.findIndex(item=>item.slug===project.slug)+1)%ordered.length];
 assert.equal(await content.getByRole("navigation",{name:"Creative project navigation"}).getByRole("link",{name:/Next project:/}).getAttribute("href"),"/creative/"+next.slug);
 assert.ok(await content.locator('section[aria-labelledby="creative-visual-system"] img').evaluateAll(imgs=>imgs.every(img=>img.loading==="lazy")));
 if(layout.website){
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Logo & typography system","From identity to website.","One system, three campaign needs"]);
  assert.match(await visual.getByRole("region",{name:"Logo & typography system"}).innerText(),/Display serif:[\s\S]*Sans-serif:/);
  const shield=visual.getByRole("img",{name:"Raíces Real Estate — original shield monogram"});
  assert.ok((await shield.boundingBox()).width<=220.5,"Shield should remain compact");
  const website=visual.getByRole("region",{name:"From identity to website."});
  assert.match(await website.innerText(),/designed and developed[\s\S]*property search[\s\S]*direct contact/);
  const opening=content.locator("[data-creative-opening]");
  const homepage=opening.getByRole("img",{name:"Actual Raíces website homepage"});
  const mark=opening.getByRole("link",{name:/View full-size image: Raíces Real Estate — full wordmark/});
  assert.equal(await homepage.count(),1);
  assert.equal(await content.getByRole("img",{name:"Actual Raíces website homepage"}).count(),1);
  const markBox=await mark.boundingBox(), homeBox=await homepage.locator("xpath=..").boundingBox();
  if(page.viewportSize().width>=1100) assert.ok(Math.abs(markBox.y-homeBox.y)<=2&&homeBox.x>markBox.x,"Opening should present mark and website side by side");
  else assert.ok(homeBox.y>=markBox.y+markBox.height,"Opening should stack at smaller widths");
  assert.deepEqual(await website.locator("dl dt").allTextContents(),["Property discovery","Agent story & contact","English & Spanish"]);
  assert.equal(await homepage.getAttribute("width"),"2048");
  assert.equal(await homepage.getAttribute("height"),"1138");
  const capture=website.getByRole("img",{name:"Full-page Raíces website capture"});
  assert.equal(await capture.getAttribute("width"),"1538");
  assert.equal(await capture.getAttribute("height"),"8024");
  assert.equal(await website.getByLabel("Scroll through the original Raíces website capture").count(),1);
  const liveLink=website.getByRole("link",{name:/Visit current client website/});
  assert.equal(await liveLink.getAttribute("href"),project.external.url);
  assert.ok((await liveLink.boundingBox()).height>=43.5);
  assert.equal(await liveLink.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  assert.equal(await direction.locator('[data-palette-swatch="#FFFFFF"]').evaluate(el=>getComputedStyle(el).borderTopColor),"rgb(122, 134, 148)");
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.equal(await visual.locator("details summary").innerText(),"More property campaigns (9)");
  const campaign=visual.getByRole("region",{name:"One system, three campaign needs"});
  assert.deepEqual(await campaign.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Coming-soon listing photo grid","Property photo carousel graphic","First-quarter year-in-review social graphic"]);
  assert.deepEqual(await campaign.locator("figcaption > span:first-child").allTextContents(),["01 · Property announcement","02 · Agent & property story","03 · Editorial recap"]);
  assert.match(await brief.innerText(),/family legacy and long-term equity[\s\S]*responsive website, property listings and recurring campaigns/);
  assert.match(await direction.innerText(),/full wordmark with a compact monogram/);
  assert.match(await campaign.innerText(),/Property announcements give photography the most space/);
  assert.match(await status.innerText(),/Delivered a complete client identity, a website that went live[\s\S]*not measured design outcomes/);
  for(const img of await campaign.locator("img").all()){
   await img.scrollIntoViewIfNeeded();
   await img.evaluate(el=>el.decode());
   assert.ok(await img.evaluate(el=>el.naturalWidth>0));
  }
 }
 if(project.slug==="elite-barbershop"){
  assert.match(await brief.innerText(),/barbershop is currently under development/i);
  assert.match(await status.innerText(),/signage, apparel and collateral are concept applications[\s\S]*not a launched service/);
  assert.match(await direction.innerText(),/custom script[\s\S]*condensed uppercase sans-serif[\s\S]*legibility/);
  const opening=content.locator("[data-creative-opening]");
  assert.deepEqual(await opening.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Original Elite script logo","Storefront signage mockup"]);
  assert.match(await opening.locator("figure").nth(0).locator("figcaption").innerText(),/Original artwork/);
  assert.match(await opening.locator("figure").nth(1).locator("figcaption").innerText(),/Concept mockup/);
  const script=opening.getByRole("img",{name:"Original Elite script logo",exact:true});
  const concept=opening.getByRole("img",{name:"Storefront signage mockup",exact:true});
  assert.equal(await script.evaluate(el=>getComputedStyle(el).objectFit),"contain");
  assert.ok(await script.evaluate(el=>parseFloat(getComputedStyle(el).paddingBottom)>=24),"Script logo needs breathing room");
  const scriptBox=await script.boundingBox(),conceptBox=await concept.boundingBox();
  if(page.viewportSize().width>=1100) assert.ok(Math.abs(scriptBox.y-conceptBox.y)<=1&&conceptBox.x>scriptBox.x);
  else assert.ok(conceptBox.y>=scriptBox.y+scriptBox.height-1);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Identity & lettering","Storefront & signage","Print & merchandise","From storefront to booking."]);
  const mediumLabels=region=>region.locator("figure img").evaluateAll(imgs=>imgs.map(img=>img.alt));
  assert.deepEqual(await mediumLabels(visual.getByRole("region",{name:"Identity & lettering"})),["Original logo exploration board","Signage lettering directions","Alternate wordmark directions"]);
  assert.deepEqual(await mediumLabels(visual.getByRole("region",{name:"Storefront & signage"})),["Alternate storefront mockup","Shop poster and signage concept"]);
  assert.deepEqual(await mediumLabels(visual.getByRole("region",{name:"Print & merchandise"})),["Business card mockup","Apparel mockup","Barber cape mockup"]);
  const digital=visual.getByRole("region",{name:"From storefront to booking."});
  assert.match(await digital.innerText(),/proposed, not launched[\s\S]*not a live booking flow/i);
  assert.deepEqual(await digital.locator("ol li h4").allTextContents(),["Recognize the brand","Understand the services","Choose how to book"]);
  assert.equal(await digital.locator("a,button").count(),0);
  assert.equal(await direction.locator('[data-palette-swatch="#FFFFFF"]').evaluate(el=>getComputedStyle(el).borderTopColor),"rgb(122, 134, 148)");
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="optik"){
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["The eye-inspired identity","Digital product & UI explorations","Campaigns & brand applications"]);
  const identity=visual.getByRole("region",{name:"The eye-inspired identity"});
  assert.deepEqual(await identity.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Logo and icon explorations","Optik color palette and typography direction","Optik primary, stacked, reverse and app-icon variations"]);
  assert.match(await identity.innerText(),/Avenir Next[\s\S]*#0072FC[\s\S]*reverse mark[\s\S]*app icon/);
  const ui=visual.getByRole("region",{name:"Digital product & UI explorations"});
  assert.deepEqual(await ui.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["UX wireframes","Mobile interface concepts","Mobile screen explorations"]);
  assert.match(await ui.innerText(),/sign-in[\s\S]*left and right eye metrics[\s\S]*image capture[\s\S]*photo review/);
  const boards=ui.locator("figure img");
  const width=(await ui.boundingBox()).width;
  for(let i=0;i<3;i++){
   const board=boards.nth(i);
   assert.equal(await board.getAttribute("width"),"2016");
   assert.equal(await board.getAttribute("height"),"1134");
   assert.ok((await board.boundingBox()).width>=width-3,"Original UI boards should fill the available width");
   assert.match(await ui.locator("figure").nth(i).locator("figcaption").innerText(),/Original artwork/);
  }
  assert.equal(await visual.getByRole("img",{name:"Optik primary eye logo and wordmark",exact:true}).count(),0);
  assert.equal(await visual.getByRole("img",{name:"Eye-inspired logo design rationale",exact:true}).count(),0);
  assert.equal(await visual.locator("details summary").innerText(),"Earlier campaign and packaging explorations (2)");
  assert.match(await status.innerText(),/no live product or retail service/);
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="pekaboo"){
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Character & logo","Beauty packaging & campaigns"]);
  assert.match(await direction.innerText(),/Broadacre[\s\S]*rounded geometry[\s\S]*Hot pink[\s\S]*separate visual interpretations/);
  const character=visual.getByRole("region",{name:"Character & logo"});
  assert.match(await character.innerText(),/Changing the hairstyle[\s\S]*keeps the mascot recognizable/);
  const logo=character.getByRole("img",{name:"Main Pekaboo logo",exact:true});
  const explorations=character.getByRole("img",{name:"Original character logo explorations",exact:true});
  const logoBox=await logo.boundingBox(),explorationsBox=await explorations.boundingBox();
  if(page.viewportSize().width>=768) assert.ok(Math.abs(logoBox.y-explorationsBox.y)<=1&&explorationsBox.x>logoBox.x);
  else assert.ok(explorationsBox.y>=logoBox.y+logoBox.height-1);
  const beauty=visual.getByRole("region",{name:"Beauty packaging & campaigns"});
  const packaging=beauty.getByRole("link",{name:"View full-size image: Nail polish and beauty packaging concepts"});
  assert.equal(await packaging.locator("[data-artwork-panel]").count(),1);
  assert.equal(await packaging.getAttribute("href"),"/creative-media/portfolio/065_pekaboo-nail-polish-packaging.webp");
  const retail=beauty.getByRole("link",{name:"View full-size image: Brand applications and retail collateral"});
  assert.deepEqual(await retail.locator("[data-artwork-panel]").evaluateAll(panels=>panels.map(p=>p.dataset.artworkPanel)),layout.panels[64].map(panel=>panel.label));
  assert.equal(await retail.getAttribute("href"),"/creative-media/portfolio/064_pekaboo-brand-applications.webp");
  assert.equal(await beauty.getByRole("img",{name:"Branded shopping bag concept",exact:true}).count(),1);
  assert.ok(!(await beauty.locator("img").evaluateAll(imgs=>imgs.map(img=>img.getAttribute("src")))).map(previewSource).includes("/creative-media/portfolio/062_pekaboo-shopping-bag.webp"));
  for(const panel of await beauty.locator("[data-artwork-panel]").all()){
   assert.equal(await panel.evaluate(el=>getComputedStyle(el).overflow),"hidden");
   assert.ok(await panel.evaluate(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0));
  }
  assert.match(await status.innerText(),/Packaging shown as concept applications/);
  assert.equal(await direction.locator('[data-palette-swatch="#FFFFFF"]').evaluate(el=>getComputedStyle(el).borderTopColor),"rgb(122, 134, 148)");
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="the-mexican-museum"){
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Emblem & identity system","Exhibitions & cultural campaigns"]);
  const identity=visual.getByRole("region",{name:"Emblem & identity system"});
  assert.deepEqual(await identity.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Museum redesign brand guideline presentation"]);
  assert.match(await identity.innerText(),/classic serif display type[\s\S]*modern sans-serif[\s\S]*green, red, magenta, turquoise and yellow[\s\S]*black and white grounds/);
  const emblem=identity.getByRole("link",{name:/View standalone emblem & wordmark/});
  assert.equal(await emblem.getAttribute("href"),getEditorialArtwork(project.slug,66).src);
  assert.match(await identity.innerText(),/Independent redesign/);
  assert.equal(await emblem.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  assert.ok((await emblem.boundingBox()).height>=43.5);
  const applications=visual.getByRole("region",{name:"Exhibitions & cultural campaigns"});
  assert.deepEqual(await applications.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Arte Cultura Herencia exhibition poster concept","Admission ticket and member pass concepts","Mexican heritage cultural campaign banner"]);
  const posterBox=await applications.locator("img").first().boundingBox(),passBox=await applications.locator("img").nth(1).boundingBox();
  if(page.viewportSize().width>=768)assert.ok(Math.abs(posterBox.y-passBox.y)<=1&&passBox.x>posterBox.x);
  else assert.ok(passBox.y>=posterBox.y+posterBox.height-1);
  const bannerBox=await applications.locator("img").nth(2).boundingBox();
  assert.ok(bannerBox.width>=(await applications.boundingBox()).width-3);
  assert.match(await brief.innerText(),/Independent redesign — not commissioned or affiliated/);
  assert.match(await status.innerText(),/not commissioned by or affiliated with the museum/);
  const museumLink=brief.getByRole("link",{name:/Visit The Mexican Museum/});
  assert.equal(await museumLink.getAttribute("href"),project.external.url);
  assert.equal(await museumLink.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="steamboat"){
  assert.match(await brief.innerText(),/The goal was to preserve the original bowl mark/);
  assert.ok(!(await brief.innerText()).includes("Keep the original bowl logo"));
  assert.match(await brief.innerText(),/digital ordering and website explorations/);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["The bowl & identity system","Restaurant experience"]);
  const identity=visual.getByRole("region",{name:"The bowl & identity system"});
  assert.deepEqual(await identity.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Steamboat logo","Steamboat logo variations, black white red palette, and typography"]);
  const logo=identity.getByRole("img",{name:"Steamboat logo",exact:true});
  assert.ok((await logo.boundingBox()).width<=560.5,"Original logo should remain compact");
  assert.match(await identity.innerText(),/bold condensed display serif[\s\S]*supporting sans-serif[\s\S]*#E60023/);
  const experience=visual.getByRole("region",{name:"Restaurant experience"});
  const labels=["Steamboat restaurant menu concept with original bowl logo","Steamboat takeout packaging and branded shopping bag concept","Original digital menu and ordering interface concept","Original restaurant website concept","Steamboat staff apron, T-shirt and mug concept","Steamboat business card, loyalty card, coaster and table tent concepts"];
  assert.deepEqual(await experience.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),labels);
  assert.match(await experience.innerText(),/broth and ingredient selection[\s\S]*order action[\s\S]*website concept[\s\S]*navigation to the menu/);
  for(const [label,id] of [[labels[2],38],[labels[3],39]]){
   const link=experience.getByRole("link",{name:"View full-size image: "+label});
   assert.equal(await link.getAttribute("href"),getEditorialArtwork(project.slug,id).src);
   assert.match(await link.locator("xpath=..").locator("figcaption").innerText(),/Original artwork/);
  }
  const menuBox=await experience.locator("img").nth(0).boundingBox(),takeoutBox=await experience.locator("img").nth(1).boundingBox();
  const orderingBox=await experience.locator("img").nth(2).boundingBox(),websiteBox=await experience.locator("img").nth(3).boundingBox();
  if(page.viewportSize().width>=768){
   assert.ok(Math.abs(menuBox.y-takeoutBox.y)<=1&&takeoutBox.x>menuBox.x);
   assert.ok(Math.abs(orderingBox.y-websiteBox.y)<=1&&websiteBox.x>orderingBox.x);
  }else{
   assert.ok(takeoutBox.y>=menuBox.y+menuBox.height-1);
   assert.ok(websiteBox.y>=orderingBox.y+orderingBox.height-1);
  }
  assert.equal(await visual.getByRole("img",{name:"Refined original Steamboat bowl logo with flowing S-curve, wordmark and tagline",exact:true}).count(),0);
  assert.equal(await visual.getByRole("img",{name:"Steamboat promotional poster featuring the bowl icon and tagline",exact:true}).count(),0);
  assert.equal(await visual.locator("details summary").innerText(),"Earlier menu, icon and application explorations (5)");
  assert.match(await status.innerText(),/not live installations or services/);
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="foodpoint"){
  assert.match(await brief.innerText(),/The goal was to make discovering nearby food trucks/);
  assert.match(await direction.innerText(),/original student project[\s\S]*later identity direction[\s\S]*fork for food and a map pin/);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Fork-and-pin identity","Original UX and UI studies"]);
  const identity=visual.getByRole("region",{name:"Fork-and-pin identity"});
  assert.deepEqual(await identity.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Logo exploration","FoodPoint brand guidelines including palette, typography and logo variations"]);
  assert.match(await identity.innerText(),/target reticle[\s\S]*geometric sans-serif[\s\S]*#E53935[\s\S]*#F3F3F3/);
  const rationale=identity.getByRole("link",{name:/View additional brand rationale/});
  assert.equal(await rationale.getAttribute("href"),getEditorialArtwork(project.slug,101).src);
  assert.equal(await rationale.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  assert.ok((await rationale.boundingBox()).height>=43.5);
  assert.equal(await visual.getByRole("img",{name:"FoodPoint fork location pin primary identity logo and wordmark",exact:true}).count(),0);
  assert.equal(await visual.getByRole("img",{name:"FoodPoint primary logo, horizontal mark and app icon variations",exact:true}).count(),0);
  const ui=visual.getByRole("region",{name:"Original UX and UI studies"});
  assert.deepEqual(await ui.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Wireframe studies","Icon system","High-fidelity mobile UI"]);
  assert.match(await ui.innerText(),/earlier utensil-and-reticle identity[\s\S]*14 wireframes[\s\S]*Fourteen high-fidelity student UI studies/);
  const width=(await ui.boundingBox()).width;
  for(const [label,id] of [["Wireframe studies",49],["High-fidelity mobile UI",52]]){
   const board=ui.getByRole("img",{name:label,exact:true});
   assert.equal(await board.getAttribute("width"),"2500");
   assert.equal(await board.getAttribute("height"),"1406");
   assert.ok((await board.boundingBox()).width>=width-3,"Original screen boards should use the full available width");
   const link=ui.getByRole("link",{name:"View full-size image: "+label});
   assert.equal(await link.getAttribute("href"),getEditorialArtwork(project.slug,id).src);
   assert.match(await link.locator("xpath=..").locator("figcaption").innerText(),/Original artwork/);
  }
  assert.ok((await ui.getByRole("img",{name:"Icon system",exact:true}).boundingBox()).width<=560.5);
  assert.ok((await identity.getByRole("img",{name:"Logo exploration",exact:true}).boundingBox()).width<=560.5);
  assert.match(await status.innerText(),/vendor listings and ordering flows are illustrative, not a launched app/);
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="litter-free-foundation"){
  assert.match(await brief.innerText(),/The goal was to design an approachable civic identity/);
  assert.ok((await brief.innerText()).includes("Independent design concept"));
  assert.equal(await direction.getByRole("heading",{name:"Color palette & typography"}).count(),1);
  assert.deepEqual(await direction.locator("[data-palette-swatch]").evaluateAll(swatches=>swatches.map(el=>el.dataset.paletteSwatch)),["#87B610","#A7E4FF","#024100","#FFFFFF"]);
  assert.equal(await direction.locator('[data-palette-swatch="#FFFFFF"]').evaluate(el=>getComputedStyle(el).borderTopColor),"rgb(122, 134, 148)");
  assert.match(await direction.innerText(),/Typography direction[\s\S]*Bold uppercase sans-serif[\s\S]*Pick it up\. Make a difference\.[\s\S]*sampled from the original illustration[\s\S]*original typeface names are not documented/);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Original illustrated identity","Community cleanup applications"]);
  const identity=visual.getByRole("region",{name:"Original illustrated identity"});
  const logo=identity.getByRole("link",{name:"View full-size image: Original illustrated logo"});
  assert.equal(await logo.getAttribute("href"),getEditorialArtwork(project.slug,53).src);
  assert.ok((await logo.boundingBox()).width<=360.5,"Original identity should be compact");
  assert.match(await identity.innerText(),/Original artwork[\s\S]*hand and litter bag[\s\S]*original wordmark is preserved exactly/);
  const apps=visual.getByRole("region",{name:"Community cleanup applications"});
  assert.deepEqual(await apps.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Litter-Free Foundation community cleanup poster mockup","Litter-Free Foundation volunteer T-shirt mockup","Reusable canvas tote bag — artwork detail"]);
  assert.equal(await apps.locator("figcaption").filter({hasText:"Concept mockup"}).count(),3);
  assert.equal(await visual.getByRole("img",{name:"Original bin application mockup",exact:true}).count(),0);
  assert.equal(await visual.locator("details").count(),0);
  const tote=apps.getByRole("link",{name:"View full-size image: Reusable canvas tote bag — artwork detail"});
  assert.equal(await tote.getAttribute("href"),getEditorialArtwork(project.slug,55).src);
  for(const [link,id] of [[logo,53],[tote,55]]){
   const panel=link.locator("[data-artwork-panel]");
   const bounds=await link.boundingBox(),cropBounds=await panel.boundingBox();
   const [, ,w,h]=layout.panels[id][0].crop;
   assert.ok(Math.abs(cropBounds.width/cropBounds.height-w/h)<0.01);
   assert.ok(Math.abs(cropBounds.height-(bounds.height-2))<2,"Native crop should fit the frame");
  }
  assert.match(await status.innerText(),/not documented installations or events/);
  assert.equal(await status.getByRole("link",{name:/Next project: Green & Clean/}).getAttribute("href"),"/creative/green-and-clean");
  assert.ok(await content.locator("h2.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="green-and-clean"){
  assert.match(await brief.innerText(),/The goal was to build a friendly cleaning identity/);
  assert.ok((await brief.innerText()).includes("Independent identity concept / proposed brand applications"));
  assert.equal(await direction.getByRole("heading",{name:"Proposed color palette & graphic language"}).count(),1);
  assert.deepEqual(await direction.locator("[data-palette-swatch]").evaluateAll(swatches=>swatches.map(el=>el.dataset.paletteSwatch)),["#34D85A","#00B8FF","#EAFBEF","#FFFFFF","#3F4447"]);
  assert.equal(await direction.locator('[data-palette-swatch="#FFFFFF"]').evaluate(el=>getComputedStyle(el).borderTopColor),"rgb(122, 134, 148)");
  assert.match(await direction.innerText(),/Nunito[\s\S]*Poppins[\s\S]*not verified fonts[\s\S]*clear space[\s\S]*leaf is a proposed supporting motif[\s\S]*transcribed from the proposed brand guidelines/);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Identity & visual language","Campaign & community applications"]);
  const identity=visual.getByRole("region",{name:"Identity & visual language"});
  assert.deepEqual(await identity.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Original identity artwork — shield close-up","Green & Clean proposed identity guidelines board"]);
  assert.deepEqual(await identity.locator("dl dt").allTextContents(),["Shield","Gloved hand","Spray bottle","Globe","Sparkles"]);
  const logo=identity.getByRole("link",{name:"View full-size image: Original identity artwork"});
  assert.equal(await logo.getAttribute("href"),getEditorialArtwork(project.slug,56).src);
  assert.ok((await logo.boundingBox()).width<=360.5);
  assert.match(await logo.locator("xpath=..").locator("figcaption").innerText(),/Original artwork/);
  const cropBox=await logo.locator("[data-artwork-panel]").boundingBox();
  assert.ok(Math.abs(cropBox.width/cropBox.height-818/1000)<0.01);
  const guideline=identity.getByRole("link",{name:"View full-size image: Green & Clean proposed identity guidelines board"});
  assert.equal(await guideline.getAttribute("href"),getEditorialArtwork(project.slug,105).src);
  assert.match(await guideline.locator("xpath=..").locator("figcaption").innerText(),/Concept mockup/);
  const apps=visual.getByRole("region",{name:"Campaign & community applications"});
  assert.deepEqual(await apps.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),["Green & Clean Clean Spaces Greener Places awareness poster concept","Green & Clean volunteer and community collateral mockups","Cleaning kit visualization"]);
  assert.equal(await apps.locator("figcaption").filter({hasText:"Concept mockup"}).count(),3);
  assert.match(await apps.innerText(),/Packaging claims shown are illustrative, not verified/);
  assert.equal(await visual.getByRole("img",{name:"Extended identity presentation concept",exact:true}).count(),0);
  assert.equal(await visual.getByRole("img",{name:"Green & Clean visual design reasoning and symbol breakdown",exact:true}).count(),0);
  assert.equal(await visual.locator("details").count(),0);
  assert.match(await status.innerText(),/not manufactured products or verified environmental claims/);
  assert.equal(await status.getByRole("link",{name:/Next project: Air Drone Visuals/}).getAttribute("href"),"/creative/drone-emblem");
  assert.ok(await content.locator("h2.portfolio-eyebrow, header p.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(project.slug==="drone-emblem"){
  assert.match(await brief.innerText(),/The goal was to create an identity for Air Drone Visuals/);
  assert.ok((await brief.innerText()).includes("Company logo / conceptual brand applications"));
  assert.match(await direction.innerText(),/original standalone emblem[\s\S]*stacked Air Drone Visuals wordmark[\s\S]*proposed brand applications/);
  assert.equal(await direction.getByRole("heading",{name:"Proposed color palette & typography"}).count(),1);
  assert.deepEqual(await direction.locator("[data-palette-swatch]").evaluateAll(swatches=>swatches.map(el=>el.dataset.paletteSwatch)),["#FF8A00","#FFD600","#00C2FF","#00E3D6","#00D64A","#111111","#E6E6E6"]);
  assert.match(await direction.innerText(),/Exo 2[\s\S]*Bold, SemiBold and Regular[\s\S]*full-color, one-color black and reversed[\s\S]*clear space[\s\S]*transcribed from the concept guidelines/);
  const visual=content.locator('section[aria-labelledby="creative-visual-system"]');
  assert.deepEqual(await visual.locator("h3").allTextContents(),["Original aviation emblem","Field equipment & crew applications"]);
  const identity=visual.getByRole("region",{name:"Original aviation emblem"});
  assert.deepEqual(await identity.locator("dl dt").allTextContents(),["Aircraft","Horizon","Radial ticks"]);
  const logo=identity.getByRole("link",{name:"View full-size image: Original aviation emblem"});
  assert.equal(await logo.getAttribute("href"),getEditorialArtwork(project.slug,59).src);
  assert.ok((await logo.boundingBox()).width<=360.5);
  assert.match(await logo.locator("xpath=..").locator("figcaption").innerText(),/Original artwork/);
  const cropBox=await logo.locator("[data-artwork-panel]").boundingBox();
  assert.ok(Math.abs(cropBox.width/cropBox.height-800/464)<0.01);
  const guideline=identity.getByRole("link",{name:/View complete proposed brand guidelines/});
  assert.equal(await guideline.getAttribute("href"),getEditorialArtwork(project.slug,110).src);
  assert.equal(await guideline.evaluate(el=>getComputedStyle(el).color),"rgb(0, 88, 201)");
  assert.ok((await guideline.boundingBox()).height>=43.5);
  const apps=visual.getByRole("region",{name:"Field equipment & crew applications"});
  const labels=["Rugged equipment case concept","Crew T-shirt concept","Branded field vehicle concept"];
  assert.deepEqual(await apps.locator("img").evaluateAll(imgs=>imgs.map(img=>img.alt)),labels);
  assert.deepEqual(await apps.locator("[data-artwork-panel]").evaluateAll(panels=>panels.map(panel=>panel.dataset.artworkPanel)),labels);
  assert.match(await apps.locator("figcaption").innerText(),/Equipment, apparel & vehicle concepts[\s\S]*Concept mockup[\s\S]*cropped concept previews/);
  assert.equal(await apps.getByRole("link",{name:/View full-size image: Air Drone Visuals brand guideline/}).getAttribute("href"),getEditorialArtwork(project.slug,110).src);
  const sourceLink=apps.getByRole("link",{name:/View full-size image: Air Drone Visuals brand guideline/});
  await sourceLink.focus();
  await sourceLink.press("Enter");
  const sourceDialog=page.getByRole("dialog",{name:"Expanded portfolio image"});
  await sourceDialog.waitFor({state:"visible"});
  assert.equal(await sourceDialog.locator("img").getAttribute("alt"),getEditorialArtwork(project.slug,110).alt);
  assert.equal(new URL(await sourceDialog.locator("img").getAttribute("src")).pathname,getEditorialArtwork(project.slug,110).src);
  await page.keyboard.press("Escape");
  await sourceDialog.waitFor({state:"hidden"});
  await page.waitForFunction(el=>el===document.activeElement,await sourceLink.elementHandle());

  for(const [i,panel] of (await apps.locator("[data-artwork-panel]").all()).entries()){
   const box=await panel.boundingBox();
   const [,,w,h]=layout.panels[110][i].crop;
   assert.ok(box.width<=320.5&&Math.abs(box.width/box.height-w/h)<0.01);
  }
  assert.equal(await visual.getByRole("img",{name:"Air Drone Visuals branded safety cone and crew cap studio concept",exact:true}).count(),0);
  assert.equal(await visual.locator("details").count(),0);
  assert.match(await status.innerText(),/Original company emblem[\s\S]*concept mockups/);
  assert.equal(await status.getByRole("link",{name:/Next project: Raíces Real Estate/}).getAttribute("href"),"/creative/raices-real-estate");
  assert.ok(await content.locator("h2.portfolio-eyebrow, header p.portfolio-eyebrow").evaluateAll(headings=>headings.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
  assert.ok(await status.locator("nav a").evaluateAll(links=>links.every(el=>getComputedStyle(el).color==="rgb(0, 88, 201)")));
 }
 if(checkLightbox){
  const hero=links.first();
  await hero.focus();
  assert.equal(await hero.evaluate(el=>getComputedStyle(el).outlineColor),"rgb(0, 88, 201)");
  await hero.press("Enter");
  const dialog=page.getByRole("dialog",{name:"Expanded portfolio image"});
  await dialog.waitFor({state:"visible"});
  assert.equal(new URL(await dialog.locator("img").getAttribute("src")).pathname,originalPath(cover));
  assert.equal(await dialog.getByRole("button",{name:"Close expanded image"}).count(),1);
  await page.keyboard.press("Escape");
  await dialog.waitFor({state:"hidden"});
  await page.waitForFunction(el=>el===document.activeElement,await hero.elementHandle());
 }
 await assertFits(page);
}

try {
 for(const width of [320,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
  const page=await context.newPage();
  await auditGallery(page,width);
  // Audit the refined creative projects at all widths and the full collection on desktop.
  const projects=width===1440?ordered:[...ordered.slice(0,selectedCreativeSlugs.length),...ordered.filter(p=>["the-mexican-museum","steamboat","foodpoint","litter-free-foundation","green-and-clean","drone-emblem"].includes(p.slug))];
  for(const project of projects)await auditDetail(page,project,project.slug===ordered[0].slug);
  console.log("PASS",width,"creative gallery, detail hierarchy and artwork provenance");
  await context.close();
 }
 const motion=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 const page=await motion.newPage();
 await navigate(page,"/creative");
 const first=page.getByRole("region",{name:"Selected creative work"}).locator("article a").first();
 await first.hover();
 await page.waitForFunction(()=>{const img=document.querySelector('a[href="/creative/raices-real-estate"] img');const transform=img&&getComputedStyle(img).transform;return transform&&transform!=="none"&&Math.abs(new DOMMatrix(transform).a-1.025)<0.001});
 assert.equal(await first.locator("img").evaluate(el=>getComputedStyle(el).transitionProperty),"transform");
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('a[href="/creative/raices-real-estate"] img')).transform==="none");
 await motion.close();
 console.log("PASS subtle transform-only hover and reduced-motion suppression");
} finally {await browser.close();}
