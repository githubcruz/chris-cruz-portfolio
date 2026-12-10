"use client";

import { useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { TECH, CREATIVE } from "@/app/about/content";
import styles from "./AboutLogoLoop.module.css";

const tools = [...CREATIVE, ...TECH];

export default function AboutLogoLoop() {
 const [paused,setPaused] = useState(false);
 return <section aria-label="Design and development toolkit" className={styles.section}>
  <div className={styles.header}>
   <h2 className="text-[#0072FF] uppercase tracking-[.22em] text-xs font-bold">Design &amp; development toolkit</h2>
   <button type="button" className={styles.toggle} onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume scrolling tools":"Pause scrolling and show all tools"}>
    {paused ? <LuPlay size={14} aria-hidden="true"/> : <LuPause size={14} aria-hidden="true"/>}
    {paused?"Resume":"Pause"}
   </button>
  </div>
  <div className={styles.viewport} data-paused={paused}>
   <div className={styles.track}>
    {[0,1].map(copy=><ul key={copy} className={styles.list} aria-hidden={copy===1?true:undefined}>
     {tools.map(tool=><li key={tool.name} className={styles.tool}>
      <tool.icon className={styles.logo} aria-hidden="true"/>
      <span>{tool.name}</span>
     </li>)}
    </ul>)}
   </div>
  </div>
 </section>;
}
