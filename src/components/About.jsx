"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useEffect, useRef } from "react";
import AboutPortrait from "./AboutPortrait";
import AboutLogoLoop from "./AboutLogoLoop";
import { LuFileText, LuMail } from "react-icons/lu";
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
     <div className="portfolio-enter-item mb-6 flex items-center gap-3"><Image src="/icons/icon-about.svg" width={52} height={52} alt="" aria-hidden="true" className="h-[52px] w-[52px] shrink-0"/><p className="portfolio-eyebrow text-[#0072FF]">{SECTION.label}</p></div>
     <Heading className="portfolio-page-title mb-7 font-bold text-[#111111]"><MotionHeadline text="Designing what" accent="matters." variant={standalone?"primary":"section"} onScroll={!standalone}/></Heading>
     <div className="portfolio-enter-item max-w-2xl space-y-5 text-[#595959] text-base md:text-[17px] leading-[1.75]" style={{"--enter-delay":"170ms"}}>
      <p className="text-[#303030] text-lg md:text-xl leading-[1.5]">I’m a senior product and visual designer focused on creating thoughtful digital experiences that feel simple, clear, and human.</p>
      {(standalone ? BIO : BIO.slice(0,1)).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
     </div>
     <div className="portfolio-enter-item mt-8 flex flex-wrap gap-3" style={{"--enter-delay":"260ms"}}>
      <Link href="/resume" className="portfolio-wipe-button about-resume-button inline-flex items-center rounded-full bg-[#0072FF] text-white px-6 py-3 text-sm font-semibold"><span className="portfolio-wipe-content"><LuFileText size={17} aria-hidden="true"/> View Resume <span aria-hidden="true">↗</span></span></Link>
      <a href="mailto:chrissscruz@gmail.com?subject=Portfolio%20Inquiry" className="portfolio-wipe-button inline-flex items-center rounded-full border border-[#0072FF] text-[#0072FF] px-6 py-3 text-sm font-semibold"><span className="portfolio-wipe-content"><LuMail size={17} aria-hidden="true"/> Email me <span aria-hidden="true">↗</span></span></a>
      {!standalone && <Link href="/about" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[#0072FF] hover:underline underline-offset-4">More about me ↗</Link>}
     </div>
    </div>
    <div className="about-portrait relative isolate w-full max-w-[540px] mx-auto lg:ml-auto">
     <AboutPortrait priority={standalone}/>
    </div>
   </div>
   {standalone && <div className="border-t border-[#E4E4E4] mt-16 pt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
    <div className="min-w-0 md:col-span-2"><AboutLogoLoop/></div>
    <div><div className="mb-5 flex items-center gap-2"><Image src="/icons/icon-resume.svg" width={38} height={38} alt="" aria-hidden="true" className="h-[38px] w-[38px] shrink-0"/><p className="text-[#0072FF] uppercase tracking-[.22em] text-xs font-bold">Experience</p></div>{EXPERIENCE.map(x=><p key={x.role} className="mb-3 text-sm"><span className="text-[#222] font-semibold">{x.role}</span><span className="block text-[#64748B] text-xs uppercase tracking-widest mt-1">{x.period}</span></p>)}</div>
   </div>}
  </div>
 </section>;
}
