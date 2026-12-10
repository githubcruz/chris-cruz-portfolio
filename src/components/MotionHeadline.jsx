"use client";

import { Fragment, useEffect, useRef } from "react";
import styles from "./HeroMotionHeadline.module.css";

const settings = {
 primary: { duration:700, stagger:48, blur:8, rise:14 },
 caseStudy: { duration:600, stagger:40, blur:5, rise:10 },
 section: { duration:500, stagger:22, blur:3, rise:7 }
};

export default function MotionHeadline({ text, accent = "", variant = "primary", onScroll = false }) {
 const root = useRef(null);
 const config = settings[variant] || settings.primary;
 const words = [...String(text).trim().split(/\s+/).filter(Boolean).map(word=>({word,accent:false})), ...String(accent).trim().split(/\s+/).filter(Boolean).map(word=>({word,accent:true}))];
 useEffect(() => {
  const el = root.current;
  if (!onScroll || !el || typeof IntersectionObserver === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  const bounds = el.getBoundingClientRect();
  // Never hide text that is already visible when hydration completes.
  if (bounds.top < window.innerHeight && bounds.bottom > 0) return;
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(entry=>entry.isIntersecting)) return;
   observer.disconnect();
   if (!reduced.matches) el.setAttribute("data-motion-enter","true");
  }, {threshold:0,rootMargin:"0px 0px 30px 0px"});
  observer.observe(el);
  return () => { observer.disconnect(); el.removeAttribute("data-motion-enter"); };
 }, [text,accent,onScroll]);
 return <span ref={root} className={styles.reveal} data-motion-enter={onScroll?undefined:"true"} style={{"--motion-duration":config.duration+"ms","--motion-blur":config.blur+"px","--motion-rise":config.rise+"px"}}>
  {words.map(({word,accent},i)=><Fragment key={i}>{i>0?" ":null}<span className={styles.revealWord+(accent?" "+styles.accent:"")} style={{"--word-delay":Math.min(i*config.stagger,240)+"ms"}}>{accent ? <span className={styles.maskedAccent}>{word}</span> : word}</span></Fragment>)}
 </span>;
}
