import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import LabPreview from "./LabPreview";
import HomeLabMedia from "./HomeLabMedia";
import styles from "./Lab.module.css";

// Shared by the full gallery and the compact homepage selection.
export default function LabExperimentCard({ experiment, interactive = false, showTools = false }) {
  const format = experiment.formatLabel || (experiment.media.type === "demo" ? "Interactive demo" : experiment.media.type === "video" ? "Video" : "Visual study");
  const interactiveMedia = interactive && !experiment.media.cover && ["motion","dots"].includes(experiment.media.key);
  const body = <div className={styles.cardBody}>
    <div className={styles.cardMeta}>{experiment.category} <span aria-hidden="true">·</span> {format}</div>
    <div className={styles.cardTitle}><h3>{experiment.title}</h3><LuArrowRight aria-hidden="true" size={22}/></div>
    <p>{experiment.description}</p>
    {showTools && experiment.tools?.length > 0 && <ul aria-label="Key technologies" className={styles.cardTools}>{experiment.tools.slice(0,2).map(tool=><li key={tool}>{tool}</li>)}</ul>}
  </div>;
  if (interactiveMedia) return (
    <article className={styles.experimentCard + " " + styles.interactiveCard}>
      <HomeLabMedia kind={experiment.media.key}/>
      <Link className={styles.interactiveCardLink} href={"/lab/" + experiment.slug}>{body}</Link>
    </article>
  );
  return (
    <article className={styles.experimentCard}>
      <Link className={styles.cardLink} href={"/lab/" + experiment.slug}>
        <div className={styles.cardMedia} aria-hidden="true"><LabPreview experiment={experiment}/></div>
        {body}
      </Link>
    </article>
  );
}
