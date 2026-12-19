"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "./ContactForm";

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
   className={`portfolio-contact-section relative isolate overflow-hidden bg-white px-[clamp(1.5rem,6.25vw,5rem)] py-[clamp(3rem,6vw,5.5rem)]${standalone ? " portfolio-contact-standalone portfolio-page-enter flex flex-col justify-center lg:min-h-[85svh]" : ""}`}
  >
   <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16">
    <div className="relative z-10">
     <Image src="/icons/icon-email.svg" width={64} height={64} alt="" aria-hidden="true" className="mb-5 h-16 w-16 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1"/>
     <Heading id="contact-heading" className="portfolio-page-title max-w-[790px] font-bold text-[#111] hero-geist-title">
      <MotionHeadline text="Let’s" accent="connect." variant="section" onScroll={!standalone}/>
     </Heading>
     <p className="portfolio-enter-item mt-6 max-w-[560px] text-base leading-[1.75] text-[#5E6875] md:text-[17px]" style={{"--enter-delay":"170ms"}}>
      Let’s talk about your next product, design challenge or creative collaboration.
     </p>
     <div className="portfolio-enter-item mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" style={{"--enter-delay":"330ms"}}>
      <span className="w-full text-xs font-semibold uppercase tracking-[.1em] text-[#596575]">Email me directly</span>
      <a href={`mailto:${EMAIL}`} className="select-text break-all text-base font-semibold text-[#24384C] underline decoration-[#B9C9D9] underline-offset-4 hover:text-[#005FCC]">{EMAIL}</a>
      <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D8E3ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#005FCC] transition-colors hover:border-[#0072FF] hover:bg-[#F3F8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF]" aria-label="Copy email address">
       {copyState === "Copied!" ? <LuCheck size={14} aria-hidden="true"/> : <LuCopy size={14} aria-hidden="true"/>}
       {copyState === "Copied!" ? "Copied!" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className={copyState === "Copied!" ? "sr-only" : "text-xs text-[#52677B]"}>{copyState === "Copied!" ? "Email address copied." : copyState}</span>
     </div>
     <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8EDF3] pt-4">
      <a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#005FCC] hover:underline underline-offset-4"><LuLinkedin size={17} aria-hidden="true"/> LinkedIn <span aria-hidden="true">↗</span></a>
      <Link href="/resume" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#005FCC] hover:underline underline-offset-4"><LuFileText size={17} aria-hidden="true"/> View résumé <span aria-hidden="true">↗</span></Link>
     </div>
    </div>
    <ContactForm email={EMAIL} compact headingLevel={standalone ? "h2" : "h3"}/>
   </div>
  </section>
 );
}
