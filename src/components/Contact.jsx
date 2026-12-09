"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

import { LuMail, LuLinkedin, LuFileText, LuCopy, LuCheck } from "react-icons/lu";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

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
   <div className={`mx-auto w-full max-w-[1180px] ${standalone ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(300px,.75fr)] lg:gap-16" : ""}`}>
    <div className="relative z-10">
     <p className="portfolio-eyebrow portfolio-enter-item mb-6 text-[#0072FC]">Get in touch</p>
     <Heading id="contact-heading" className="portfolio-page-title portfolio-enter-item max-w-[790px] font-bold text-[#111]" style={{"--enter-delay":"90ms"}}>
      Let’s <span className="portfolio-display-accent">connect.</span>
     </Heading>
     <p className="portfolio-enter-item mt-6 max-w-[560px] text-base leading-[1.75] text-[#5E6875] md:text-[17px]" style={{"--enter-delay":"170ms"}}>
      For a senior visual, brand, or product design role, email is the fastest way to reach me.
     </p>
     <div className="portfolio-enter-item mt-8 flex flex-wrap gap-3" style={{"--enter-delay":"250ms"}}>
      <a href={`mailto:${EMAIL}?subject=Portfolio%20Inquiry`} className="portfolio-wipe-button contact-primary inline-flex min-h-11 items-center justify-center rounded-full bg-[#0072FC] px-6 py-3 text-sm font-semibold text-white">
       <span className="portfolio-wipe-content"><LuMail size={17} aria-hidden="true"/> Email me <span aria-hidden="true">↗</span></span>
      </a>
      <a href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FC] px-6 py-3 text-sm font-semibold text-[#0072FC]">
       <span className="portfolio-wipe-content"><LuLinkedin size={17} aria-hidden="true"/> LinkedIn <span aria-hidden="true">↗</span></span>
      </a>
      <Link href="/resume" className="portfolio-wipe-button inline-flex min-h-11 items-center justify-center rounded-full border border-[#0072FC] px-6 py-3 text-sm font-semibold text-[#0072FC]">
       <span className="portfolio-wipe-content"><LuFileText size={17} aria-hidden="true"/> Resume <span aria-hidden="true">↗</span></span>
      </Link>
     </div>
     <div className="portfolio-enter-item mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#E8EDF3] pt-5" style={{"--enter-delay":"330ms"}}>
      <span className="text-xs font-semibold uppercase tracking-[.12em] text-[#7D8995]">Prefer email?</span>
      <a href={`mailto:${EMAIL}`} className="select-text break-all text-sm font-semibold text-[#24384C] underline decoration-[#B9C9D9] underline-offset-4 hover:text-[#0072FC]">{EMAIL}</a>
      <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D8E3ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#0072FC] transition-colors hover:border-[#0072FC] hover:bg-[#F3F8FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FC]" aria-label="Copy email address">
       {copyState === "Copied!" ? <LuCheck size={14} aria-hidden="true"/> : <LuCopy size={14} aria-hidden="true"/>}
       {copyState === "Copied!" ? "Copied!" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className={copyState === "Copied!" ? "sr-only" : "text-xs text-[#52677B]"}>{copyState === "Copied!" ? "Email address copied." : copyState}</span>
     </div>
     {standalone && <p className="portfolio-enter-item mt-6 text-xs font-medium uppercase tracking-[.13em] leading-[1.7] text-[#86919C]" style={{"--enter-delay":"400ms"}}>Visual design · Product thinking · Creative systems</p>}
    </div>
    {standalone && (
     <figure className="portfolio-enter-portrait relative mx-auto w-full max-w-[540px]">
      <div className="group relative h-[420px] w-full bg-white sm:h-[500px] lg:h-[600px]" aria-label="Interactive Chris Cruz designer badge">
       <div className="absolute inset-0 flex items-center justify-center group-has-[canvas]:hidden">
        <Image src="/card-front.webp" alt="Illustration of Chris Cruz" width={320} height={427} className="h-auto max-w-[75%] rounded-2xl object-contain"/>
       </div>
       <Lanyard
        frontImage="/card-front.webp"
        backImage="/card-back.png"
        imageFit="cover"
        orientation="portrait"
        finish="glossy"
        metal="silver"
        cardColor="#ffffff"
        anchor="center"
        strapLength={0.5}
        strapWidth={0.65}
        gravity={1}
        damping={0.5}
        elasticity={0.5}
        interactive={true}
        intro={true}
        cornerRadius={0.5}
        size={0.55}
        breeze={0.55}
        strapColor="#111111"
       />
      </div>
      <figcaption className="text-center text-sm font-medium text-[#858585]">Chris Cruz — Senior Visual &amp; Product Designer <span className="block mt-2 text-xs">Drag to swing · Click or tap to flip</span></figcaption>
     </figure>
    )}
   </div>
  </section>
 );
}
