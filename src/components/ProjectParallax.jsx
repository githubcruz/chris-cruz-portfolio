"use client";

import { useEffect, useRef } from "react";
import styles from "./ProjectParallax.module.css";

// Scroll-driven image movement only; the outer frame and text stay still.
export default function ProjectParallax({ children, className, enabled = true, contain = false, interactive = false }) {
 const frameRef = useRef(null);
 const layerRef = useRef(null);
 const maskRef = useRef(null);
 const tiltRef = useRef(null);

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

 // Reveal artwork independently of the scroll and hover transforms.
 useEffect(() => {
  if (!enabled) return;
  const frame = frameRef.current;
  const mask = maskRef.current;
  if (!frame || !mask || typeof IntersectionObserver === "undefined" || typeof mask.animate !== "function") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rect = frame.getBoundingClientRect();
  // Never hide images that are already visible on arrival or without JavaScript.
  if (reduced.matches || (rect.top < window.innerHeight && rect.bottom > 0)) return;
  let animation;
  let observer;
  const link = frame.closest("a");
  const finish = () => { observer?.disconnect(); animation?.cancel(); };
  observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.isIntersecting)) return;
   observer.disconnect();
   if (reduced.matches || link?.matches(":focus-visible")) return;
   animation = mask.animate(
    [{ clipPath:"inset(100% 0 0 0)" }, { clipPath:"inset(0 0 0% 0)" }],
    { duration:720, easing:"cubic-bezier(.22,1,.36,1)" }
   );
  }, {threshold:0, rootMargin:"0px 0px 0px 0px"});
  observer.observe(frame);
  link?.addEventListener("focusin", finish);
  reduced.addEventListener("change", finish);
  return () => {
   finish();
   link?.removeEventListener("focusin", finish);
   reduced.removeEventListener("change", finish);
  };
 }, [enabled]);

 // Small pointer-driven perspective, restricted to the artwork and fine pointers.
 useEffect(() => {
  if (!enabled && !interactive) return;
  const frame = frameRef.current;
  const tilt = tiltRef.current;
  if (!frame || !tilt) return;
  const motion = window.matchMedia("(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let raf = 0;
  let pointer = null;
  const reset = () => {
   if (raf) cancelAnimationFrame(raf);
   raf = 0;
   pointer = null;
   tilt.style.removeProperty("--tilt-x");
   tilt.style.removeProperty("--tilt-y");
  };
  const paint = () => {
   raf = 0;
   if (!pointer || !motion.matches) return;
   const rect = frame.getBoundingClientRect();
   if (!rect.width || !rect.height) return;
   const clamp = value => Math.max(-1, Math.min(1, value));
   const x = clamp((pointer.x - rect.left) / rect.width * 2 - 1);
   const y = clamp((pointer.y - rect.top) / rect.height * 2 - 1);
   const strength = contain ? 1.8 : 2.5;
   tilt.style.setProperty("--tilt-x", (-y * strength).toFixed(2) + "deg");
   tilt.style.setProperty("--tilt-y", (x * strength).toFixed(2) + "deg");
  };
  const move = event => {
   if (!motion.matches || event.pointerType === "touch") return;
   pointer = {x:event.clientX,y:event.clientY};
   if (!raf) raf = requestAnimationFrame(paint);
  };
  frame.addEventListener("pointermove", move, {passive:true});
  frame.addEventListener("pointerleave", reset);
  frame.addEventListener("pointercancel", reset);
  window.addEventListener("blur", reset);
  motion.addEventListener("change", reset);
  return () => {
   reset();
   frame.removeEventListener("pointermove", move);
   frame.removeEventListener("pointerleave", reset);
   frame.removeEventListener("pointercancel", reset);
   window.removeEventListener("blur", reset);
   motion.removeEventListener("change", reset);
  };
 }, [enabled, contain, interactive]);

 // Retain the exact existing image structure when both effects are disabled.
 if (!enabled && !interactive) return <div className={className}>{children}</div>;
 return <div ref={frameRef} className={className} data-project-preview={interactive ? "" : undefined}>
  <div ref={maskRef} className={styles.mask}>
   <div ref={layerRef} className={styles.layer} data-contain={contain ? "true" : undefined}>
    <div ref={tiltRef} className={styles.tilt}>
     {children}
    </div>
   </div>
  </div>
 </div>;
}
