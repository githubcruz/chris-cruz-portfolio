"use client";

import Image from "next/image";
import { Component, useCallback, useEffect, useState } from "react";
import styles from "./AboutPortrait.module.css";

class BadgeErrorBoundary extends Component {
 state = { failed: false };
 static getDerivedStateFromError() { return { failed: true }; }
 componentDidCatch() { this.props.onError(); }
 render() { return this.state.failed ? null : this.props.children; }
}

export default function AboutPortrait({priority=false}) {
 const [motionAllowed,setMotionAllowed] = useState(null);
 const [requested,setRequested] = useState(false);
 const [Lanyard,setLanyard] = useState(null);
 const [ready,setReady] = useState(false);
 const [failed,setFailed] = useState(false);

 const stop = useCallback(() => { setRequested(false); setReady(false); }, []);
 const fail = useCallback(() => { stop(); setFailed(true); }, [stop]);
 useEffect(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => {
   setMotionAllowed(!reduced.matches);
   if (reduced.matches) stop();
  };
  sync();
  reduced.addEventListener("change",sync);
  return () => reduced.removeEventListener("change",sync);
 }, [stop]);

 // Import Three.js and load the back texture only after the visitor opts in.
 // The original front artwork is already visible in the server-rendered page.
 useEffect(() => {
  if (!requested || !motionAllowed || Lanyard) return;
  let current = true;
  import("./Lanyard").then(module => {
   if (current) setLanyard(() => module.default);
  }).catch(() => { if (current) fail(); });
  return () => { current = false; };
 }, [requested,motionAllowed,Lanyard,fail]);

 // Keep the static artwork available even if a graphics driver or texture stalls.
 useEffect(() => {
  if (!requested || ready) return;
  const timeout = window.setTimeout(fail,20000);
  return () => window.clearTimeout(timeout);
 }, [requested,ready,fail]);

 const active = requested && motionAllowed;
 const showInteractive = active && ready;
 const toggle = () => {
  if (active) stop();
  else if (motionAllowed && !failed) setRequested(true);
 };

 return (
  <div className={styles.stage} data-testid="about-badge" data-mode={showInteractive ? "interactive" : active ? "loading" : "static"}>
   <div className={styles.scene} role="img" aria-label="Illustrated Chris Cruz designer badge" aria-busy={!!(active && !ready)}>
    <div className={styles.staticBadge} aria-hidden="true" style={{visibility:showInteractive ? "hidden" : "visible"}}>
     <span className={styles.strap}/>
     <span className={styles.clip}/>
     <div className={styles.card}>
      <Image src="/card-front.webp" alt="" width={1024} height={1440} unoptimized crossOrigin="anonymous" className={styles.image} priority={priority}/>
     </div>
    </div>
    {active && Lanyard && <div className={styles.canvas} aria-hidden="true" style={{visibility:showInteractive ? "visible" : "hidden"}}>
     <BadgeErrorBoundary onError={fail}><Lanyard
      frontImage="/card-front.webp"
      backImage="/card-back.png"
      imageFit="cover"
      orientation="portrait"
      finish="glossy"
      metal="silver"
      cardColor="#ffffff"
      anchor="center"
      strapLength={0.5}
      strapWidth={0.65}
      gravity={1}
      damping={0.5}
      elasticity={0.5}
      interactive={true}
      intro={false}
      onReady={() => setReady(true)}
      onError={fail}
      cornerRadius={0.5}
      size={0.55}
      breeze={0}
      strapColor="#111111"
     /></BadgeErrorBoundary>
    </div>}
    <div aria-hidden="true" className={styles.fade}/>
   </div>
   <div className={styles.controls}>
    {motionAllowed && !failed && <button type="button" className="portfolio-action portfolio-action--secondary portfolio-action--compact" onClick={toggle}>
      {showInteractive ? "Stop interactive badge" : active ? "Cancel loading badge" : "Play with the badge"}
    </button>}
    <p role="status" className={failed ? styles.fallback : "sr-only"}>
      {failed ? "Interactive badge unavailable. Showing the original artwork." : showInteractive ? "Interactive badge ready. Drag or tap the badge to move it." : active ? "Loading interactive badge." : ""}
    </p>
   </div>
  </div>
 );
}
