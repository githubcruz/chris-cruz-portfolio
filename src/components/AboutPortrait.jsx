"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { preload } from "react-dom";

function UnavailableLanyard({ onError }) {
 useEffect(() => { onError?.(); }, [onError]);
 return null;
}
const Lanyard = dynamic(() => import("./Lanyard").catch(() => ({ default: UnavailableLanyard })), { ssr: false });

export default function AboutPortrait({priority=false}) {
 const [motion,setMotion] = useState(null);
 const [ready,setReady] = useState(false);
 const [failed,setFailed] = useState(false);
 // Start fetching the exact texture URLs before the WebGL chunk finishes loading.
 preload("/card-front.webp", { as:"image", crossOrigin:"anonymous", fetchPriority:"high" });
 preload("/card-back.png", { as:"image", crossOrigin:"anonymous" });
 useEffect(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => { setMotion(!reduced.matches); setReady(false); };
  sync();
  reduced.addEventListener("change",sync);
  return () => reduced.removeEventListener("change",sync);
 }, []);
 return (
  <div className="relative isolate h-[420px] w-full bg-white sm:h-[500px] lg:h-[600px]" role="img" aria-label="Illustrated Chris Cruz designer badge">
       {(motion === false || failed) && <div className="absolute inset-0 flex items-center justify-center">
        <Image src="/card-front.webp" alt="Illustrated portrait of Chris Cruz — Senior Visual & Product Designer" width={320} height={450} className="h-auto max-h-full max-w-[75%] rounded-2xl object-contain" priority={priority}/>
       </div>}
       {motion && !failed && <div className={`absolute inset-0 ${ready ? "visible" : "invisible"}`}><Lanyard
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
        onError={() => setFailed(true)}
        cornerRadius={0.5}
        size={0.55}
        breeze={0.55}
        strapColor="#111111"
       /></div>}
       <noscript><img src="/card-front.webp" alt="Illustrated Chris Cruz designer badge" width="320" height="450" className="mx-auto h-auto max-h-full max-w-[75%] rounded-2xl object-contain"/></noscript>
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20" style={{ background: "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 12%, rgba(255,255,255,0) 88%, rgba(255,255,255,1) 100%), linear-gradient(to bottom, rgba(255,255,255,.95) 0%, rgba(255,255,255,0) 10%, rgba(255,255,255,0) 90%, rgba(255,255,255,.95) 100%)" }} />
      </div>
 );
}
