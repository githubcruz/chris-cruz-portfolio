import MetricCountUp from "./MetricCountUp";
import styles from "./ExperienceMetrics.module.css";

const metrics = [
  { value: "2022", label: "Started working with Meta Blueprint" },
  { value: "60+", label: "Meta Blueprint courses created" },
  { value: "20+", label: "Languages supported through localization" },
];

export default function ExperienceMetrics() {
  return (
    <section id="experience-section" className={styles.section} aria-labelledby="experience-heading">
      <div className={styles.inner}>
        <h2 id="experience-heading" className="sr-only">Experience at a glance</h2>
        <dl className={styles.metrics}>
          {metrics.map(({ value, label }) => (
            <div className={styles.metric} key={label}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}><MetricCountUp value={value}/></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
