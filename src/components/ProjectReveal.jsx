"use client";

import { useEffect, useRef } from "react";

// Animated Content-inspired reveal, retaining article semantics and grid layout.
// Content is always visible without JavaScript and after the one-time animation.
export default function ProjectReveal({ children, className = "", delay = 0, animate = true }) {
 const ref = useRef(null);
 useEffect(() => {
  const el = ref.current;
  if (!animate || !el || typeof IntersectionObserver === "undefined" || typeof el.animate !== "function") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  let animation;
  let observer;
  const stop = () => { observer?.disconnect(); animation?.cancel(); };
  observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.isIntersecting)) return;
   observer.disconnect();
   if (reduced.matches || el.matches(":focus-within")) return;
   animation = el.animate(
    [{ opacity: .35, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 560, delay: Math.max(0, Math.min(delay, 150)), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
   );
  }, { threshold: 0, rootMargin: "0px 0px 20px 0px" });
  // Do not animate a card that is already visibly on screen at hydration.
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) return;
  observer.observe(el);
  el.addEventListener("focusin", stop);
  reduced.addEventListener("change", stop);
  return () => {
   stop();
   el.removeEventListener("focusin", stop);
   reduced.removeEventListener("change", stop);
  };
 }, [delay, animate]);
 return <article ref={ref} className={className}>{children}</article>;
}
