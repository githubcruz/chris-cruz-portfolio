"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GradientASCII = dynamic(() => import("./GradientASCII"), { ssr: false });
const colors = ["#ffffff", "#0072ff"];

export default function FooterMotion() {
 const ref = useRef(null);
 const [ready,setReady] = useState(false);
 useEffect(() => {
  const el = ref.current;
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let near = false;
  const sync = () => setReady(near && !reduced.matches);
  const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
   near = entry.isIntersecting || near;
   sync();
   if (near) observer.disconnect();
  }, {rootMargin:"240px"}) : null;
  if (observer) observer.observe(el);
  else { near = true; sync(); }
  reduced.addEventListener("change",sync);
  return () => { observer?.disconnect(); reduced.removeEventListener("change",sync); };
 }, []);
 return <div ref={ref} style={{position:"absolute",inset:0}}>
  {ready && <GradientASCII colors={colors} shape="rise" characters=" 01" cellSize={18} density={0.48} glyphOpacity={0.3} gradientOpacity={0.87} glow={0.23} flicker={0.3} intro={false} dpr={1}/>}
 </div>;
}
