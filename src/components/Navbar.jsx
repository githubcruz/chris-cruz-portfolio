"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const LINKS = [{label:"Work",href:"/projects"},{label:"Brand",href:"/creative"},{label:"About",href:"/about"},{label:"Résumé",href:"/resume"},{label:"Contact",href:"/contact"}];
export default function Navbar(){
 const [open,setOpen]=useState(false); const pathname=usePathname();
 const isActive=(href)=>pathname===href || (href!=="/" && pathname.startsWith(`${href}/`));
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{
  if(!open)return;
  const onKeyDown=(event)=>{if(event.key==="Escape")setOpen(false);};
  window.addEventListener("keydown",onKeyDown);
  return ()=>window.removeEventListener("keydown",onKeyDown);
 },[open]);
 return <nav aria-label="Main navigation" className="fixed top-0 inset-x-0 z-[60] px-6 sm:px-7 md:px-20 py-4 bg-gradient-to-b from-black/80 to-transparent">
  <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4">
  <Link href="/" className="portfolio-home-link group flex items-center gap-3 text-white" aria-label="Chris Cruz — home"><Image src="/brand-mark-preview.svg" alt="" width={36} height={36} className="h-7 w-7 shrink-0 object-contain transition-transform duration-300 ease-out group-hover:scale-[1.08] motion-reduce:transition-none md:h-9 md:w-9" priority/><span aria-hidden="true" className="portfolio-wordmark font-bold tracking-tight text-sm md:text-lg">{["CHRIS","CRUZ"].map((word,w)=><span className="portfolio-wordmark-word" key={word}>{Array.from(word).map((letter,i)=><span className="portfolio-wordmark-letter" key={i} style={{"--letter-index":w*5+i}}><span className="portfolio-wordmark-stack"><span className="portfolio-wordmark-face">{letter}</span><span className="portfolio-wordmark-reveal">{letter}</span></span></span>)}</span>)}<span className="portfolio-wordmark-dot">.</span></span></Link>
  <div className="hidden md:flex gap-5 lg:gap-9 items-center">{LINKS.map(l=><Link key={l.href} href={l.href} aria-current={isActive(l.href)?"page":undefined} className="portfolio-nav-link relative inline-flex items-center py-2 text-xs uppercase tracking-[.2em] text-white/65 hover:text-[#0072FF] focus-visible:text-[#0072FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072FF] focus-visible:ring-offset-4">{l.label}</Link>)}</div>
  <button type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="portfolio-mobile-nav" aria-label={open?"Close navigation menu":"Open navigation menu"} className="md:hidden min-h-11 min-w-11 rounded-lg pl-3 text-right text-white uppercase text-xs tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF]">{open?"Close":"Menu"}</button>
  </div>
  {open&&<div id="portfolio-mobile-nav" className="absolute top-full inset-x-0 border-b border-[#DDE6EF] bg-white px-6 sm:px-7 py-6 shadow-[0_18px_30px_rgba(20,40,60,.08)] flex flex-col gap-2 md:hidden">{LINKS.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} aria-current={isActive(l.href)?"page":undefined} className="flex min-h-12 items-center rounded-lg px-3 text-lg font-semibold text-[#17212B] transition-colors hover:bg-[#F2F7FF] hover:!text-[#0072FF] aria-[current=page]:!text-[#0072FF]">{l.label}</Link>)}</div>}
 </nav>;
}