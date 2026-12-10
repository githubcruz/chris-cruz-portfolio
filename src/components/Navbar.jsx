"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LuHouse, LuLayers, LuPalette, LuUserRound, LuFileText, LuMail, LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import ReadingProgress from "./ReadingProgress";

const LINKS = [
 { label: "Overview", short: "Home", href: "/", icon: LuHouse },
 { label: "Product design", short: "Work", href: "/projects", icon: LuLayers },
 { label: "Creative work", short: "Creative", href: "/creative", icon: LuPalette },
 { label: "About me", short: "About", href: "/about", icon: LuUserRound },
 { label: "Résumé", short: "Résumé", href: "/resume", icon: LuFileText },
 { label: "Get in touch", short: "Contact", href: "/contact", icon: LuMail },
];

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
  <nav aria-label="Main navigation" className="portfolio-sidebar" data-collapsed={collapsed}>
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
   <div className="portfolio-sidebar-status"><span className="portfolio-sidebar-status-dot" aria-hidden="true"/><span className="portfolio-sidebar-status-label">Available for work</span></div>
   {/^\/(?:projects|creative)\/[^/]+\/?$/.test(pathname) && <ReadingProgress key={pathname}/>}
  </nav>
 );
}
