"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./HeadlineStroke.module.css";

// Inline adaptation of React Bits StrokeText's SVG glyph-dash and fill-wipe
// approach. https://github.com/DavidHDev/react-bits
// Keep actual HTML text in the heading for natural layout, SSR and accessibility.
const BLUE = "#0072FF";
const DRAW = 1.2;
const FILL_DELAY = .15;

export default function HeadlineStroke({ text }) {
 const root = useRef(null);

 useEffect(() => {
  const element = root.current;
  if (!element || !("IntersectionObserver" in window)) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;
  let disposed = false;
  let started = false;
  let timeline;
  let observer;

  const words = Array.from(element.querySelectorAll("[data-stroke-word]"));
  const fills = words.map(word => word.querySelector("[data-stroke-fill]"));
  const outlines = words.map(word => word.querySelector("svg"));
  const glyphs = Array.from(element.querySelectorAll("[data-stroke-glyph]"));

  const finish = () => {
   timeline?.kill();
   element.removeAttribute("data-drawing");
   gsap.set(fills, { clearProps: "clipPath" });
   gsap.set(glyphs, { clearProps: "strokeDasharray,strokeDashoffset" });
  };

  const start = () => {
   if (disposed || started || motion.matches || !words.length) return;
   started = true;
   observer?.disconnect();
   // Match the SVG baseline to the real inline text, including responsive fonts.
   for (const word of words) {
    const marker = word.querySelector("[data-stroke-baseline]");
    const svg = word.querySelector("svg");
    const label = svg.querySelector("text");
    const font = getComputedStyle(word);
    const bounds = word.getBoundingClientRect();
    const baseline = marker.getBoundingClientRect().top - bounds.top;
    if (!bounds.width || !bounds.height || !Number.isFinite(baseline)) return;
    svg.setAttribute("viewBox", "0 0 " + bounds.width + " " + bounds.height);
    label.setAttribute("y", String(baseline));
    label.style.fontFamily = font.fontFamily;
    label.style.fontSize = font.fontSize;
    label.style.fontWeight = font.fontWeight;
    label.style.letterSpacing = font.letterSpacing;
    const dash = Math.max(200, parseFloat(font.fontSize) * 7);
    gsap.set(label.querySelectorAll("[data-stroke-glyph]"), { strokeDasharray: dash, strokeDashoffset: dash });
   }
   gsap.set(fills, { clipPath: "inset(-.15em 100% -.2em -.05em)" });
   element.setAttribute("data-drawing", "true");
   timeline = gsap.timeline({ onComplete: finish });
   timeline.to(glyphs, { strokeDashoffset: 0, duration: DRAW, stagger: .025, ease: "power2.out" }, 0);
   const fillDuration = .6;
   const count = fills.length;
   fills.forEach((fill, i) => {
    timeline.to(fill, { clipPath: "inset(-.15em -.05em -.2em -.05em)", duration: fillDuration / count, ease: "none" }, DRAW + FILL_DELAY + i * fillDuration / count);
   });
  };

  observer = new IntersectionObserver(entries => {
   if (entries.some(entry => entry.isIntersecting)) start();
  }, { threshold: .15 });
  const observe = () => { if (!disposed && !motion.matches) observer.observe(element); };
  if (document.fonts?.ready) document.fonts.ready.then(observe, observe);
  else observe();

  const onMotion = () => { if (motion.matches) { observer.disconnect(); finish(); } };
  const onResize = () => { if (started) finish(); };
  motion.addEventListener?.("change", onMotion);
  window.addEventListener("resize", onResize);
  return () => {
   disposed = true;
   observer.disconnect();
   motion.removeEventListener?.("change", onMotion);
   window.removeEventListener("resize", onResize);
   finish();
  };
 }, [text]);

 return (
  <span ref={root} className="portfolio-display-accent">
   {String(text).split(" ").map((word, index) => (
    <span key={index}>{index > 0 ? " " : ""}<span className={styles.word} data-stroke-word>
     <span className={styles.fill} data-stroke-fill>{word}</span><span className={styles.baseline} data-stroke-baseline aria-hidden="true"/>
     <svg className={styles.outline} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <text x="0" y="0" fill="none" stroke={BLUE} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
       {Array.from(word).map((char, i) => <tspan key={i} data-stroke-glyph>{char}</tspan>)}
      </text>
     </svg>
    </span></span>
   ))}
  </span>
 );
}
