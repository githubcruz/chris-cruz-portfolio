"use client";

import { useEffect, useRef } from "react";
import styles from "./ReadingProgress.module.css";

export default function ReadingProgress() {
 const ref = useRef(null);
 useEffect(() => {
  const bar = ref.current;
  const nav = bar?.closest("nav");
  // Each case study has its article or content wrapper directly after Navbar.
  const article = nav?.nextElementSibling;
  if (!bar || !article) return;
  let raf = 0;
  const update = () => {
   raf = 0;
   const rect = article.getBoundingClientRect();
   const span = rect.height - window.innerHeight;
   const fraction = span > 0 ? Math.max(0, Math.min(1, -rect.top / span)) : 1;
   bar.style.setProperty("--reading-progress", String(fraction));
   const percent = String(Math.round(fraction * 100));
   if (bar.getAttribute("aria-valuenow") !== percent) bar.setAttribute("aria-valuenow", percent);
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
  resize?.observe(article);
  window.addEventListener("scroll", schedule, { passive:true });
  window.addEventListener("resize", schedule);
  update();
  return () => {
   if (raf) cancelAnimationFrame(raf);
   resize?.disconnect();
   window.removeEventListener("scroll", schedule);
   window.removeEventListener("resize", schedule);
  };
 }, []);
 return <div ref={ref} className={styles.track} role="progressbar" aria-label="Case study reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
  <span className={styles.fill}/>
 </div>;
}
