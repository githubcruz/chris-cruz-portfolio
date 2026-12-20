import Link from "next/link";
import Image from "next/image";
import {LuArrowRight,LuArrowLeft} from "react-icons/lu";
import {FALLBACK_PROJECTS} from "@/app/work/content";
import styles from "./PortfolioNavigation.module.css";

const covers = {
 "meta-blueprint": "/portfolio-media/meta-blueprint-featured.webp",
 "meta-image-privacy": "/portfolio-media/safeshare-hero-final.webp",
 "bart-fare-gates": "/portfolio-media/bart-final-recreated.webp",
};
export default function NextCaseStudy({current}) {
 const index = FALLBACK_PROJECTS.findIndex(p=>p.id===current);
 if(index<0) return null;
 const next = FALLBACK_PROJECTS[(index+1)%FALLBACK_PROJECTS.length];
 return <nav className={styles.nextSection} aria-label="Continue exploring projects">
  <Link href="/projects" className={styles.allProjects}><LuArrowLeft aria-hidden="true" size={16}/>All case studies</Link>
  <Link href={"/projects/"+next.id} className={styles.nextCard}>
   <div className={styles.nextImage}><Image src={covers[next.id]} alt="" fill sizes="(max-width: 767px) 92vw, 560px"/></div>
   <div className={styles.nextText}>
    <span className={styles.nextLabel}>Next case study</span>
    <strong>{next.title}</strong>
    <span className={styles.nextDescription}>{next.description}</span>
    <span className={styles.nextArrow} aria-hidden="true"><LuArrowRight size={22}/></span>
   </div>
  </Link>
 </nav>;
}
