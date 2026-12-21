"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuCode, LuPause, LuPlay } from "react-icons/lu";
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
const coreNames = ["Figma", "HTML5", "CSS", "GitHub", "Framer", "After Effects"];
const coreTools = coreNames.map(name => tools.find(tool => tool.name === name));
const additionalTools = tools.filter(tool => !coreNames.includes(tool.name));

function Tool({tool}) {
 return <li className={styles.tool}>
  {brandLogos[tool.name] ? (
    <Image src={`/icons/toolkit/${brandLogos[tool.name]}`} alt="" aria-hidden="true" width={40} height={40} unoptimized className={styles.logo}/>
  ) : <tool.icon className={styles.logo} aria-hidden="true"/>}
  <span>{tool.name}</span>
 </li>;
}

export default function AboutLogoLoop() {
 const [paused,setPaused] = useState(false);
 return <section aria-labelledby="about-toolkit" className={styles.section}>
  <div className="flex items-center gap-3">
   <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-[#DCE7F3] bg-[#F2F7FF] text-[var(--portfolio-action-blue)]"><LuCode size={20} aria-hidden="true"/></span>
   <h2 id="about-toolkit" className="text-[var(--portfolio-action-blue)] uppercase tracking-[.22em] text-xs font-bold">Design &amp; development toolkit</h2>
  </div>
  <ul aria-label="Core tools" className={styles.core}>
   {coreTools.map(tool=><Tool key={tool.name} tool={tool}/>)}
  </ul>
  <div className={styles.header}>
   <p className="text-sm font-semibold text-[#536273]">More design &amp; motion tools</p>
   <button type="button" className={styles.toggle} onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume scrolling tools":"Pause scrolling and show all tools"}>
    {paused ? <LuPlay size={14} aria-hidden="true"/> : <LuPause size={14} aria-hidden="true"/>}
    {paused?"Resume":"Pause"}
   </button>
  </div>
  <div className={styles.viewport} data-paused={paused}>
   <div className={styles.track}>
    {[0,1].map(copy=><ul key={copy} aria-label="Additional tools" className={styles.list} aria-hidden={copy===1?true:undefined}>
     {additionalTools.map(tool=><Tool key={tool.name} tool={tool}/>)}
    </ul>)}
   </div>
  </div>
  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E4E4E4] pt-4">
   <p className="text-sm leading-relaxed text-[#536273]">I’m also exploring AI-assisted design with Figma AI and Google Stitch.</p>
   <Link href="/lab" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">Explore the Lab <span aria-hidden="true">→</span></Link>
  </div>
 </section>;
}
