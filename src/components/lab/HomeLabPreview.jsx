import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import MotionHeadline from "../MotionHeadline";
import LabExperimentCard from "./LabExperimentCard";
import { labExperiments } from "@/data/labExperiments";
import styles from "./Lab.module.css";

// Curate a short selection from the experiments already published in the Lab.
const featuredSlugs = ["type-in-motion", "dot-field"];

export default function HomeLabPreview() {
  const featured = featuredSlugs.flatMap(slug => {
    const experiment = labExperiments.find(item => item.slug === slug);
    return experiment ? [experiment] : [];
  });
  if (!featured.length) return null;
  return (
    <section id="lab-preview-section" aria-labelledby="lab-preview-heading" className={styles.homePreview}>
      <div className={styles.homePreviewInner}>
        <header className={styles.homePreviewHeader}>
          <div>
            <h2 id="lab-preview-heading" className="portfolio-section-heading"><MotionHeadline text="Design beyond the" accent="expected." variant="section" onScroll/></h2>
            <p>Exploring motion, creative coding and new ways to interact with digital experiences.</p>
          </div>
          <Link href="/lab" className={styles.homePreviewLink}>Explore the Lab <LuArrowRight aria-hidden="true" size={17}/></Link>
        </header>
        <div className={styles.homePreviewGrid}>
          {featured.map(experiment => <LabExperimentCard key={experiment.slug} experiment={experiment} interactive/>)}
        </div>
      </div>
    </section>
  );
}
