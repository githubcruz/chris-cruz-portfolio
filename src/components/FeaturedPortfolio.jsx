import Image from "next/image";
import Link from "next/link";
import styles from "./FeaturedPortfolio.module.css";

const projects = [
  {
    name: "Meta Blueprint",
    type: "Visual design · Design systems",
    status: "Published work",
    description: "I designed reusable Figma components and carried them into published web lessons, contributing to a 16-course redesign for Meta’s global advertiser education program.",
    href: "/projects/meta-blueprint",
    image: "/portfolio-media/meta-blueprint-featured.webp",
    alt: "Desktop and mobile layouts from published Meta Blueprint courses",
  },
  {
    name: "Raíces Real Estate",
    type: "Brand identity · Web",
    description: "I built an identity around homeownership and generational wealth, then carried it into a website, brand guidelines, and print.",
    href: "/creative/raices-real-estate",
    image: "/creative-media/portfolio/raices-website-homepage-preview.jpg",
    alt: "Raíces Real Estate website with its navy and gold brand identity",
  },
  {
    name: "Safeshare",
    type: "Interaction design · Product concept",
    status: "Not shipped",
    description: "I designed mobile flows and made a video to help leadership evaluate a proposed screenshot protection feature.",
    href: "/projects/meta-image-privacy",
    image: "/portfolio-media/safeshare-hero-final.webp",
    alt: "Mobile screens from the Safeshare screenshot protection concept",
  },
];

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" className={styles.arrow}><path d="M3.5 12.5 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const bart = {
  name: "BART Fare Gates", type: "Research · Prototyping", status: "Academic concept",
  description: "Our three-person team researched rider needs, built physical mockups, and tested different fare-gate configurations.",
  href: "/projects/bart-fare-gates", image: "/portfolio-media/bart-final-recreated.webp",
  alt: "A rendering of the team's 2019 academic fare-gate concept",
};

export default function FeaturedPortfolio({indexPage=false}) {
  const entries=indexPage ? [...projects,bart] : projects;
  const Heading=indexPage ? "h1" : "h2";
  return (
    <section id="work-section" className={styles.section} aria-labelledby="selected-work-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.label}>Portfolio / {indexPage ? "01–04" : "01–03"}</p>
            <Heading id="selected-work-heading" className={styles.heading}>Selected work.</Heading>
          </div>
          {!indexPage && <Link className={styles.textLink} href="/projects">All case studies <Arrow/></Link>}
        </header>
        <div className={styles.grid}>
          {entries.map((project, index) => (
            <article key={project.href} className={index === 0 ? styles.featured : styles.card}>
              <Link className={styles.projectLink} href={project.href} aria-label={`View ${project.name} case study`}>
                <div className={styles.media}>
                  <Image fill src={project.image} alt={project.alt}
                    sizes={index === 0 ? "(min-width: 1280px) 760px, (min-width: 960px) 60vw, 92vw" : "(min-width: 768px) 46vw, 92vw"} />
                </div>
                <div className={styles.copy}>
                  <div className={styles.meta}><span>0{index + 1} / {project.type}</span>{project.status && <span className={styles.status}>{project.status}</span>}</div>
                  <h3 className={styles.title}>{project.name}</h3>
                  <p className={styles.description}>{project.description}</p>
                  <span className={styles.action} aria-hidden="true">View case study <Arrow/></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className={styles.more}>
          {!indexPage && <Link className={styles.textLink} href="/projects/bart-fare-gates">BART rider research & prototyping <Arrow/></Link>}
          <Link className={styles.textLink} href="/creative">Explore more brand work <Arrow/></Link>
        </div>
      </div>
    </section>
  );
}
