"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useState } from "react";
import Link from "next/link";
import ContactForm from "./ContactForm";
import PortfolioMagnet from "./PortfolioMagnet";

import { LuLinkedin, LuFileText, LuCopy, LuCheck } from "react-icons/lu";

const EMAIL = "chrissscruz@gmail.com";

export default function Contact({ standalone = false }) {
 const [copyState, setCopyState] = useState("");
 const Heading=standalone?"h1":"h2";
 async function copyEmail() {
  try {
   await navigator.clipboard.writeText(EMAIL);
   setCopyState("Copied!");
  } catch {
   setCopyState("Select the address to copy");
  }
 }

 return (
  <section
   id="contact-section"
   aria-labelledby="contact-heading"
   className={`relative isolate overflow-hidden bg-white ${standalone
    ? "px-7 md:px-20 portfolio-page-enter pt-10 pb-24 md:pb-28 lg:min-h-[85svh] lg:pt-40"
    : "px-[clamp(1.5rem,6.25vw,5rem)] py-[clamp(3rem,6vw,5.5rem)]"}`}
  >
   <div className={`mx-auto grid w-full max-w-[1180px] items-center gap-10 ${standalone ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16" : "xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16"}`}>
    <div className="relative z-10">
     {standalone && <p className="portfolio-eyebrow portfolio-enter-item mb-6 text-[#0072FF]">Get in touch</p>}
     <Heading id="contact-heading" className={`portfolio-page-title max-w-[790px] font-bold text-[#111]${standalone?"":" hero-geist-title"}`}>
      <MotionHeadline text="Let’s" accent="connect." variant={standalone?"primary":"section"} onScroll={!standalone}/>
     </Heading>
     <p className="portfolio-enter-item mt-6 max-w-[560px] text-base leading-[1.75] text-[#5E6875] md:text-[17px]" style={{"--enter-delay":"170ms"}}>
      {standalone ? "Have an opportunity or a project in mind? I’d love to hear from you." : "Let’s talk about your next product, design challenge or creative collaboration."}
     </p>
     {standalone && <div className="portfolio-enter-item mt-8 flex flex-wrap gap-3" style={{"--enter-delay":"250ms"}}>
      <PortfolioMagnet><a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FF] px-6 py-3 text-sm font-semibold text-[#0072FF]">
       <span className="portfolio-wipe-content"><LuLinkedin size={17} aria-hidden="true"/> LinkedIn <span aria-hidden="true">↗</span></span>
      </a></PortfolioMagnet>
      <PortfolioMagnet><Link href="/resume" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FF] px-6 py-3 text-sm font-semibold text-[#0072FF]">
       <span className="portfolio-wipe-content"><LuFileText size={17} aria-hidden="true"/> Résumé <span aria-hidden="true">↗</span></span>
      </Link></PortfolioMagnet>
     </div>}
     <div className={`portfolio-enter-item mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 ${standalone ? "border-t border-[#E8EDF3] pt-5" : ""}`} style={{"--enter-delay":"330ms"}}>
      <span className={`w-full text-xs font-semibold uppercase tracking-[.1em] text-[#596575] ${standalone ? "sm:w-auto" : ""}`}>{standalone ? "Prefer direct email?" : "Email me directly"}</span>
      <a href={`mailto:${EMAIL}`} className={`select-text break-all font-semibold text-[#24384C] underline decoration-[#B9C9D9] underline-offset-4 hover:text-[#0072FF] ${standalone ? "text-sm" : "text-base"}`}>{EMAIL}</a>
      <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D8E3ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#005FCC] transition-colors hover:border-[#0072FF] hover:bg-[#F3F8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF]" aria-label="Copy email address">
       {copyState === "Copied!" ? <LuCheck size={14} aria-hidden="true"/> : <LuCopy size={14} aria-hidden="true"/>}
       {copyState === "Copied!" ? "Copied!" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className={copyState === "Copied!" ? "sr-only" : "text-xs text-[#52677B]"}>{copyState === "Copied!" ? "Email address copied." : copyState}</span>
     </div>
     {!standalone && <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8EDF3] pt-4">
      <a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#005FCC] hover:underline underline-offset-4"><LuLinkedin size={17} aria-hidden="true"/> LinkedIn <span aria-hidden="true">↗</span></a>
      <Link href="/resume" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#005FCC] hover:underline underline-offset-4"><LuFileText size={17} aria-hidden="true"/> View résumé <span aria-hidden="true">↗</span></Link>
     </div>}
    </div>
    <ContactForm email={EMAIL} compact={!standalone}/>
   </div>
  </section>
 );
}
