"use client";

import { Fragment, useEffect, useRef } from "react";
import styles from "./HeroMotionHeadline.module.css";
import HeroMotionHeadline from "./HeroMotionHeadline";

const settings = {
 primary: { duration:650, stagger:65 },
 caseStudy: { duration:600, stagger:40 },
 section: { duration:500, stagger:22 }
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
 if (variant === "primary" && !onScroll) return <HeroMotionHeadline text={text} accent={accent}/>;
 return <span ref={root} className={styles.reveal} data-motion-enter={onScroll?undefined:"true"} style={{"--motion-duration":config.duration+"ms"}}>
  {words.map(({word,accent},i)=><Fragment key={i}>{i>0?" ":null}<span className={styles.revealClip + (accent ? " " + styles.accentClip : "")}><span className={styles.revealWord+(accent?" "+styles.accent:"")} style={{"--word-delay":Math.min(i*config.stagger,240)+"ms"}}>{accent ? <span className={styles.maskedAccent}>{word}</span> : word}</span></span></Fragment>)}
 </span>;
}
