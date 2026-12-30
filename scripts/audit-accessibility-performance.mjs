// Setup: npm install --no-save --package-lock=false playwright axe-core
// npx playwright install chromium
// node scripts/audit-accessibility-performance.mjs
// Cold-context, reduced-motion lab samples only; not real-user Core Web Vitals or Lighthouse scores.
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {createRequire} from "node:module";
import {chromium} from "playwright";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const base = new URL(process.argv[2] || "https://www.chriscruz.tech");
const reportPath = process.env.AUDIT_REPORT || "portfolio-quality-report.json";
const screenshotDir = process.env.AUDIT_SCREENSHOT_DIR;
const screenshotRoutes = new Set(["/","/projects/meta-blueprint","/creative/raices-real-estate","/about","/contact"]);
if(screenshotDir) await mkdir(screenshotDir,{recursive:true});
const viewports = [
  {name:"mobile", width:390, height:844, isMobile:true, hasTouch:true},
  {name:"desktop", width:1440, height:900, isMobile:false, hasTouch:false},
];
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
const report = {target:base.origin,generatedAt:new Date().toISOString(),method:"One fresh browser context per page and viewport; reduced motion, unthrottled connection. LCP and CLS are observed lab snapshots, not field data or compliance certification.",results:[]};
let failures=0;
try{
  const request=await browser.newContext();
  const response=await request.request.get(new URL("/sitemap.xml",base).href);
  assert.ok(response.ok(),"Sitemap must load");
  const urls=[...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
  await request.close();
  assert.ok(urls.length>=27,"Expected at least 27 sitemap destinations");
  assert.equal(new Set(urls.map(u=>u.pathname)).size,urls.length,"Duplicate sitemap paths");
  assert.ok(urls.every(u=>u.origin==="https://www.chriscruz.tech"),"Unexpected canonical sitemap origin");
  for(const viewport of viewports){
    for(const url of urls){
      const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.isMobile,hasTouch:viewport.hasTouch,reducedMotion:"reduce",deviceScaleFactor:1});
      const page=await context.newPage();
      const errors=[];
      page.on("pageerror",error=>errors.push(error.message));
      const result={path:url.pathname,viewport:viewport.name,issues:[],performanceFlags:[]};
      try{
        await page.addInitScript(()=>{
          window.__portfolioAudit={lcp:null,cls:0,clsSupported:false};
          try{new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__portfolioAudit.lcp=entry.startTime;}).observe({type:"largest-contentful-paint",buffered:true});}catch{}
          try{
            let sessionValue=0,sessionStart=null,lastShift=null;
            new PerformanceObserver(list=>{
              for(const entry of list.getEntries()){
                if(entry.hadRecentInput)continue;
                if(lastShift!==null&&entry.startTime-lastShift<1000&&entry.startTime-sessionStart<5000)sessionValue+=entry.value;
                else{sessionStart=entry.startTime;sessionValue=entry.value;}
                lastShift=entry.startTime;
                window.__portfolioAudit.cls=Math.max(window.__portfolioAudit.cls,sessionValue);
              }
            }).observe({type:"layout-shift",buffered:true});
            window.__portfolioAudit.clsSupported=true;
          }catch{}
        });
        const nav=await page.goto(new URL(url.pathname,base).href,{waitUntil:"load",timeout:45000});
        if(!nav?.ok())result.issues.push("HTTP "+nav?.status());
        await page.evaluate(()=>document.fonts.ready);
        await page.waitForTimeout(1000);
        Object.assign(result,await page.evaluate(()=>{
          const nav=performance.getEntriesByType("navigation")[0];
          const fcp=performance.getEntriesByName("first-contentful-paint")[0];
          const resources=performance.getEntriesByType("resource");
          const skip=document.querySelector("a.portfolio-skip-link");
          const meta=name=>document.querySelector('meta[name="'+name+'"]')?.content;
          const og=name=>document.querySelector('meta[property="og:'+name+'"]')?.content;
          return {
            title:document.title,canonical:document.querySelector('link[rel="canonical"]')?.href,
            description:meta("description"),socialPreview:!!(og("image")&&og("description")&&meta("twitter:image")),
            robots:meta("robots"),headingCount:document.querySelectorAll("h1").length,
            validSkip:!!(skip&&document.getElementById(skip.hash.slice(1))),
            missingAlt:[...document.images].filter(i=>!i.hasAttribute("alt")).length,
            brokenLoadedImages:[...document.images].filter(i=>i.complete&&i.currentSrc&&!i.naturalWidth).map(i=>i.currentSrc),
            overflowPx:Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth),
            fontPreloads:document.querySelectorAll('link[rel="preload"][as="font"]').length,
            homeMetricValues:location.pathname==="/"?[...document.querySelectorAll("#experience-section dd")].map(e=>e.textContent.trim()):null,
            resourceTransfer:{
              imageBytes:resources.filter(r=>r.initiatorType==="img"||new URL(r.name).pathname==="/_next/image").reduce((n,r)=>n+(r.transferSize||0),0),
              scriptBytes:resources.filter(r=>r.initiatorType==="script"||new URL(r.name).pathname.endsWith(".js")).reduce((n,r)=>n+(r.transferSize||0),0),
              requestCount:resources.length,
            },
            timing:{ttfbMs:nav?Math.round(nav.responseStart):null,fcpMs:fcp?Math.round(fcp.startTime):null,lcpSnapshotMs:window.__portfolioAudit.lcp===null?null:Math.round(window.__portfolioAudit.lcp),clsSnapshot:window.__portfolioAudit.clsSupported?Number(window.__portfolioAudit.cls.toFixed(4)):null,transferBytes:Math.round((nav?.transferSize||0)+resources.reduce((n,r)=>n+(r.transferSize||0),0))},
          };
        }));
        if(result.canonical!==url.href)result.issues.push("Canonical mismatch");
        if(!result.title||!result.description||!result.socialPreview||/noindex/i.test(result.robots||"")||/noindex/i.test(nav?.headers()["x-robots-tag"]||""))result.issues.push("Metadata/indexability");
        if(result.headingCount!==1||!result.validSkip||result.missingAlt||result.brokenLoadedImages.length||result.overflowPx>2)result.issues.push("Structural or responsive accessibility");
        if(result.homeMetricValues && result.homeMetricValues.join("|")!=="6+|60+|20+") result.issues.push("Unexpected or repeated homepage metrics");
        // These are diagnostic unthrottled lab flags, not pass/fail field CWV.
        if(result.timing.lcpSnapshotMs===null)result.performanceFlags.push("LCP unavailable");
        else if(result.timing.lcpSnapshotMs>2500)result.performanceFlags.push("LCP snapshot above 2.5s");
        if(result.timing.clsSnapshot===null)result.performanceFlags.push("CLS unavailable");
        else if(result.timing.clsSnapshot>0.1)result.performanceFlags.push("CLS snapshot above 0.1");
        if(screenshotDir && screenshotRoutes.has(url.pathname)){
          const name=(url.pathname==="/"?"home":url.pathname.slice(1).replaceAll("/","-"))+"-"+viewport.name+".png";
          await page.screenshot({path:join(screenshotDir,name),animations:"disabled"});
        }
        await page.addScriptTag({path:axePath});
        const axe=await page.evaluate(async()=>{
          const scan=await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}});
          return {violations:scan.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:scan.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))};
        });
        result.axe=axe;
        if(axe.violations.length)result.issues.push("Automated WCAG accessibility violations");
        // Confirm the skip link really transfers keyboard focus, after a11y/timing
        // snapshots so this interaction doesn't contaminate measurements.
        if(result.validSkip){
          const skip=page.locator("a.portfolio-skip-link").first();
          const id=(await skip.getAttribute("href")).slice(1);
          await skip.focus();
          await skip.press("Enter");
          try{
            await page.waitForFunction(target=>document.activeElement?.id===target,id,{timeout:1500});
            result.skipFocus=true;
          }catch{result.skipFocus=false;result.issues.push("Skip link did not move keyboard focus");}
        }
        result.pageErrors=errors;
        if(errors.length)result.issues.push("Browser runtime exceptions");
      }catch(error){result.issues.push(error.message);}
      finally{await context.close();}
      report.results.push(result);
      if(result.issues.length)failures++;
      console.log(JSON.stringify({path:result.path,viewport:result.viewport,issues:result.issues,timing:result.timing,performanceFlags:result.performanceFlags,axeViolations:result.axe?.violations.length,skipFocus:result.skipFocus}));
    }
  }
  report.uniqueTitles=new Set(report.results.filter(r=>r.viewport==="desktop").map(r=>r.title)).size;
  if(report.uniqueTitles!==urls.length)failures++;
  // Summaries keep the slowest pages visible without turning noisy lab timing
  // into an arbitrary regression gate.
  report.summary=Object.fromEntries(viewports.map(viewport=>{
    const rows=report.results.filter(r=>r.viewport===viewport.name);
    const metric=(key)=>rows.filter(r=>Number.isFinite(r.timing?.[key])).sort((a,b)=>b.timing[key]-a.timing[key]).slice(0,5).map(r=>({path:r.path,value:r.timing[key]}));
    return [viewport.name,{pages:rows.length,scannedPages:rows.filter(r=>r.axe).length,failedPages:rows.filter(r=>r.issues.length).length,automatedViolations:rows.reduce((n,r)=>n+(r.axe?.violations.length||0),0),performanceFlags:rows.filter(r=>r.performanceFlags.length).map(r=>({path:r.path,flags:r.performanceFlags})),largestLcp:metric("lcpSnapshotMs"),largestCls:metric("clsSnapshot"),largestTransfer:metric("transferBytes")}];
  }));
  console.log("DIAGNOSTIC SUMMARY",JSON.stringify(report.summary));
}finally{
  await browser.close();
  report.failedChecks=failures;
  await writeFile(reportPath,JSON.stringify(report,null,2)+"\n");
  console.log("Report:",reportPath,"; failing page/viewport checks:",failures);
}
process.exitCode=failures?1:0;
