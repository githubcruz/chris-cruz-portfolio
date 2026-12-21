// Run against a local production build or a deployed preview:
// npm install --no-save --package-lock=false playwright
// npx playwright install chromium
// node scripts/audit-portfolio.mjs http://localhost:3000
import { chromium } from "playwright";
import { portfolioSearchEntries } from "../src/data/portfolioSearch.js";
const base = process.argv[2] || "http://localhost:3000";
const canonicalBase = "https://www.chriscruz.tech";
const routes = portfolioSearchEntries.map(item=>item.href);
const sizes = [[320,800],[390,844],[768,1024],[1024,768],[1440,900]];
const browser = await chromium.launch({headless:true});
let failures=0;
try {
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},reducedMotion:"reduce",isMobile:width<768,hasTouch:width<1024});
    for (const path of routes) {
      const page = await context.newPage();
      const errors=[];
      page.on("pageerror",error=>errors.push(error.message));
      try {
        const response=await page.goto(new URL(path,base).href,{waitUntil:"load"});
        const result=await page.evaluate(()=>{
          const skip=document.querySelector("a.portfolio-skip-link");
          const skipTarget=skip?.getAttribute("href");
          return {
            title:document.title,
            description:document.querySelector("meta[name=description]")?.content,
            canonical:document.querySelector("link[rel=canonical]")?.href,
            socialImage:document.querySelector('meta[property="og:image"]')?.content,
            twitterImage:document.querySelector('meta[name="twitter:image"]')?.content,
            headings:document.querySelectorAll("h1").length,
            overflow:Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth),
            withoutAlt:[...document.images].filter(image=>!image.hasAttribute("alt")).length,
            failedImages:[...document.images].filter(image=>image.complete&&image.currentSrc&&image.naturalWidth===0).map(image=>image.currentSrc),
            validSkip:!!(skipTarget && document.getElementById(skipTarget.slice(1))),
            reducedMotionVideoRequests:[...document.querySelectorAll("video")].filter(video=>video.hasAttribute("src")).length,
            transferredBytes:performance.getEntriesByType("resource").reduce((sum,entry)=>sum+(entry.transferSize||0),0),
          };
        });
        const reasons=[];
        if (!response?.ok()) reasons.push("HTTP "+response?.status());
        if (!result.title || !result.description) reasons.push("missing metadata");
        if (!result.socialImage || !result.twitterImage) reasons.push("missing social preview image");
        if (result.canonical?.replace(/\/$/,"")!==(canonicalBase+path).replace(/\/$/,"")) reasons.push("canonical mismatch");
        if (result.headings!==1) reasons.push("expected one H1");
        if (result.overflow>2) reasons.push("horizontal overflow "+result.overflow+"px");
        if (result.withoutAlt) reasons.push("missing image alt attributes");
        if (result.failedImages.length) reasons.push("failed images: "+result.failedImages.join(", "));
        if (!result.validSkip) reasons.push("skip link missing or invalid");
        if(errors.length) reasons.push("runtime errors: "+errors.join("; "));
        if(reasons.length) failures++;
        console.log(JSON.stringify({path,width,height,...result,failures:reasons}));
      } catch(error) {failures++; console.error(width,path,error.message);}
      finally {await page.close();}
    }
    await context.close();
  }
} finally {await browser.close();}
process.exitCode=failures?1:0;
