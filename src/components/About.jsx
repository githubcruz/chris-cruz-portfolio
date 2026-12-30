"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useEffect, useRef } from "react";
import AboutPortrait from "./AboutPortrait";
import AboutLogoLoop from "./AboutLogoLoop";
import { LuBriefcase, LuFileText, LuMail } from "react-icons/lu";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTION, BIO, EXPERIENCE } from "@/app/about/content";
gsap.registerPlugin(ScrollTrigger);

export default function About({ standalone = false }) {
 const ref=useRef(null);
 const Heading=standalone?"h1":"h2";
 useEffect(()=>{
  if (standalone || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx=gsap.context(()=>{
   gsap.fromTo(".about-portrait",{opacity:0,y:16},{opacity:1,y:0,duration:.5,ease:"power2.out",scrollTrigger:{trigger:ref.current,start:"top 82%",once:true}});
  },ref);
  return ()=>ctx.revert();
 },[standalone]);
 return <section id="about-section" tabIndex={standalone ? -1 : undefined} ref={ref} className={`relative overflow-hidden bg-white px-7 md:px-20 ${standalone ? "portfolio-page-enter pt-10 pb-20 md:pb-24 lg:pt-40" : "pt-20 pb-16 md:py-24"}`}>
  <div className="mx-auto max-w-[1180px]">
   <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.12fr)_minmax(320px,.88fr)] gap-12 xl:gap-16 2xl:gap-24 items-center">
    <div className="relative z-10">
     <div className="portfolio-enter-item mb-6 flex items-center gap-3"><Image src="/icons/icon-about.svg" width={52} height={52} alt="" aria-hidden="true" className="h-[52px] w-[52px] shrink-0"/><p className="portfolio-eyebrow text-[var(--portfolio-action-blue)]">{SECTION.label}</p></div>
     <Heading className={`${standalone ? "portfolio-page-title" : "portfolio-section-heading"} mb-7`}><MotionHeadline text="Designing what" accent="matters." variant={standalone?"primary":"section"} onScroll={!standalone}/></Heading>
     <div className="portfolio-enter-item max-w-2xl space-y-5 text-[#595959] text-base md:text-[17px] leading-[1.75]" style={{"--enter-delay":"170ms"}}>
      <p className="text-[#303030] text-lg md:text-xl leading-[1.5]">I’m Chris, a Bay Area designer who enjoys making complicated things easier to understand, use and connect with.</p>
      {(standalone ? BIO : BIO.slice(0,1)).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
     </div>
     <div className="portfolio-enter-item mt-8 flex flex-wrap gap-3" style={{"--enter-delay":"260ms"}}>
      <Link href="/resume" className="portfolio-action portfolio-action--primary"><span className="inline-flex items-center gap-2"><LuFileText size={17} aria-hidden="true"/> View Résumé <span aria-hidden="true">↗</span></span></Link>
      <a href="mailto:chrissscruz@gmail.com?subject=Portfolio%20Inquiry" className="portfolio-action portfolio-action--secondary"><span className="inline-flex items-center gap-2"><LuMail size={17} aria-hidden="true"/> Email me <span aria-hidden="true">↗</span></span></a>
      {standalone && <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 px-2 py-3 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">Explore case studies <span aria-hidden="true">→</span></Link>}
      {!standalone && <Link href="/about" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">More about me <span aria-hidden="true">→</span></Link>}
     </div>
    </div>
    <div className="about-portrait relative isolate w-full max-w-[540px] mx-auto lg:ml-auto">
     <AboutPortrait priority={standalone}/>
    </div>
   </div>
   {standalone && <div className="mt-20 grid grid-cols-1 gap-12 border-t border-[#E4E4E4] pt-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] xl:gap-16 md:pt-12">
    <div className="min-w-0"><AboutLogoLoop/></div>
    <section aria-labelledby="about-experience" className="min-w-0">
     <div className="mb-6 flex items-center gap-3">
      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-[#DCE7F3] bg-[#F2F7FF] text-[var(--portfolio-action-blue)]"><LuBriefcase size={20} aria-hidden="true"/></span>
      <h2 id="about-experience" className="text-[var(--portfolio-action-blue)] uppercase tracking-[.22em] text-xs font-bold">Experience</h2>
     </div>
     <h3 className="text-lg font-semibold text-[#222]">Meta Blueprint</h3>
     <p className="mt-1 text-sm text-[#536273]">Contractor · Since March 2020</p>
     <ol className="mt-5 space-y-4 border-l border-[#DCE7F3] pl-5">
      {EXPERIENCE.map(x=><li key={x.role} className="relative"><span aria-hidden="true" className="absolute -left-[25px] top-[7px] h-[9px] w-[9px] rounded-full border-2 border-white bg-[#0072FF]"/><p className="text-sm font-semibold text-[#222]">{x.title}</p><p className="mt-1 text-xs font-medium text-[#536273]">{x.period}</p>{x.scope && <p className="mt-1 max-w-sm text-sm leading-relaxed text-[#536273]">{x.scope}</p>}</li>)}
     </ol>
     <div className="mt-6 border-t border-[#E4E4E4] pt-5">
      <h3 className="text-base font-semibold text-[#222]">U.S. Air Force &amp; California Air National Guard</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#536273]">Staff Sergeant · June 2012–June 2021 · Technical operations, safety, and team leadership.</p>
      <ul className="mt-2 space-y-1 text-sm leading-relaxed text-[#536273]">
       <li>U.S. Air Force · Aircrew Flight Equipment · June 2012–June 2018</li>
       <li>California Air National Guard · Aircrew Flight Equipment · June 2018–June 2021</li>
      </ul>
     </div>
     <div className="mt-6 border-t border-[#E4E4E4] pt-5">
      <h3 className="text-base font-semibold text-[#222]">Academy of Art University</h3>
      <p className="mt-1 text-sm leading-relaxed text-[#536273]">MA, Web Design &amp; New Media · 2019</p>
     </div>
    </section>
   </div>}
  </div>
 </section>;
}
