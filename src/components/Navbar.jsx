"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LuHouse, LuLayers, LuPalette, LuUserRound, LuFileText, LuMail, LuPanelLeftClose, LuPanelLeftOpen, LuCalendarDays, LuClock3 } from "react-icons/lu";
import ReadingProgress from "./ReadingProgress";

const LINKS = [
 { label: "Overview", short: "Home", href: "/", icon: LuHouse },
 { label: "Product design", short: "Work", href: "/projects", icon: LuLayers },
 { label: "Creative work", short: "Creative", href: "/creative", icon: LuPalette },
 { label: "About me", short: "About", href: "/about", icon: LuUserRound },
 { label: "Résumé", short: "Résumé", href: "/resume", icon: LuFileText },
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
  <div className="mt-1 border-t border-[#e9e9ed] px-3 pt-3 pb-1 text-[11px] leading-5 text-[#526174] group-data-[collapsed=true]/side:px-0" title={date + " · " + time + " PT"}>
   <div className="flex items-center gap-2 group-data-[collapsed=true]/side:justify-center">
    <LuCalendarDays className="size-[15px] shrink-0" aria-hidden="true"/>
    <span className="whitespace-nowrap group-data-[collapsed=true]/side:hidden">{date}</span>
   </div>
   <div className="mt-1 flex items-center gap-2 group-data-[collapsed=true]/side:flex-col group-data-[collapsed=true]/side:gap-0">
    <LuClock3 className="size-[15px] shrink-0" aria-hidden="true"/>
    <time dateTime={now?.toISOString()} className="whitespace-nowrap tabular-nums group-data-[collapsed=true]/side:text-[9px]">{time}<span className="ml-1 group-data-[collapsed=true]/side:block group-data-[collapsed=true]/side:ml-0 group-data-[collapsed=true]/side:text-center">PT</span></time>
   </div>
  </div>
 );
}

export default function Navbar() {
 const pathname = usePathname() || "/";
 const [collapsed, setCollapsed] = useState(false);
 useEffect(() => {
  try { setCollapsed(sessionStorage.getItem("portfolio-nav-collapsed") === "true"); } catch {}
 }, []);
 function toggleSidebar() {
  const next = !collapsed;
  setCollapsed(next);
  try { sessionStorage.setItem("portfolio-nav-collapsed", String(next)); } catch {}
 }
 const isActive = (href) => pathname === href || (href !== "/" && pathname.startsWith(href + "/")) || (href === "/projects" && pathname.startsWith("/project/"));
 return (
  <nav aria-label="Main navigation" className="portfolio-sidebar group/side" data-collapsed={collapsed}>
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
   <div className="mt-auto hidden shrink-0 lg:block">
    <SidebarClock/>
    <div className="portfolio-sidebar-status" title="Always designing" aria-label="Always designing"><span className="portfolio-sidebar-status-dot" aria-hidden="true"/><span className="portfolio-sidebar-status-label">Always designing</span></div>
   </div>
   {/^\/(?:projects|creative)\/[^/]+\/?$/.test(pathname) && <ReadingProgress key={pathname}/>}
  </nav>
 );
}
