import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import CapabilityIcon from "./CapabilityIcon";
import MotionHeadline from "./MotionHeadline";
import styles from "./Capabilities.module.css";

const capabilities = [
  { kind: "product", title: "Product & visual design", description: "User flows, interaction design, prototyping and visual storytelling for intuitive digital experiences." },
  { kind: "systems", title: "Design systems", description: "Reusable components, flexible templates and visual standards that keep experiences consistent at scale." },
  { kind: "development", title: "Creative development", description: "Bringing design into the browser through HTML, CSS, responsive interfaces and interactive prototypes." },
  { kind: "motion", title: "Motion & visual storytelling", description: "Instructional animations, product demos and motion studies that show how an interaction works." },
];

export default function Capabilities() {
  return (
    <section id="capabilities-section" className={styles.section} aria-labelledby="capabilities-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <h2 id="capabilities-heading" className={`portfolio-section-heading ${styles.heading}`}>
              <MotionHeadline text="Where design meets" accent="technology." variant="section" onScroll/>
            </h2>
            <p className={styles.intro}>Combining design thinking, scalable systems and hands-on execution to turn ideas into digital experiences.</p>
          </div>
          <Link href="/about" className={styles.link}>More about me <LuArrowRight aria-hidden="true" size={17}/></Link>
        </header>
        <ul className={styles.grid}>
          {capabilities.map(({kind, title, description}) => (
            <li key={title} className={styles.item}>
              <CapabilityIcon kind={kind} className={styles.icon}/>
              <div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
