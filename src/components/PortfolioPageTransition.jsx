"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const isPortfolio = path => path === "/" || /^\/(?:projects|creative|lab)(?:\/[^/]+)?\/?$/.test(path || "") || /^\/(?:about|contact|resume)\/?$/.test(path || "");

export default function PortfolioPageTransition() {
 const path = usePathname();
 const previous = useRef(path);
 useEffect(() => {
  const prior = previous.current;
  previous.current = path;
  // Keep initial page entrances, login, and admin routes independent.
  if (prior === path || !isPortfolio(path) || !isPortfolio(prior)) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;
  const nav = document.querySelector('main.portfolio-light > nav[aria-label="Main navigation"]');
  const content = nav?.nextElementSibling;
  if (!content || typeof content.animate !== "function") return;
  // Animate only the incoming content, not the fixed nav, cursor or footer.
  // A fade does not alter sticky positioning, scroll restoration or layout.
  const animation = content.animate([{opacity:.52},{opacity:1}],{
   duration:340,easing:"cubic-bezier(.2,.65,.25,1)"
  });
  const cancel = () => animation.cancel();
  motion.addEventListener("change", cancel);
  content.addEventListener("focusin", cancel);
  return () => {
   cancel();
   motion.removeEventListener("change", cancel);
   content.removeEventListener("focusin", cancel);
  };
 }, [path]);
 return null;
}
