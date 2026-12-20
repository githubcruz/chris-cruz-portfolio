import styles from "./CaseStudyFacts.module.css";

// The same semantic summary on each case study, without changing its claims.
export default function CaseStudyFacts({facts}) {
  return <dl className={styles.facts} data-case-study-facts aria-label="Project at a glance" data-count={facts.length}>
    {facts.map(([label, value]) => <div key={label} className={styles.fact}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>)}
  </dl>;
}
