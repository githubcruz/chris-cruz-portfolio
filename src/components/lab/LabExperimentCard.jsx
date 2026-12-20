import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import LabPreview from "./LabPreview";
import styles from "./Lab.module.css";

// Shared by the full gallery and the compact homepage selection.
export default function LabExperimentCard({ experiment }) {
  const format = experiment.media.type === "demo" ? "Interactive" : experiment.media.type === "video" ? "Video" : "Visual study";
  return (
    <article className={styles.experimentCard}>
      <Link className={styles.cardLink} href={"/lab/" + experiment.slug}>
        <div className={styles.cardMedia} aria-hidden="true"><LabPreview experiment={experiment}/></div>
        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>{experiment.category} <span aria-hidden="true">·</span> {format}</div>
          <div className={styles.cardTitle}><h3>{experiment.title}</h3><LuArrowUpRight aria-hidden="true" size={22}/></div>
          <p>{experiment.description}</p>
        </div>
      </Link>
    </article>
  );
}
