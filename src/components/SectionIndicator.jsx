"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./SectionIndicator.module.css";

function getSections(main, path) {
 const footer = main.querySelector(":scope > footer");
 const items = [{label:"Overview", target:main}];
 if (path === "/projects/meta-blueprint") {
  // Use the same ten anchors and labels as the case study's chapter navigation.
  // The rail includes Overview at 01, then chapters 01–10 at 02–11.
  const chapters = [
   ["The challenge","blueprint-challenge"],
   ["The rebrand","blueprint-rebrand"],
   ["Figma system","system"],
   ["Web implementation","implementation"],
   ["AI learning","ai-learning"],
   ["Motion design","blueprint-motion"],
   ["Localization","blueprint-localization"],
   ["Collaboration","blueprint-collaboration"],
   ["What changed","outcome"],
   ["Reflection","blueprint-reflection"]
  ];
  for (const [label,id] of chapters) {
   const target = Array.from(main.querySelectorAll("[id]")).find(el => el.id === id);
   if (target) items.push({label,target});
  }
  return items;
 }
 if (path === "/projects/meta-image-privacy") {
  const chapters = [["The challenge","safeshare-challenge"],["Primary user","safeshare-user"],["Design exploration","safeshare-exploration"],["The solution","safeshare-solution"],["Final UI","safeshare-final-ui"],["Validation","safeshare-validation"],["My contribution","safeshare-contribution"],["Reflection","safeshare-reflection"]];
  for (const [label,id] of chapters) {
   const target = main.querySelector("#"+id);
   if (target) items.push({label,target});
  }
  return items;
 }
 if (path === "/") {
  // Homepage dots represent content sections, not the short footer.
  // Contact remains active through the footer at the bottom of the page.
  for (const [label, selector] of [["Experience","#experience-section"],["Selected work","#work-section"],["Creative work","#creative-highlights-section"],["Capabilities","#capabilities-section"],["Contact","#contact-section"]]) {
   const target = main.querySelector(selector);
   if (target) items.push({label,target});
  }
  return items;
 } else {
  const headings = Array.from(main.querySelectorAll("h2")).filter(el => !el.closest("nav, footer, [aria-hidden='true']") && el.getClientRects().length);
  // Keep the rail compact on lengthy case studies.
  const step = Math.max(1, Math.ceil(headings.length / 9));
  for (const [index, heading] of headings.entries()) {
   if (index % step !== 0) continue;
   const label = heading.textContent?.replace(/\s+/g," ").trim();
   if (label) items.push({label,target:heading});
  }
 }
 if (footer) items.push({label:"Footer",target:footer});
 return items;
}

export default function SectionIndicator() {
 const path = usePathname();
 const [items, setItems] = useState([]);
 const [active, setActive] = useState(0);
 const [enabled, setEnabled] = useState(false);
 const sections = useRef([]);
 const [idle, setIdle] = useState(false);
 useEffect(() => {
  const main = document.querySelector("main.portfolio-light:has(> nav.portfolio-sidebar)");
  const media = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (forced-colors: none)");
  let frame = 0;
  let idleTimer = 0;
  const onScroll = () => {
   setIdle(false);
   window.clearTimeout(idleTimer);
   idleTimer = window.setTimeout(() => setIdle(true), 1400);
   schedule();
  };
  let observer;
  let mutation;
  let current = -1;
  const root = document.documentElement;
  const measure = () => {
   frame = 0;
   if (!main || !media.matches || sections.current.length < 2) return;
   const max = root.scrollHeight - window.innerHeight;
   if (max <= 8) { root.removeAttribute("data-section-rail"); setEnabled(false); return; }
   root.setAttribute("data-section-rail","true");
   setEnabled(true);
   let next = 0;
   if (window.scrollY >= max - 8) next = sections.current.length - 1;
   else {
    const reference = window.innerHeight * .44;
    sections.current.forEach(({target}, i) => {
     if (target.getBoundingClientRect().top <= reference) next = i;
    });
   }
   if (next !== current) { current = next; setActive(next); }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
  const refresh = () => {
   if (!main || !media.matches) {
    root.removeAttribute("data-section-rail");
    sections.current = [];
    setItems([]); setEnabled(false); return;
   }
   const next = getSections(main,path);
   const same = next.length === sections.current.length && next.every((item,index) => item.target === sections.current[index].target && item.label === sections.current[index].label);
   if (!same) {
    sections.current = next;
    setItems(next.map(({label})=>label));
    current = -1;
   }
   if (sections.current.length < 2) { root.removeAttribute("data-section-rail"); setEnabled(false); }
   schedule();
  };
  refresh();
  if (main && typeof ResizeObserver !== "undefined") {
   observer = new ResizeObserver(schedule);
   observer.observe(main);
  }
  if (main && typeof MutationObserver !== "undefined") {
   mutation = new MutationObserver(refresh);
   mutation.observe(main,{childList:true,subtree:true});
  }
  media.addEventListener("change",refresh);
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();
  window.addEventListener("resize",schedule);
  return () => {
   root.removeAttribute("data-section-rail");
   if (frame) cancelAnimationFrame(frame);
   observer?.disconnect(); mutation?.disconnect();
   media.removeEventListener("change",refresh);
   window.clearTimeout(idleTimer);
   window.removeEventListener("scroll",onScroll);
   window.removeEventListener("resize",schedule);
  };
 },[path]);

 function jump(index) {
  const target = sections.current[index]?.target;
  if (!target) return;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  if (index === 0) window.scrollTo({top:0,behavior});
  else {
   const top = target.getBoundingClientRect().top + window.scrollY - 24;
   window.scrollTo({top:Math.max(0,top),behavior});
  }
 }
 if (!enabled || items.length < 2) return null;
 return <nav aria-label="On this page" className={styles.rail} data-idle={idle}>
  {items.map((label,index)=><button key={index + ":" + label} type="button" className={styles.step} aria-label={"Jump to " + label} aria-current={active===index?"location":undefined} onClick={()=>jump(index)}>
   <span aria-hidden="true" className={styles.dot}/>
   <span aria-hidden="true" className={styles.tooltip}>{label}</span>
  </button>)}
  <span aria-hidden="true" className={styles.count}><span className={styles.currentCount}>{String(active+1).padStart(2,"0")}</span><span className={styles.totalCount}> / {String(items.length).padStart(2,"0")}</span></span>
 </nav>;
}
