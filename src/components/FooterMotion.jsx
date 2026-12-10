"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GradientASCII = dynamic(() => import("./GradientASCII"), { ssr: false });
const colors = ["#ffffff", "#acd4ff", "#0072ff"];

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
  {ready && <GradientASCII colors={colors} shape="rise" characters=" 0123456789" cellSize={12} density={0.88} glyphOpacity={0.38} gradientOpacity={0.25} glow={0.025} flicker={0.7} speed={1.85} flow={1.15} softness={0.36} grain={0.025} lightMode={true} intro={false} dpr={1}/>}
 </div>;
}
