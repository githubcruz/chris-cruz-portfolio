import Link from "next/link";
import Image from "next/image";
import MotionHeadline from "./MotionHeadline";
import styles from "./Capabilities.module.css";

const capabilities = [
  { image: "/icons/icon-product-design.svg", title: "Product & visual design", description: "User flows, interaction design, prototyping and visual storytelling for intuitive digital experiences." },
  { image: "/icons/icon-design-systems.svg", title: "Design systems", description: "Reusable components, flexible templates and visual standards that keep experiences consistent at scale." },
  { image: "/icons/icon-creative-development.svg", title: "Creative development", description: "Bringing design into the browser through HTML, CSS, responsive interfaces and interactive prototypes." },
  { image: "/icons/icon-motion-technology.svg", title: "Motion & visual storytelling", description: "Instructional animations, product demos and motion studies that show how an interaction works." },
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
          {capabilities.map(({image, title, description}) => (
            <li key={title} className={styles.item}>
              <Image src={image} className={styles.icon} width={72} height={72} unoptimized alt="" aria-hidden="true"/>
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
