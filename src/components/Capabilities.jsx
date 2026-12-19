import Link from "next/link";
import { capabilityIcons } from "./CapabilityIllustrations";
import MotionHeadline from "./MotionHeadline";
import styles from "./Capabilities.module.css";

const capabilities = [
  { Icon: capabilityIcons[0], title: "Product & visual design", description: "User flows, interaction design, prototyping and visual storytelling for intuitive digital experiences." },
  { Icon: capabilityIcons[1], title: "Design systems", description: "Reusable components, flexible templates and visual standards that keep experiences consistent at scale." },
  { Icon: capabilityIcons[2], title: "Creative development", description: "Bringing design into the browser through HTML, CSS, responsive interfaces and interactive prototypes." },
  { Icon: capabilityIcons[3], title: "Motion & creative technology", description: "Motion graphics, cinematic interfaces and exploration of AI-assisted creative workflows." },
];

export default function Capabilities() {
  return (
    <section id="capabilities-section" className={styles.section} aria-labelledby="capabilities-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <h2 id="capabilities-heading" className={styles.heading}>
              <MotionHeadline text="Where design meets" accent="technology." variant="section" onScroll/>
            </h2>
            <p className={styles.intro}>Combining design thinking, scalable systems and hands-on execution to turn ideas into digital experiences.</p>
          </div>
          <Link href="/about" className={styles.link}>More about me <span aria-hidden="true">↗</span></Link>
        </header>
        <ul className={styles.grid}>
          {capabilities.map(({Icon, title, description}) => (
            <li key={title} className={styles.item}>
              <Icon className={styles.icon} aria-hidden="true"/>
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
