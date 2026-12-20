"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import LabPreview from "./LabPreview";
import styles from "./Lab.module.css";

export default function LabGallery({ experiments, categories }) {
  const [category, setCategory] = useState("All");
  const choices = ["All", ...categories.filter(item => experiments.some(experiment => experiment.category === item))];
  const visible = category === "All" ? experiments : experiments.filter(experiment => experiment.category === category);
  return (
    <section className={styles.gallery} aria-labelledby="lab-experiments">
      <div className={styles.galleryHeader}>
        <h2 id="lab-experiments">Experiments</h2>
        <p className={styles.count} role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "experiment" : "experiments"}</p>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter experiments">
        {choices.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      {visible.length ? <div className={styles.galleryGrid}>
        {visible.map(experiment => (
          <article key={experiment.slug} className={styles.experimentCard}>
            <Link className={styles.cardLink} href={"/lab/" + experiment.slug}>
              <div className={styles.cardMedia} aria-hidden="true"><LabPreview experiment={experiment}/></div>
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>{experiment.category} <span aria-hidden="true">·</span> {experiment.media.type === "demo" ? "Interactive" : experiment.media.type === "video" ? "Video" : "Visual study"}</div>
                <div className={styles.cardTitle}><h3>{experiment.title}</h3><LuArrowUpRight aria-hidden="true" size={22}/></div>
                <p>{experiment.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </div> : <p className={styles.empty}>No experiments have been published in this category yet.</p>}
    </section>
  );
}
