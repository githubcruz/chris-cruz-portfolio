"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const MAX_REVEAL = 76;
function isNestedScroller(event) {
 return event.composedPath().some(node => {
  if (!(node instanceof HTMLElement) || node === document.body || node === document.documentElement) return false;
  if (node.scrollHeight <= node.clientHeight + 2) return false;
  return /auto|scroll|overlay/.test(getComputedStyle(node).overflowY);
 });
}

export default function OverscrollReveal() {
 const path = usePathname();
 const topRef = useRef(null);
 const bottomRef = useRef(null);

 useEffect(() => {
  if (!document.querySelector("main.portfolio-light > nav.portfolio-sidebar")) return;
  const top = topRef.current;
  const bottom = bottomRef.current;
  if (!top || !bottom) return;
  const media = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  let edge = null;
  let amount = 0;
  let releaseTimer = 0;

  const release = () => {
   window.clearTimeout(releaseTimer);
   releaseTimer = 0;
   top.style.setProperty("--edge-size", "0px");
   bottom.style.setProperty("--edge-size", "0px");
   top.removeAttribute("data-active");
   bottom.removeAttribute("data-active");
   edge = null;
   amount = 0;
  };
  const scrollBounds = () => {
   const root = document.scrollingElement || document.documentElement;
   return { y: root.scrollTop, max: Math.max(0,root.scrollHeight - root.clientHeight) };
  };
  const onWheel = event => {
   if (!media.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || isNestedScroller(event)) return;
   const { y, max } = scrollBounds();
   if (max < 4) return;
   const next = event.deltaY < 0 && y <= 2 ? top : event.deltaY > 0 && y >= max - 2 ? bottom : null;
   if (!next) { if (edge) release(); return; }
   if (edge !== next) { release(); edge = next; }
   const delta = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
   amount = Math.min(MAX_REVEAL, amount + Math.min(delta,120) * .36);
   edge.style.setProperty("--edge-size", amount.toFixed(1) + "px");
   edge.setAttribute("data-active","true");
   window.clearTimeout(releaseTimer);
   releaseTimer = window.setTimeout(release, 200);
  };
  const onScroll = () => {
   if (!edge) return;
   const { y, max } = scrollBounds();
   if ((edge === top && y > 3) || (edge === bottom && y < max - 3)) release();
  };
  window.addEventListener("wheel", onWheel, {passive:true});
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("blur", release);
  document.addEventListener("visibilitychange",release);
  media.addEventListener("change",release);
  return () => {
   release();
   window.removeEventListener("wheel",onWheel);
   window.removeEventListener("scroll",onScroll);
   window.removeEventListener("blur",release);
   document.removeEventListener("visibilitychange",release);
   media.removeEventListener("change",release);
  };
 },[path]);

 const artwork = () => <>
  <svg className="portfolio-edge-waves" viewBox="0 0 1440 96" preserveAspectRatio="xMidYMid slice" focusable="false">
   {[0,1,2,3,4,5].map(i=><path key={i} d={`M-160 ${19+i*9} C160 ${-32+i*9}, 380 ${73+i*9}, 720 ${30+i*9} S1260 ${-8+i*9}, 1600 ${35+i*9}`} fill="none" stroke="#0072ff" strokeWidth=".9" opacity={.14+i*.055}/>)}
  </svg>
  <div className="portfolio-edge-digits">
   {Array.from({length:6},(_,row)=><div key={row} className="portfolio-edge-digit-row" style={{"--digit-delay":`${-row*.19}s`}}>
    {Array.from({length:5},(_,group)=><span key={group} style={{"--group-delay":`${-((row*7+group*3)%11)*.13}s`}}>{Array.from({length:48},(_,i)=>String((i*7+row*3+group*9+Math.floor(i/3))%10)).join(" ")}</span>)}
   </div>)}
  </div>
  <span className="portfolio-edge-mark"/>
 </>;
 return <>
  <div ref={topRef} className="portfolio-edge-reveal portfolio-edge-top" aria-hidden="true">{artwork()}</div>
  <div ref={bottomRef} className="portfolio-edge-reveal portfolio-edge-bottom" aria-hidden="true">{artwork()}</div>
 </>;
}
