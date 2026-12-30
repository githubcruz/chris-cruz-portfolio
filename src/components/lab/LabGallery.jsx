"use client";

import { useState } from "react";
import LabExperimentCard from "./LabExperimentCard";
import styles from "./Lab.module.css";

export default function LabGallery({ experiments, categories }) {
  const [category, setCategory] = useState("All");
  const choices = ["All", ...categories.filter(item => experiments.some(experiment => experiment.category === item))];
  const visible = category === "All" ? experiments : experiments.filter(experiment => experiment.category === category);
  return (
    <section className={styles.gallery} aria-labelledby="lab-experiments">
      <div className={styles.galleryHeader}>
        <h2 className="portfolio-section-heading" id="lab-experiments">Experiments</h2>
        <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">{visible.length} {visible.length === 1 ? "experiment" : "experiments"}</p>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter experiments">
        {choices.map(item => <button type="button" key={item} aria-pressed={category === item} aria-controls="lab-experiment-results" onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div id="lab-experiment-results" className={styles.galleryGrid}>
        {visible.length ? visible.map(experiment => <LabExperimentCard key={experiment.slug} experiment={experiment} showTools/>) : <p className={styles.empty}>No experiments have been published in this category yet.</p>}
      </div>
    </section>
  );
}
