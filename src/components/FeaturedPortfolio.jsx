import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectMotionToggle, ProjectPreviewAction } from "./ProjectMotionControls";
import Link from "next/link";
import { SiMeta, SiInstagram } from "react-icons/si";
import styles from "./FeaturedPortfolio.module.css";
import MotionHeadline from "@/components/MotionHeadline";
import ProjectReveal from "./ProjectReveal";
import ProjectParallax from "./ProjectParallax";

const projects = [
  {
    name: "Meta Blueprint",
    brand: "meta",
    type: "Visual design · Design systems",
    status: "Published work",
    description: "Turning complex advertising workflows into clear, scalable learning experiences.",
    contribution: "Reusable Figma components, responsive HTML/CSS and Evolve lessons, and localized visuals.",
    outcome: "60+ courses created across my Meta Blueprint work; reusable patterns supported production at scale.",
    href: "/projects/meta-blueprint",
    image: "/portfolio-media/meta-blueprint-gallery.webp?v=5cee8c7",
    unoptimizedImage: true,
    galleryCover: true,
    video: "/portfolio-media/meta-blueprint-card.mp4",
    videoVersion: "16bfc8f",
    alt: "Collection of Meta Blueprint instructional graphics and product visuals",
  },
  {
    name: "Safeshare",
    brand: "instagram",
    type: "Interaction design · Product concept",
    status: "Hackathon project",
    description: "Exploring how parents could have more control over screenshots of family photos.",
    contribution: "Protection settings, screenshot feedback, mobile interaction flows, and an executive demo.",
    outcome: "Discussed at executive level. Exploratory concept, not a launched product.",
    href: "/projects/meta-image-privacy",
    // The same frame from the current animation is the fallback and video poster at every viewport.
    image: "/portfolio-media/safeshare-mobile-poster.webp?v=398b884",
    unoptimizedImage: true,
    video: "/portfolio-media/safeshare-card.mp4",
    videoVersion: "71e1f3a",
    alt: "Mobile screens from the Safeshare screenshot protection concept",
  },
];

function ProjectBrand({ brand }) {
  if (brand === "meta") {
    return existsSync(join(process.cwd(), "public", "portfolio-media", "meta.svg"))
      ? <Image src="/portfolio-media/meta.svg" alt="" width={1505} height={1000} unoptimized className={`${styles.brandIcon} ${styles.metaLogo}`}/>
      : <SiMeta aria-hidden="true" className={`${styles.brandIcon} ${styles.metaBrand}`}/>;
  }
  if (brand === "instagram") {
    return existsSync(join(process.cwd(), "public", "portfolio-media", "instagram.svg"))
      ? <Image src="/portfolio-media/instagram.svg" alt="Instagram visual reference" width={319} height={319} unoptimized className={`${styles.brandIcon} ${styles.instagramLogo}`}/>
      : <SiInstagram role="img" aria-label="Instagram visual reference" className={`${styles.brandIcon} ${styles.instagramBrand}`}/>;
  }
  if (brand === "bart") return <Image src="https://upload.wikimedia.org/wikipedia/commons/2/26/Bart-logo.svg" alt="" width={38} height={23} unoptimized className={styles.bartBrand}/>;
  return null;
}

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" className={styles.arrow}><path d="M3.5 12.5 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const bart = {
  name: "BART Fare Gates", brand: "bart", type: "Research · Prototyping", status: "School project for BART",
  description: "Exploring fare-gate security without compromising the rider experience.",
  contribution: "Collaborated in a three-person team on interviews, research synthesis, concepts and prototype testing.",
  outcome: "BART used our research data to inform fare-gate decisions; our team’s design was a school prototype.",
  href: "/projects/bart-fare-gates", image: "/portfolio-media/bart-final-recreated.webp",
  video: "/portfolio-media/bart-card.mp4",
  videoVersion: "5be9e65",
  coverPoster: "/portfolio-media/bart-mobile-poster.webp",
  posterVersion: "af1a758",
  alt: "Visual reconstruction of the team’s 2019 fare-gate proposal submitted to BART",
};

export default function FeaturedPortfolio({indexPage=false}) {
  const assetExists = path => Boolean(path && existsSync(join(process.cwd(), "public", path.replace(/^\//, ""))));
  const entries = [...projects,bart].map(project => {
    const hasCover = assetExists(project.coverPoster);
    return {...project,
      image: hasCover ? project.coverPoster + "?v=" + project.posterVersion : project.image,
      unoptimizedImage: hasCover || project.unoptimizedImage,
      hasVideo: assetExists(project.video) && (!project.coverPoster || hasCover),
      mobilePoster: assetExists(project.mobilePoster) ? project.mobilePoster : undefined
    };
  });
  const videoSrc = project => project.videoVersion ? project.video + "?v=" + project.videoVersion : project.video;
  const Heading=indexPage ? "h1" : "h2";
  return (
    <ProjectMotionProvider>
    <section id="work-section" tabIndex={indexPage ? -1 : undefined} className={`${styles.section}${indexPage ? "" : " "+styles.homeSection}`} aria-labelledby="selected-work-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            {indexPage && <p className={styles.label}>Portfolio / 01–03</p>}
            <Heading id="selected-work-heading" className={indexPage ? `${styles.heading} portfolio-page-title` : styles.heading}>{indexPage ? <MotionHeadline text="Turning complex problems into" accent="meaningful experiences."/> : <MotionHeadline text="Selected" accent="case studies." variant="section" onScroll/>}</Heading>
          </div>
          <div className={styles.headerActions}>
            {entries.some(project => project.hasVideo) && <ProjectMotionToggle className={styles.motionToggle}/>}
            {!indexPage && <Link className={styles.textLink} href="/projects">All case studies <Arrow/></Link>}
          </div>
        </header>
        <div className={`${styles.grid}${indexPage ? "" : " "+styles.editorial}`}>
          {entries.map((project, index) => (
            <ProjectReveal key={project.href} className={index === 0 ? styles.featured : styles.card} delay={index === 2 ? 90 : 0} animate={!project.hasVideo}>
              <Link className={styles.projectLink} href={project.href} aria-label={`View ${project.name} case study`}>
                <ProjectParallax className={`${styles.media}${project.hasVideo ? ` ${styles.videoMedia}` : ""}${project.galleryCover ? ` ${styles.galleryMedia}` : ""}`} enabled={!indexPage && !project.hasVideo} interactive contain={index === 0 || project.hasVideo}>
                  <picture>
                  {project.mobilePoster && <source media="(max-width: 1023px)" srcSet={project.mobilePoster}/>}
                  <Image fill src={project.image} alt={project.alt} unoptimized={project.unoptimizedImage}
                    sizes={!indexPage ? "(min-width: 1560px) 708px, (min-width: 1280px) 46vw, (min-width: 1024px) 75vw, 88vw" : index === 0 ? "(min-width: 1340px) 730px, (min-width: 960px) 58vw, 92vw" : "(min-width: 768px) 46vw, 92vw"} />
                  </picture>
                  {project.hasVideo && <ProjectCardVideo src={videoSrc(project)} poster={project.image} mobilePoster={project.mobilePoster} className={styles.cardVideo}/> }
                </ProjectParallax>
                <div className={styles.copy}>
                  {!indexPage && <h3 className={styles.title}><ProjectBrand brand={project.brand}/><span>{project.name}</span></h3>}
                  <div className={styles.meta}><span>{indexPage ? `0${index + 1} / ` : ""}{project.type}</span>{project.status && <span className={styles.status}>{project.status}</span>}</div>
                  {indexPage && <h3 className={styles.title}><ProjectBrand brand={project.brand}/><span>{project.name}</span></h3>}
                  <p className={styles.description}>{project.description}</p>
                  <div className={styles.proof}>
                    <p><span>My contribution</span>{project.contribution}</p>
                    <p><span>Project result</span>{project.outcome}</p>
                  </div>
                  <div className={styles.action} aria-hidden="true"><span className={styles.actionLabel}>View case study <Arrow/></span></div>
                </div>
              </Link>
              {project.hasVideo && <ProjectPreviewAction src={videoSrc(project)} name={project.name} className={styles.previewAction}/>}
            </ProjectReveal>
          ))}
        </div>
        {indexPage && <div className={styles.more}>
          <Link className={styles.textLink} href="/creative">Explore more brand work <Arrow/></Link>
        </div>}
      </div>
    </section>
    </ProjectMotionProvider>
  );
}
