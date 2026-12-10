"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LuHouse, LuLayers, LuPalette, LuUserRound, LuMail, LuPanelLeftClose, LuPanelLeftOpen, LuCalendarDays, LuClock3 } from "react-icons/lu";
import ReadingProgress from "./ReadingProgress";

const LINKS = [
 { label: "Overview", short: "Home", href: "/", icon: LuHouse },
 { label: "Product design", short: "Work", href: "/projects", icon: LuLayers },
 { label: "Creative work", short: "Creative", href: "/creative", icon: LuPalette },
 { label: "About me", short: "About", href: "/about", icon: LuUserRound },
 { label: "Get in touch", short: "Contact", href: "/contact", icon: LuMail },
];

const pacificDate = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", month: "short", day: "numeric" });
const pacificTime = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", hour12: true });

function SidebarClock() {
 const [now, setNow] = useState(null);
 useEffect(() => {
  const tick = () => setNow(new Date());
  tick();
  const timer = window.setInterval(tick, 1000);
  document.addEventListener("visibilitychange", tick);
  return () => {
   window.clearInterval(timer);
   document.removeEventListener("visibilitychange", tick);
  };
 }, []);
 const date = now ? pacificDate.format(now) : "Pacific Time";
 const time = now ? pacificTime.format(now) : "—";
 return (
  <div className="portfolio-sidebar-clock" title={date + " · " + time + " PT"}>
   <div className="portfolio-sidebar-meta-row">
    <LuCalendarDays className="size-[15px] shrink-0" aria-hidden="true"/>
    <span className="whitespace-nowrap group-data-[collapsed=true]/side:hidden">{date}</span>
   </div>
   <div className="portfolio-sidebar-meta-row portfolio-sidebar-time-row">
    <LuClock3 className="size-[15px] shrink-0" aria-hidden="true"/>
    <time dateTime={now?.toISOString()} className="whitespace-nowrap tabular-nums group-data-[collapsed=true]/side:text-[9px]">{time}<span className="ml-1 group-data-[collapsed=true]/side:block group-data-[collapsed=true]/side:ml-0 group-data-[collapsed=true]/side:text-center">PT</span></time>
   </div>
  </div>
 );
}

export default function Navbar() {
 const pathname = usePathname() || "/";
 const navRef = useRef(null);
 const [scrollCollapsed, setScrollCollapsed] = useState(false);
 const [hovered, setHovered] = useState(false);
 const [keyboardFocus, setKeyboardFocus] = useState(false);
 const [dockHidden, setDockHidden] = useState(false);
 const collapsed = scrollCollapsed && !hovered && !keyboardFocus;
 useEffect(() => {
  const desktop = window.matchMedia("(min-width: 1024px)");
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
   if (reduce.matches) return;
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
   if (desktop.matches) { setScrollCollapsed(sign > 0); setDockHidden(false); }
   else { setDockHidden(sign > 0); setScrollCollapsed(false); }
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  reset();
  window.addEventListener("scroll",schedule,{passive:true});
  desktop.addEventListener("change",reset);
  reduce.addEventListener("change",reset);
  return () => {
   if (raf) cancelAnimationFrame(raf);
   window.removeEventListener("scroll",schedule);
   desktop.removeEventListener("change",reset);
   reduce.removeEventListener("change",reset);
  };
 },[pathname]);
 function toggleSidebar() {
  setScrollCollapsed(!collapsed);
  setHovered(false);
  setKeyboardFocus(false);
 }
 function handlePointerEnter(event) {
  if (event.pointerType === "mouse" && window.matchMedia("(min-width:1024px) and (hover:hover) and (pointer:fine)").matches) setHovered(true);
 }
 const isActive = (href) => pathname === href || (href !== "/" && pathname.startsWith(href + "/")) || (href === "/projects" && pathname.startsWith("/project/"));
 return (
  <nav ref={navRef} aria-label="Main navigation" className="portfolio-sidebar group/side" data-collapsed={collapsed} data-dock-hidden={dockHidden}
   onPointerEnter={handlePointerEnter} onPointerLeave={()=>setHovered(false)}
   onFocusCapture={event=>{ if (event.target.matches(":focus-visible") && !event.target.closest(".portfolio-sidebar-toggle")) setKeyboardFocus(true); }}
   onBlurCapture={event=>{ if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}>
   <div className="portfolio-sidebar-brand">
    <Link href="/" className="portfolio-home-link portfolio-sidebar-logo" aria-label="Chris Cruz — home">
     <span className="portfolio-nav-mark relative block h-9 w-9 shrink-0" aria-hidden="true">
      <Image src="/brand-mark-animated-bright.svg" alt="" width={36} height={36} className="portfolio-nav-mark-default absolute inset-0 h-full w-full object-contain" priority/>
      <Image src="/logo-hover-animated-dark.svg" alt="" width={36} height={36} className="portfolio-nav-mark-hover absolute inset-0 h-full w-full object-contain" priority/>
     </span>
    </Link>
    <button type="button" className="portfolio-sidebar-toggle" onClick={toggleSidebar} aria-expanded={!collapsed} aria-controls="portfolio-destinations" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
     {collapsed ? <LuPanelLeftOpen aria-hidden="true"/> : <LuPanelLeftClose aria-hidden="true"/>}
    </button>
   </div>
   <div id="portfolio-destinations" className="portfolio-sidebar-links">
    {LINKS.map(({ label, short, href, icon: Icon }) => (
     <Link key={href} href={href} aria-label={label} aria-current={isActive(href) ? "page" : undefined} title={label} className="portfolio-sidebar-item">
      <span className="portfolio-sidebar-icon"><Icon aria-hidden="true"/></span>
      <span className="portfolio-sidebar-label">{label}</span>
      <span className="portfolio-dock-label" aria-hidden="true">{short}</span>
     </Link>
    ))}
   </div>
   <div className="portfolio-sidebar-meta">
    <SidebarClock/>
    <div className="portfolio-sidebar-status" title="Always designing" aria-label="Always designing"><span className="portfolio-sidebar-status-icon" aria-hidden="true"><span className="portfolio-sidebar-status-dot"/></span><span className="portfolio-sidebar-status-label">Always designing</span></div>
   </div>
   {/^\/(?:projects|creative)\/[^/]+\/?$/.test(pathname) && <ReadingProgress key={pathname}/>}
  </nav>
 );
}
