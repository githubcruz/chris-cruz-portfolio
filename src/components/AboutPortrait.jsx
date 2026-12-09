"use client";

import Image from "next/image";
import styles from "./AboutPortrait.module.css";

const portrait = "/card-front.webp";
const maxTilt = 8;
const clamp = (n) => Math.max(-1, Math.min(1, n));

// Image-only JSX adaptation of Aceternity UI's public 3D Card demo:
// a perspective container, pointer-driven X/Y rotation, and a Z lift.
function tilt(event) {
 if(event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const stage = event.currentTarget;
 const {left, top, width, height} = stage.getBoundingClientRect();
 if(!width || !height) return;
 const x = clamp((event.clientX-left-width/2)/(width/2));
 const y = clamp((event.clientY-top-height/2)/(height/2));
 stage.style.setProperty("--tilt-x", `${y * maxTilt}deg`);
 stage.style.setProperty("--tilt-y", `${x * maxTilt}deg`);
 stage.dataset.tilt = "active";
}

function reset(event) {
 const stage = event.currentTarget;
 stage.style.removeProperty("--tilt-x");
 stage.style.removeProperty("--tilt-y");
 stage.dataset.tilt = "still";
}

export default function AboutPortrait({priority=false}) {
 return (
  <div className={styles.stage} data-tilt="still" onPointerEnter={tilt} onPointerMove={tilt}
   onPointerLeave={reset} onPointerCancel={reset}>
   <div className={styles.tilt}>
    <div className={styles.artwork}>
     <Image src={portrait} alt="Illustrated portrait of Chris Cruz — Senior Visual & Product Designer" fill
      sizes="(max-width:767px) 320px, 370px" className={styles.image}
      priority={priority} draggable={false}/>
    </div>
   </div>
  </div>
 );
}
