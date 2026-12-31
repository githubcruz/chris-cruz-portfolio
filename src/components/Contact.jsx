"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useState } from "react";
import Link from "next/link";
import ContactForm from "./ContactForm";

import { LuFileText, LuCopy, LuCheck } from "react-icons/lu";
import { SiGithub } from "react-icons/si";

const EMAIL = "chrissscruz@gmail.com";

export default function Contact({ standalone = false }) {
 const [copyState, setCopyState] = useState("");
 const Heading=standalone?"h1":"h2";
 async function copyEmail() {
  setCopyState("");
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
   tabIndex={standalone ? -1 : undefined}
   aria-labelledby="contact-heading"
   className={`portfolio-contact-section relative isolate overflow-hidden bg-white px-[clamp(1.5rem,6.25vw,5rem)] py-[clamp(3rem,6vw,5.5rem)]${standalone ? " portfolio-contact-standalone portfolio-page-enter flex flex-col justify-center lg:min-h-[85svh]" : ""}`}
  >
   <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16">
    <div className="relative z-10">
     <Heading id="contact-heading" className={`${standalone ? "portfolio-page-title" : "portfolio-section-heading"} max-w-[790px]`}>
      <MotionHeadline text="Let’s" accent="connect." variant={standalone ? "primary" : "section"} onScroll={!standalone}/>
     </Heading>
     <p className="portfolio-enter-item mt-6 max-w-[560px] text-base leading-[1.75] text-[#5E6875] md:text-[17px]" style={{"--enter-delay":"170ms"}}>
      Let’s talk about your next product, design challenge or creative collaboration.
     </p>
     {standalone && <p className="portfolio-enter-item mt-3 max-w-[560px] text-sm leading-relaxed text-[#536273]" style={{"--enter-delay":"220ms"}}>Based in the Bay Area. Open to remote and Bay Area hybrid opportunities across design and creative technology.</p>}
     <div className="portfolio-enter-item mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" style={{"--enter-delay":"330ms"}}>
      <span className="w-full text-xs font-semibold uppercase tracking-[.1em] text-[#596575]">Email me directly</span>
      <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 min-w-0 max-w-full items-center select-text break-words text-base font-semibold text-[#24384C] underline decoration-[#B9C9D9] underline-offset-4 hover:text-[var(--portfolio-action-blue)] focus-visible:outline-[var(--portfolio-action-blue)] [overflow-wrap:anywhere]">{EMAIL}</a>
      <button type="button" onClick={copyEmail} className="portfolio-action portfolio-action--secondary portfolio-action--compact" aria-label={copyState === "Copied!" ? "Copied! Copy email address again" : "Copy email address"}>
       {copyState === "Copied!" ? <LuCheck size={14} aria-hidden="true"/> : <LuCopy size={14} aria-hidden="true"/>}
       {copyState === "Copied!" ? "Copied!" : "Copy"}
      </button>
      <span role="status" aria-live="polite" aria-atomic="true" className={copyState && copyState !== "Copied!" ? "basis-full text-sm text-[#52677B]" : "sr-only"}>{copyState === "Copied!" ? "Email address copied." : copyState}</span>
     </div>
     <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8EDF3] pt-4">
      <a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 -mx-2 text-sm font-semibold text-[var(--portfolio-action-blue)] transition-[background-color,transform] duration-200 hover:-translate-y-[2px] hover:bg-[#F0F6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF] motion-reduce:transform-none motion-reduce:transition-none">
       <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor" className="shrink-0 text-[#0072FF]"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.29 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.75 1.35-1.54 2.78-1.54 2.97 0 3.59 1.96 3.59 4.51v5.28Z"/></svg>
       LinkedIn <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transform-none motion-reduce:transition-none">↗</span>
      </a>
      <a href="https://github.com/githubcruz" target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 -mx-2 text-sm font-semibold text-[var(--portfolio-action-blue)] transition-[background-color,transform] duration-200 hover:-translate-y-[2px] hover:bg-[#F0F6FD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF] motion-reduce:transform-none motion-reduce:transition-none"><SiGithub size={19} aria-hidden="true"/> GitHub <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transform-none motion-reduce:transition-none">↗</span></a>
      <Link href="/resume" className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 -mx-2 text-sm font-semibold text-[var(--portfolio-action-blue)] transition-[background-color,transform] duration-200 hover:-translate-y-[2px] hover:bg-[#F0F6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF] motion-reduce:transform-none motion-reduce:transition-none"><LuFileText size={19} aria-hidden="true" className="shrink-0 text-[#0072FF]"/> View résumé <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transform-none motion-reduce:transition-none">↗</span></Link>
     </div>
    </div>
    <ContactForm email={EMAIL} compact headingLevel={standalone ? "h2" : "h3"}/>
   </div>
  </section>
 );
}
