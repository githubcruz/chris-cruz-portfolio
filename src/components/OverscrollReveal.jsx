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
  const main = document.querySelector("main.portfolio-light > nav.portfolio-sidebar")?.parentElement;
  if (!main) return;
  const top = topRef.current;
  const bottom = bottomRef.current;
  if (!top || !bottom) return;
  const media = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  let edge = null;
  let amount = 0;
  let releaseTimer = 0;
  let fadeUntil = 0;

  // The gray grid is painted from the main content box, while the blue field
  // is fixed to the viewport. Match its phase, including the sidebar gutter,
  // scroll offset at the bottom, and any main padding or border.
  const alignDots = () => {
   const rect = main.getBoundingClientRect();
   const style = getComputedStyle(main);
   const step = parseFloat(style.getPropertyValue("--portfolio-dot-step")) || 24;
   const phase = value => ((value % step) + step) % step;
   const x = phase(rect.left + (parseFloat(style.borderLeftWidth) || 0) + (parseFloat(style.paddingLeft) || 0));
   const y = phase(rect.top + (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.paddingTop) || 0));
   for (const layer of [top, bottom]) {
    layer.style.setProperty("--edge-grid-x", x.toFixed(3) + "px");
    layer.style.setProperty("--edge-grid-y", y.toFixed(3) + "px");
   }
  };
  const release = () => {
   if (edge) fadeUntil = performance.now() + 280;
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
   if (!next) { if (edge) { alignDots(); release(); } return; }
   if (edge !== next) { release(); edge = next; }
   alignDots();
   const delta = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
   amount = Math.min(MAX_REVEAL, amount + Math.min(delta,120) * .36);
   edge.style.setProperty("--edge-size", amount.toFixed(1) + "px");
   edge.setAttribute("data-active","true");
   window.clearTimeout(releaseTimer);
   releaseTimer = window.setTimeout(release, 200);
  };
  const onScroll = () => {
   if (!edge && performance.now() >= fadeUntil) return;
   alignDots();
   if (!edge) return;
   const { y, max } = scrollBounds();
   if ((edge === top && y > 3) || (edge === bottom && y < max - 3)) release();
  };
  const onResize = () => {
   if (edge || performance.now() < fadeUntil) alignDots();
  };
  window.addEventListener("wheel", onWheel, {passive:true});
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("resize", onResize, {passive:true});
  window.addEventListener("blur", release);
  document.addEventListener("visibilitychange",release);
  media.addEventListener("change",release);
  return () => {
   release();
   window.removeEventListener("wheel",onWheel);
   window.removeEventListener("scroll",onScroll);
   window.removeEventListener("resize",onResize);
   window.removeEventListener("blur",release);
   document.removeEventListener("visibilitychange",release);
   media.removeEventListener("change",release);
  };
 },[path]);

 return <>
  <div ref={topRef} className="portfolio-edge-reveal portfolio-edge-top" aria-hidden="true"><div className="portfolio-edge-dots"/></div>
  <div ref={bottomRef} className="portfolio-edge-reveal portfolio-edge-bottom" aria-hidden="true"><div className="portfolio-edge-dots"/></div>
 </>;
}
