"use client";
import HeadlineStroke from "@/components/HeadlineStroke";
import { useState } from "react";
import Link from "next/link";
import ContactForm from "./ContactForm";

import { LuMail, LuLinkedin, LuFileText, LuCopy, LuCheck } from "react-icons/lu";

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
   className={`relative isolate overflow-hidden bg-white px-7 md:px-20 ${standalone
    ? "portfolio-page-enter min-h-[85svh] pt-36 pb-24 md:pt-40 md:pb-28"
    : "min-h-[48vh] py-16 md:py-20"}`}
  >
   <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
    <div className="relative z-10">
     <p className="portfolio-eyebrow portfolio-enter-item mb-6 text-[#0072FF]">Get in touch</p>
     <Heading id="contact-heading" className="portfolio-page-title portfolio-enter-item max-w-[790px] font-bold text-[#111]" style={{"--enter-delay":"90ms"}}>
      Let’s <HeadlineStroke text="connect."/>
     </Heading>
     <p className="portfolio-enter-item mt-6 max-w-[560px] text-base leading-[1.75] text-[#5E6875] md:text-[17px]" style={{"--enter-delay":"170ms"}}>
      For a senior visual, brand, or product design role, email is the fastest way to reach me.
     </p>
     <div className="portfolio-enter-item mt-8 flex flex-wrap gap-3" style={{"--enter-delay":"250ms"}}>
      <a href={`mailto:${EMAIL}?subject=Portfolio%20Inquiry`} className="portfolio-wipe-button contact-primary inline-flex min-h-11 items-center justify-center rounded-full bg-[#0072FF] px-6 py-3 text-sm font-semibold text-white">
       <span className="portfolio-wipe-content"><LuMail size={17} aria-hidden="true"/> Email me <span aria-hidden="true">↗</span></span>
      </a>
      <a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FF] px-6 py-3 text-sm font-semibold text-[#0072FF]">
       <span className="portfolio-wipe-content"><LuLinkedin size={17} aria-hidden="true"/> LinkedIn <span aria-hidden="true">↗</span></span>
      </a>
      <Link href="/resume" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FF] px-6 py-3 text-sm font-semibold text-[#0072FF]">
       <span className="portfolio-wipe-content"><LuFileText size={17} aria-hidden="true"/> Resume <span aria-hidden="true">↗</span></span>
      </Link>
     </div>
     <div className="portfolio-enter-item mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#E8EDF3] pt-5" style={{"--enter-delay":"330ms"}}>
      <span className="text-xs font-semibold uppercase tracking-[.12em] text-[#7D8995]">Prefer email?</span>
      <a href={`mailto:${EMAIL}`} className="select-text break-all text-sm font-semibold text-[#24384C] underline decoration-[#B9C9D9] underline-offset-4 hover:text-[#0072FF]">{EMAIL}</a>
      <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D8E3ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#0072FF] transition-colors hover:border-[#0072FF] hover:bg-[#F3F8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF]" aria-label="Copy email address">
       {copyState === "Copied!" ? <LuCheck size={14} aria-hidden="true"/> : <LuCopy size={14} aria-hidden="true"/>}
       {copyState === "Copied!" ? "Copied!" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className={copyState === "Copied!" ? "sr-only" : "text-xs text-[#52677B]"}>{copyState === "Copied!" ? "Email address copied." : copyState}</span>
     </div>
     {standalone && <p className="portfolio-enter-item mt-6 text-xs font-medium uppercase tracking-[.13em] leading-[1.7] text-[#86919C]" style={{"--enter-delay":"400ms"}}>Visual design · Product thinking · Creative systems</p>}
    </div>
    <ContactForm email={EMAIL}/>
   </div>
  </section>
 );
}
