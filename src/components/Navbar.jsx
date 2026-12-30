"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { dockFocusScrollDelta } from "@/lib/portfolioDock";
import { usePathname } from "next/navigation";
import { LuHouse, LuLayers, LuPalette, LuFlaskConical, LuUserRound, LuMail, LuCalendarDays, LuClock3, LuPenLine } from "react-icons/lu";
import PortfolioSearchTrigger from "./PortfolioSearchTrigger";
import ReadingProgress from "./ReadingProgress";

const LINKS = [
 { label: "Overview", short: "Home", href: "/", icon: LuHouse },
 { label: "Product design", short: "Work", href: "/projects", icon: LuLayers },
 { label: "Creative work", short: "Creative", href: "/creative", icon: LuPalette },
 { label: "Lab", short: "Lab", href: "/lab", icon: LuFlaskConical },
 { label: "About me", short: "About", href: "/about", icon: LuUserRound },
 { label: "Get in touch", short: "Contact", href: "/contact", icon: LuMail },
];

// Format on the client in the visitor’s device timezone. No location permission needed.
const formatLocalDate = date => date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const formatLocalTime = date => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

function SidebarClock() {
 const [now, setNow] = useState(null);
 useEffect(() => {
  let timer;
  const tick = () => {
   window.clearTimeout(timer);
   if (document.hidden) return;
   const date = new Date();
   setNow(date);
   timer = window.setTimeout(tick, 60000 - date.getTime() % 60000 + 50);
  };
  tick();
  document.addEventListener("visibilitychange", tick);
  return () => {
   window.clearTimeout(timer);
   document.removeEventListener("visibilitychange", tick);
  };
 }, []);
 const date = now ? formatLocalDate(now) : "Local date";
 const time = now ? formatLocalTime(now) : "—";
 return (
  <div className="portfolio-sidebar-clock" title={date + " · " + time + " · Local time"}>
   <div className="portfolio-sidebar-meta-row">
    <LuCalendarDays className="size-[15px] shrink-0" aria-hidden="true"/>
    <span className="whitespace-nowrap group-data-[collapsed=true]/side:hidden">{date}</span>
   </div>
   <div className="portfolio-sidebar-meta-row portfolio-sidebar-time-row">
    <LuClock3 className="size-[15px] shrink-0" aria-hidden="true"/>
    <time dateTime={now?.toISOString()} className="whitespace-nowrap tabular-nums group-data-[collapsed=true]/side:text-[9px]">{time}</time>
   </div>
  </div>
 );
}

export default function Navbar() {
 const pathname = usePathname() || "/";
 const [scrollCollapsed, setScrollCollapsed] = useState(false);
 const [hovered, setHovered] = useState(false);
 const [keyboardFocus, setKeyboardFocus] = useState(false);
 const [dockHidden, setDockHidden] = useState(false);
 const navRef = useRef(null);
 const collapsed = scrollCollapsed && !hovered && !keyboardFocus;
 useEffect(() => {
  const desktop = window.matchMedia("(min-width: 1024px)");
  const hoverable = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let last = Math.max(0, window.scrollY);
  let travel = 0;
  let direction = 0;
  let raf = 0;
  const reset = () => {
   last = Math.max(0, window.scrollY);
   travel = 0; direction = 0;
   setScrollCollapsed(false); setDockHidden(false); setHovered(false);
  };
  const update = () => {
   raf = 0;
   const root = document.scrollingElement || document.documentElement;
   const max = Math.max(0,root.scrollHeight - root.clientHeight);
   const y = Math.max(0, Math.min(max, window.scrollY));
   const delta = y - last;
   last = y;
   // Reduced motion removes the transition, not the mobile reading space.
   if (reduce.matches && desktop.matches) return;
   const editing = document.activeElement?.matches("input, textarea, select, [contenteditable]:not([contenteditable='false'])");
   if (y <= 48 || (!desktop.matches && (y >= max - 24 || editing))) {
    travel = 0; direction = 0;
    setScrollCollapsed(false); setDockHidden(false);
    return;
   }
   if (!delta) return;
   const sign = Math.sign(delta);
   if (sign !== direction) { travel = 0; direction = sign; }
   travel += Math.abs(delta);
   if (travel < (sign > 0 ? 56 : 30)) return;
   travel = 0;
   if (desktop.matches) { setScrollCollapsed(hoverable.matches && sign > 0); setDockHidden(false); }
   else { setDockHidden(sign > 0); setScrollCollapsed(false); }
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  reset();
  window.addEventListener("scroll",schedule,{passive:true});
  desktop.addEventListener("change",reset);
  hoverable.addEventListener("change",reset);
  reduce.addEventListener("change",reset);
  return () => {
   if (raf) cancelAnimationFrame(raf);
   window.removeEventListener("scroll",schedule);
   desktop.removeEventListener("change",reset);
   hoverable.removeEventListener("change",reset);
   reduce.removeEventListener("change",reset);
  };
 },[pathname]);
 useEffect(() => {
  const mobile = window.matchMedia("(max-width:1023px)");
  let frame = 0;
  const clearFocus = event => {
   const target = event.target;
   if (!mobile.matches || !(target instanceof HTMLElement) || navRef.current?.contains(target) || target.closest("dialog")) return;
   if (!target.matches(":focus-visible") && !target.matches("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return;
   if (frame) cancelAnimationFrame(frame);
   frame = requestAnimationFrame(() => {
    frame = 0;
    const nav = navRef.current;
    if (!nav || document.activeElement !== target) return;
    const style = getComputedStyle(nav);
    if (style.pointerEvents === "none" || Number(style.opacity) < .5) return;
    const delta = dockFocusScrollDelta(target.getBoundingClientRect(),nav.getBoundingClientRect(),window.innerHeight);
    if (delta > 0) window.scrollBy({top:delta,behavior:"instant"});
   });
  };
  document.addEventListener("focusin",clearFocus);
  return () => {
   if(frame) cancelAnimationFrame(frame);
   document.removeEventListener("focusin",clearFocus);
  };
 },[pathname]);
 function handlePointerEnter(event) {
  if (event.pointerType === "mouse" && window.matchMedia("(min-width:1024px) and (hover:hover) and (pointer:fine)").matches) setHovered(true);
 }
 const skipTarget = pathname === "/projects" ? "work-section" : pathname === "/about" ? "about-section" : pathname === "/contact" ? "contact-section" : pathname === "/visual-design" || pathname === "/product-design" || pathname === "/resume" || pathname === "/creative" || pathname === "/lab" || /^\/(projects|creative|lab)\/[^/]+\/?$/.test(pathname) ? "portfolio-content-start" : null;
 const Brand = pathname === "/" ? "span" : Link;
 const isActive = (href) => pathname === href || (href !== "/" && pathname.startsWith(href + "/")) || (href === "/projects" && (pathname.startsWith("/project/") || pathname === "/product-design")) || (href === "/creative" && pathname === "/visual-design");
 return (
  <>
  {skipTarget && <a href={"#" + skipTarget} className="portfolio-skip-link" onClick={event=>{
    const target = document.getElementById(skipTarget);
    if (target) {
     event.preventDefault();
     target.focus({preventScroll:true});
     target.scrollIntoView({block:"start",behavior:"instant"});
    }
   }}>Skip to content</a>}
  <nav ref={navRef} aria-label="Main navigation" className="portfolio-sidebar group/side" data-collapsed={collapsed} data-dock-hidden={dockHidden}
   onPointerEnter={handlePointerEnter} onPointerLeave={()=>setHovered(false)}
   onFocusCapture={event=>{ if (event.target.matches(":focus-visible")) setKeyboardFocus(true); }}
   onBlurCapture={event=>{ if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}>
   <div className="portfolio-sidebar-brand">
    <Brand {...(pathname === "/" ? { "aria-hidden": true } : { href: "/", "aria-label": "Chris Cruz — home" })} className="portfolio-home-link portfolio-sidebar-logo">
     <span className="portfolio-nav-mark relative block h-9 w-9 shrink-0" aria-hidden="true">
      <Image src="/brand-mark-animated-bright.svg" alt="" width={36} height={36} className="portfolio-nav-mark-default absolute inset-0 h-full w-full object-contain" priority/>
      <Image src="/logo-hover-animated-dark.svg" alt="" width={36} height={36} className="portfolio-nav-mark-hover absolute inset-0 h-full w-full object-contain" priority/>
     </span>
    </Brand>
    <PortfolioSearchTrigger variant="sidebar"/>
   </div>
   <div id="portfolio-destinations" className="portfolio-sidebar-links">
    {LINKS.map(({ label, short, href, icon: Icon }) => (
     <Link key={href} href={href} title={label} aria-label={label} aria-current={pathname === href ? "page" : isActive(href) ? "location" : undefined} className="portfolio-sidebar-item">
      <span className="portfolio-sidebar-icon"><Icon aria-hidden="true"/></span>
      <span className="portfolio-sidebar-label">{label}</span>
      <span className="portfolio-dock-label" aria-hidden="true">{short}</span>
     </Link>
    ))}
   </div>
   <div className="portfolio-sidebar-meta">
    <SidebarClock/>
    <div className="portfolio-sidebar-status" title="Always designing"><span className="portfolio-sidebar-status-icon" aria-hidden="true"><LuPenLine className="size-[15px]"/></span><span className="portfolio-sidebar-status-label">Always designing</span></div>
   </div>
   {/^\/(?:projects|creative|lab)\/[^/]+\/?$/.test(pathname) && <ReadingProgress key={pathname}/>}
  </nav>
  </>
 );
}
