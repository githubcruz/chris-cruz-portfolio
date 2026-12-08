"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./AboutPortrait.module.css";

const portrait = "/photo/chris-about-portrait.jpg";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// The print-dot layer and pointer-local reveal follow the behavior of
// React Bits' Halftone Reveal (reactbits.dev/animations/halftone-reveal).
// This Canvas 2D implementation keeps the original image as the fallback.
export default function AboutPortrait({ priority = false }) {
 const box = useRef(null);
 const image = useRef(null);
 const canvas = useRef(null);
 const action = useRef(null);
 const [motion, setMotion] = useState(false);

 useEffect(() => {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const update = () => setMotion(!preference.matches);
  update();
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
 }, []);

 useEffect(() => {
  const holder = box.current, img = image.current, overlay = canvas.current;
  const context = overlay?.getContext("2d");
  if (!motion || !holder || !img || !overlay || !context || !window.ResizeObserver) return;

  const dotLayer = document.createElement("canvas");
  const dotContext = dotLayer.getContext("2d");
  const sampler = document.createElement("canvas");
  const sample = sampler.getContext("2d", { willReadFrequently:true });
  if (!dotContext || !sample) return;

  let size = 0, scale = 1, ready = false, hovering = false, frame = 0, since = null;
  let x = 0, y = 0, tx = 0, ty = 0, opacity = 0;
  const setMode = (mode) => { holder.dataset.halftoneState = mode; };

  function rebuild() {
   if (!img.complete || !img.naturalWidth) return;
   size = Math.round(holder.clientWidth);
   if (size < 2) return;
   scale = Math.min(window.devicePixelRatio || 1, 2);
   overlay.width = dotLayer.width = Math.round(size * scale);
   overlay.height = dotLayer.height = Math.round(size * scale);
   const count = Math.ceil(size / 6);
   sampler.width = sampler.height = count;
   sample.imageSmoothingQuality = "high";
   sample.drawImage(img, 0, 0, count, count);
   const pixels = sample.getImageData(0, 0, count, count).data;
   const cell = size / count;
   dotContext.setTransform(scale,0,0,scale,0,0);
   dotContext.fillStyle = "#070b12";
   dotContext.fillRect(0,0,size,size);
   for (let row = 0; row < count; row++) for (let col = 0; col < count; col++) {
    const i = (row * count + col) * 4;
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    const light = (.213 * r + .715 * g + .072 * b) / 255;
    if (light < .018) continue;
    dotContext.fillStyle = `rgb(${Math.min(255,r+24)},${Math.min(255,g+24)},${Math.min(255,b+24)})`;
    dotContext.beginPath();
    dotContext.arc((col+.5)*cell,(row+.5)*cell,cell*(.12+.49*Math.sqrt(light)),0,Math.PI*2);
    dotContext.fill();
   }
   if (!ready) { x = tx = size / 2; y = ty = size / 2; }
   ready = true;
   if (hovering || since !== null || opacity > .01) wake();
  }

  function draw(now) {
   frame = 0;
   if (!ready || document.hidden) return;
   let radius = size * .26;
   const elapsed = since === null ? null : clamp((now - since) / 980,0,1);
   if (elapsed !== null) {
    radius = size * (.12 + .64 * elapsed);
    tx = size * (.19 + .45 * elapsed);
    ty = size * (.37 + .18 * elapsed);
    if (elapsed >= 1) since = null;
   }
   const active = hovering || since !== null;
   opacity += ((active ? 1 : 0) - opacity) * .24;
   x += (tx - x) * .32;
   y += (ty - y) * .32;
   context.setTransform(scale,0,0,scale,0,0);
   context.globalCompositeOperation = "source-over";
   context.clearRect(0,0,size,size);
   if (opacity < .015 && !active) {
    overlay.style.opacity = "0";
    setMode("still");
    return;
   }
   context.drawImage(dotLayer,0,0,size,size);
   const reveal = context.createRadialGradient(x,y,radius*.6,x,y,radius);
   reveal.addColorStop(0,"rgba(0,0,0,1)");
   reveal.addColorStop(1,"rgba(0,0,0,0)");
   context.globalCompositeOperation = "destination-out";
   context.fillStyle = reveal;
   context.fillRect(0,0,size,size);
   overlay.style.opacity = String(opacity);
   if (since !== null || Math.abs(tx-x)+Math.abs(ty-y) > .28 || Math.abs((active ? 1:0)-opacity) > .012) wake();
  }

  function wake() { if (!frame && ready && !document.hidden) frame = requestAnimationFrame(draw); }
  const point = (event) => {
   if (event.pointerType === "touch" || !ready) return;
   const rect = holder.getBoundingClientRect();
   tx = event.clientX - rect.left;
   ty = event.clientY - rect.top;
   if (!hovering) { x = tx; y = ty; }
   hovering = true;
   since = null;
   setMode("hover");
   wake();
  };
  const leave = () => { hovering = false; wake(); };
  const play = () => {
   if (!ready) return;
   hovering = false;
   since = performance.now();
   x = tx = size * .19;
   y = ty = size * .37;
   setMode("playing");
   wake();
  };
  action.current = play;
  const resize = new ResizeObserver(rebuild);
  resize.observe(holder);
  img.addEventListener("load", rebuild);
  holder.addEventListener("pointerenter", point);
  holder.addEventListener("pointermove", point);
  holder.addEventListener("pointerleave", leave);
  holder.addEventListener("pointercancel", leave);
  document.addEventListener("visibilitychange", wake);
  rebuild();
  return () => {
   action.current = null;
   cancelAnimationFrame(frame);
   resize.disconnect();
   img.removeEventListener("load", rebuild);
   holder.removeEventListener("pointerenter", point);
   holder.removeEventListener("pointermove", point);
   holder.removeEventListener("pointerleave", leave);
   holder.removeEventListener("pointercancel", leave);
   document.removeEventListener("visibilitychange", wake);
  };
 }, [motion]);

 return (
  <div className={styles.frame} ref={box} data-halftone-state="still">
   <Image ref={image} src={portrait} alt="Illustrated portrait of Chris Cruz" fill
    sizes="(max-width: 768px) 85vw, 370px" className={styles.image} priority={priority}/>
   {motion && <>
    <canvas ref={canvas} className={styles.canvas} aria-hidden="true"/>
    <button type="button" className={styles.trigger} onClick={() => action.current?.()}
      aria-label="Play halftone reveal on Chris Cruz’s portrait"/>
   </>}
  </div>
 );
}
