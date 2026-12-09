"use client";

import Image from "next/image";
import dynamic from "next/dynamic";

const Lanyard = dynamic(() => import("./Lanyard"), { ssr: false });

export default function AboutPortrait({priority=false}) {
 return (
  <div className="group relative h-[420px] w-full bg-white sm:h-[500px] lg:h-[600px]" aria-label="Interactive Chris Cruz designer badge">
       <div className="absolute inset-0 flex items-center justify-center group-has-[canvas]:hidden">
        <Image src="/card-front.webp" alt="Illustrated portrait of Chris Cruz — Senior Visual & Product Designer" width={320} height={450} className="h-auto max-h-full max-w-[75%] rounded-2xl object-contain" priority={priority}/>
       </div>
       <Lanyard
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
        intro={true}
        cornerRadius={0.5}
        size={0.55}
        breeze={0.55}
        strapColor="#111111"
       />
      </div>
 );
}
