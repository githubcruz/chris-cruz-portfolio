"use client";

import { useState } from "react";
import Image from "next/image";
import { LuPause, LuPlay } from "react-icons/lu";
import { TECH, CREATIVE } from "@/app/about/content";
import styles from "./AboutLogoLoop.module.css";

// Native brand artwork, served locally. See docs/toolkit-brand-assets.md for sources.
const brandLogos = {
  "Figma": "figma.svg",
  "Framer": "framer.svg",
  "Sketch": "sketch.svg",
  "After Effects": "adobe-after-effects.svg",
  "Premiere Pro": "adobe-premiere.svg",
  "Photoshop": "adobe-photoshop.svg",
  "Illustrator": "adobe-illustrator.svg",
  "Procreate": "procreate.svg",
  "HTML5": "html-5.svg",
  "CSS": "css3-original.svg",
  "GitHub": "github-icon.svg"
};
const tools = [...CREATIVE, ...TECH];

export default function AboutLogoLoop() {
 const [paused,setPaused] = useState(false);
 return <section aria-label="Design and development toolkit" className={styles.section}>
  <div className={styles.header}>
   <h2 className="text-[var(--portfolio-action-blue)] uppercase tracking-[.22em] text-xs font-bold">Design &amp; development toolkit</h2>
   <button type="button" className={styles.toggle} onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume scrolling tools":"Pause scrolling and show all tools"}>
    {paused ? <LuPlay size={14} aria-hidden="true"/> : <LuPause size={14} aria-hidden="true"/>}
    {paused?"Resume":"Pause"}
   </button>
  </div>
  <div className={styles.viewport} data-paused={paused}>
   <div className={styles.track}>
    {[0,1].map(copy=><ul key={copy} className={styles.list} aria-hidden={copy===1?true:undefined}>
     {tools.map(tool=><li key={tool.name} className={styles.tool}>
      {brandLogos[tool.name] ? (
        <Image src={`/icons/toolkit/${brandLogos[tool.name]}`} alt="" aria-hidden="true" width={40} height={40} unoptimized className={styles.logo}/>
      ) : <tool.icon className={styles.logo} aria-hidden="true"/>}
      <span>{tool.name}</span>
     </li>)}
    </ul>)}
   </div>
  </div>
 </section>;
}
