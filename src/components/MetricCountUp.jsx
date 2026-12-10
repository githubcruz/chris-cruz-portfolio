"use client";

import { useEffect, useRef } from "react";

// Count Up-inspired. Keep the final value readable by assistive technology
// and visible even when JavaScript or motion is disabled.
export default function MetricCountUp({ value, duration = 1050 }) {
 const target = String(value);
 const match = target.match(/^(\d+(?:\.\d+)?)([+%]?)$/);
 const number = match ? Number(match[1]) : 0;
 const digits = match ? (match[1].split(".")[1] || "").length : 0;
 const suffix = match ? match[2] : "";
 const ref = useRef(null);
 useEffect(() => {
  const el = ref.current;
  if (!el || !match || !window.IntersectionObserver) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  let frame = 0;
  let observer;
  const finish = () => {
   observer?.disconnect();
   if (frame) cancelAnimationFrame(frame);
   el.textContent = target;
  };
  observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.isIntersecting)) return;
   observer.disconnect();
   if (reduced.matches) return;
   const start = performance.now();
   const tick = now => {
    const p = Math.min(1, Math.max(0, (now - start) / Math.max(1, duration)));
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = p === 1 ? target : (number * eased).toFixed(digits) + suffix;
    if (p < 1) frame = requestAnimationFrame(tick);
   };
   frame = requestAnimationFrame(tick);
  }, { threshold: .25 });
  observer.observe(el);
  reduced.addEventListener("change", finish);
  return () => {
   finish();
   reduced.removeEventListener("change", finish);
  };
 }, [target, number, digits, suffix, duration]);
 return <span className="inline-grid tabular-nums align-baseline">
  <span className="sr-only">{target}</span>
  <span aria-hidden="true" style={{gridArea:"1 / 1",visibility:"hidden"}}>{target}</span>
  <span aria-hidden="true" ref={ref} style={{gridArea:"1 / 1"}}>{target}</span>
 </span>;
}
