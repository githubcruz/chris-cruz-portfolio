// Run against a local build or preview: node scripts/audit-contact-form.mjs http://localhost:3000
// All Formspree requests are intercepted, and the clipboard is simulated. No real emails are sent.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { FORM_ENDPOINT } from "../src/lib/contactForm.mjs";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/,"");
const browser = await chromium.launch({ headless:true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {}) });
try {
 for (const width of [320,390,768,1024,1440]) {
  const context = await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",hasTouch:width<1024,isMobile:width<768});
  let attempts = 0;
  let responseStatus = 200;
  let release;
  await context.route("https://formspree.io/**",async route=>{
   if(route.request().url()!==FORM_ENDPOINT || route.request().method()!=="POST"){await route.abort();return;}
   attempts++;
   const status = responseStatus;
   if(release) await release.promise;
   await route.fulfill({status,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({ok:status===200})});
  });
  await context.addInitScript(()=>{
   Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{
    if(window.__mockClipboardFailure) throw Error("simulated clipboard failure");
    window.__mockClipboardText=text;
   }}});
  });
  const page=await context.newPage();
  const response=await page.goto(base+"/contact",{waitUntil:"domcontentloaded"});
  assert.equal(response?.status(),200);
  await page.locator("nav.portfolio-sidebar time[datetime]").waitFor({state:"attached"});
  const section=page.locator("#contact-section");
  assert.match(await section.innerText(),/Based in the Bay Area.*senior product design, visual design, and design engineering opportunities/);
  const emailLink=section.locator('a[href="mailto:chrissscruz@gmail.com"]');
  assert.ok((await emailLink.boundingBox()).height>=43.5);
  await section.getByRole("button",{name:"Copy email address",exact:true}).click();
  await section.getByRole("button",{name:"Copied! Copy email address again",exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>window.__mockClipboardText),"chrissscruz@gmail.com");
  assert.match(await section.getByText("Email address copied.",{exact:true}).getAttribute("role"),/status/);
  await page.evaluate(()=>{window.__mockClipboardFailure=true});
  await section.getByRole("button",{name:"Copied! Copy email address again",exact:true}).click();
  await section.getByText("Select the address to copy",{exact:true}).waitFor({state:"visible"});
  const form=section.getByRole("form",{name:"Send me a message."});
  const name=form.getByLabel("Your name",{exact:true});
  const email=form.getByLabel("Your email",{exact:true});
  const message=form.getByLabel("Message",{exact:true});
  const send=form.getByRole("button",{name:"Send message",exact:true});
  const n=await name.boundingBox(),e=await email.boundingBox();
  if(width<768) {assert.ok(e.y>=n.y+n.height);assert.ok(Math.abs(n.width-e.width)<=1);}
  else assert.ok(Math.abs(n.y-e.y)<=1);
  assert.ok(n.height>=44&&e.height>=44);
  const colors=await name.evaluate(el=>({background:getComputedStyle(el).backgroundColor,border:getComputedStyle(el).borderTopColor}));
  assert.deepEqual(colors,{background:"rgb(248, 250, 252)",border:"rgb(113, 128, 150)"});
  await name.focus();
  assert.equal(await name.evaluate(el=>getComputedStyle(el).outlineColor),"rgb(0, 88, 201)");
  assert.ok(await name.evaluate(el=>parseFloat(getComputedStyle(el).outlineWidth)>=2));
  await send.click();
  for(const [field,expected] of [[name,"Enter your name."],[email,"Enter your email address."],[message,"Enter a message."]]){
   await form.getByText(expected,{exact:true}).waitFor();
   assert.equal(await field.getAttribute("aria-invalid"),"true");
   assert.equal(await field.evaluate(el=>document.getElementById(el.getAttribute("aria-describedby"))?.textContent),expected);
  }
  await page.waitForFunction(()=>document.activeElement?.getAttribute("name")==="name");
  assert.equal(attempts,0);
  await name.fill("Jane Smith");
  await email.fill("jane@example");
  await message.fill("Portfolio QA test — intercepted, not delivered.");
  await form.getByText("Enter a valid email address.",{exact:true}).waitFor();
  await send.click();
  assert.equal(attempts,0);
  await email.fill("jane@example.com");
  assert.equal(await email.getAttribute("aria-invalid"),"false");
  assert.equal(await email.getAttribute("aria-describedby"),null);
  // First request is held open by a promise so the sending state can be checked without timing races.
  let resolve;
  release={promise:new Promise(r=>{resolve=r})};
  responseStatus=500;
  await send.click();
  try {
   const sending=form.getByRole("button",{name:"Sending…",exact:true});
   await sending.waitFor();
   assert.ok(await sending.isDisabled());
   assert.ok(await name.isDisabled()&&await email.isDisabled()&&await message.isDisabled());
   await form.getByText("Sending your message.",{exact:true}).waitFor();
  } finally {resolve();release=null;}
  await form.getByRole("alert").waitFor();
  assert.match(await form.getByRole("alert").innerText(),/could not be sent/);
  assert.equal(await name.inputValue(),"Jane Smith");
  assert.equal(await email.inputValue(),"jane@example.com");
  assert.match(await message.inputValue(),/intercepted/);
  const fallback=await form.getByRole("link",{name:/Open email app/}).getAttribute("href");
  assert.match(decodeURIComponent(fallback),/Portfolio QA test — intercepted, not delivered/);
  assert.equal(attempts,1);
  responseStatus=429;
  await send.click();
  await form.getByText(/message limit has been reached/).waitFor();
  assert.equal(attempts,2);
  responseStatus=200;
  await send.click();
  await form.getByText("Message sent!",{exact:true}).waitFor({state:"visible"});
  assert.equal(attempts,3);
  assert.ok(await form.getByRole("button",{name:"Message sent",exact:true}).isDisabled());
  assert.equal(await name.inputValue(),"");assert.equal(await email.inputValue(),"");assert.equal(await message.inputValue(),"");
  await name.fill("Another inquiry");
  assert.ok(await send.isEnabled());
  assert.equal(await form.getByText("Message sent!",{exact:true}).count(),0);
  // Check horizontal fit after all feedback states have been exercised.
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=2));
  console.log("PASS",width,"copy, validation, focus, mocked sending/error/success, layout");
  await context.close();
 }
} finally {await browser.close();}
