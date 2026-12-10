"use client";

import { useEffect, useRef } from "react";
import styles from "./CaseStudyScrollExpand.module.css";

// Scroll Expand-inspired: preserve the original image ratio and native page scroll.
export default function CaseStudyScrollExpand({ children, className = "" }) {
 const root = useRef(null);
 const frame = useRef(null);
 useEffect(() => {
  const el = root.current;
  const media = frame.current;
  if (!el || !media) return;
  const query = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  let raf = 0;
  const update = () => {
   raf = 0;
   if (!query.matches) {
    media.style.removeProperty("--expand-scale");
    return;
   }
   const vh = window.innerHeight;
   const top = el.getBoundingClientRect().top;
   const p = Math.max(0, Math.min(1, (vh * .93 - top) / (vh * .52)));
   const eased = p * p * (3 - 2 * p);
   media.style.setProperty("--expand-scale", (0.86 + .14 * eased).toFixed(4));
  };
  const schedule = () => { if (!raf) raf = window.requestAnimationFrame(update); };
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  query.addEventListener("change", schedule);
  return () => {
   window.removeEventListener("scroll", schedule);
   window.removeEventListener("resize", schedule);
   query.removeEventListener("change", schedule);
   if (raf) window.cancelAnimationFrame(raf);
   media.style.removeProperty("--expand-scale");
  };
 }, []);
 return <div ref={root} className={styles.root}>
  <div ref={frame} className={`${className} ${styles.frame}`}>{children}</div>
 </div>;
}
