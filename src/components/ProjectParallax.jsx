"use client";

import { useEffect, useRef } from "react";
import styles from "./ProjectParallax.module.css";

// Scroll-driven image movement only; the outer frame and text stay still.
export default function ProjectParallax({ children, className, enabled = true, contain = false }) {
 const frameRef = useRef(null);
 const layerRef = useRef(null);

 useEffect(() => {
  if (!enabled) return;
  const frame = frameRef.current;
  const layer = layerRef.current;
  if (!frame || !layer || typeof IntersectionObserver === "undefined") return;

  const motion = window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
  let observer = null;
  let visible = false;
  let raf = 0;
  let listening = false;

  const paint = () => {
   raf = 0;
   if (!visible || !motion.matches) return;
   const rect = frame.getBoundingClientRect();
   const height = window.innerHeight;
   if (!rect.height || !height) return;
   const progress = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / ((height + rect.height) / 2)));
   // Cap translation at 12px, with less movement for the contained cover.
   const limit = Math.min(contain ? 8 : 12, rect.height * .024);
   layer.style.setProperty("--parallax-y", (-progress * limit).toFixed(2) + "px");
  };
  const schedule = () => { if (visible && !raf && motion.matches) raf = requestAnimationFrame(paint); };
  const stop = () => {
   observer?.disconnect();
   observer = null;
   visible = false;
   if (listening) {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    listening = false;
   }
   if (raf) cancelAnimationFrame(raf);
   raf = 0;
   layer.removeAttribute("data-parallax-active");
   layer.style.removeProperty("--parallax-y");
  };
  const sync = () => {
   stop();
   if (!motion.matches) return;
   layer.setAttribute("data-parallax-active", "true");
   observer = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    if (visible) schedule();
   }, { rootMargin: "80px 0px", threshold: 0 });
   observer.observe(frame);
   window.addEventListener("scroll", schedule, { passive: true });
   window.addEventListener("resize", schedule);
   listening = true;
  };
  sync();
  motion.addEventListener("change", sync);
  return () => { stop(); motion.removeEventListener("change", sync); };
 }, [enabled, contain]);

 // Retain the exact existing image structure when parallax is disabled.
 if (!enabled) return <div className={className}>{children}</div>;
 return <div ref={frameRef} className={className}>
  <div ref={layerRef} className={styles.layer} data-contain={contain ? "true" : undefined}>
   {children}
  </div>
 </div>;
}
