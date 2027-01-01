import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectMotionToggle, ProjectPreviewAction } from "./ProjectMotionControls";
import Link from "next/link";
import { SiMeta, SiInstagram } from "react-icons/si";
import { LuArrowRight } from "react-icons/lu";
import styles from "./FeaturedPortfolio.module.css";
import MotionHeadline from "@/components/MotionHeadline";
import ProjectReveal from "./ProjectReveal";

const projects = [
  {
    name: "Meta Blueprint",
    brand: "meta",
    role: "Creative Designer",
    type: "Product & visual systems design",
    status: "Published work",
    description: "Visual systems and digital experiences that made complex advertising workflows clear, consistent and recognizable.",
    contribution: "Created reusable Figma patterns and instructional assets, then built responsive HTML/CSS and Evolve lessons.",
    outcome: "Contributed to a 16-course team refresh; other team members adopted Figma design resources I introduced.",
    href: "/projects/meta-blueprint",
    // Same still from the card animation for the image fallback and video poster.
    image: "/portfolio-media/meta-blueprint-mobile-poster.webp?v=e231252",
    unoptimizedImage: true,
    video: "/portfolio-media/meta-blueprint-card.mp4",
    videoVersion: "16bfc8f",
    alt: "Meta Blueprint video still showing the Meta logo surrounded by advertising and product learning visuals",
  },
  {
    name: "SafeShare",
    brand: "instagram",
    role: "UI design · Concept video",
    type: "Privacy interaction design",
    status: "Hackathon · Unshipped concept",
    description: "Exploring how parents could have more control over screenshots of family photos.",
    contribution: "Protection settings, screenshot feedback, mobile interaction flows, and an executive demo.",
    outcome: "Concept discussed at executive level.",
    href: "/projects/meta-image-privacy",
    // The same frame from the current animation is the fallback and video poster at every viewport.
    image: "/portfolio-media/safeshare-mobile-poster.webp?v=398b884",
    unoptimizedImage: true,
    video: "/portfolio-media/safeshare-card.mp4",
    videoVersion: "71e1f3a",
    alt: "Mobile screens from the SafeShare screenshot protection concept",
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
  return <LuArrowRight aria-hidden="true" size={16} className={styles.arrow}/>;
}

const bart = {
  name: "BART Fare Gates", brand: "bart", role: "UX research · Concept design", type: "Research · Prototyping", status: "School project for BART",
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

const dibs = {
  name: "Dibs", role: "Independent product designer", type: "Marketplace · Interactive prototype", status: "Independent · Unshipped prototype",
  description: "A guest-first marketplace concept for finding, listing and arranging pickup of local items.",
  contribution: "Designed the original product flows, visual system and interactive prototype.",
  outcome: "Prototype for further usability research; not launched or measured.",
  href: "/lab/dibs-marketplace", image: "/portfolio-media/dibs/high-fidelity/explore_marketplace_desktop.webp",
  alt: "Dibs marketplace desktop browsing interface",
};

export default function FeaturedPortfolio({indexPage=false}) {
  const assetExists = path => Boolean(path && existsSync(join(process.cwd(), "public", path.replace(/^\//, ""))));
  // Home leads with professional work; the Work index includes independent concepts.
  const entries = (indexPage ? [...projects,bart,dibs] : [projects[0]]).map(project => {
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
  const CardHeading="h3";
  return (
    <ProjectMotionProvider initialPaused={!indexPage}>
    <section id="work-section" tabIndex={indexPage ? -1 : undefined} className={`${styles.section}${indexPage ? "" : " "+styles.homeSection}`} aria-labelledby="selected-work-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <Heading id="selected-work-heading" className={indexPage ? "portfolio-page-title" : "portfolio-section-heading"}>{indexPage ? <MotionHeadline text="Selected" accent="work."/> : <MotionHeadline text="Featured" accent="case study." variant="section" onScroll/>}</Heading>
          </div>
          <div className={styles.headerActions}>
            {indexPage && entries.some(project => project.hasVideo) && <ProjectMotionToggle className={styles.motionToggle}/>}
            {!indexPage && <Link className={styles.textLink} href="/projects">Explore all work <Arrow/></Link>}
          </div>
        </header>
        {indexPage && <>
          <p className="mb-5 max-w-[65ch] text-base leading-relaxed text-[#465568]">Published learning experiences, product concepts, research and original brand work.</p>
          <nav aria-label="Work categories" className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a className={styles.textLink} href="#product-work">Product design &amp; systems <LuArrowRight aria-hidden="true" size={16}/></a>
            <a className={styles.textLink} href="#creative-highlights-section">Visual &amp; brand design <LuArrowRight aria-hidden="true" size={16}/></a>
          </nav>
          <h2 id="product-work" className="portfolio-section-heading mb-6 scroll-mt-12">Product design &amp; systems<span className="text-[#0072FF]">.</span></h2>
        </>}
        <div className={styles.grid}>
          {entries.map((project, index) => (
            <ProjectReveal key={project.href} className={styles.card} delay={index === 2 ? 90 : 0} animate={!project.hasVideo}>
              <div className={styles.mediaColumn}>
                <div data-project-preview="" className={styles.media}>
                  <picture>
                  {project.mobilePoster && <source media="(max-width: 1023px)" srcSet={project.mobilePoster}/>}
                  <Image fill src={project.image} alt={project.alt} unoptimized={project.unoptimizedImage}
                    sizes="(min-width: 1600px) 600px, (min-width: 1280px) 42vw, (min-width: 1024px) 70vw, 90vw" />
                  </picture>
                  {project.hasVideo && <ProjectCardVideo src={videoSrc(project)} poster={project.image} mobilePoster={project.mobilePoster} className={styles.cardVideo}/> }
                </div>
                {project.hasVideo && <div className={styles.mediaControls}><ProjectPreviewAction src={videoSrc(project)} name={project.name} className={styles.previewAction}/></div>}
              </div>
              <div className={styles.copy}>
                  <div className={styles.titleRow}>
                    <CardHeading className={styles.title}><Link className={styles.projectLink} href={project.href} aria-label={`View ${project.name} case study`}><ProjectBrand brand={project.brand}/><span>{project.name}</span></Link></CardHeading>
                    {project.status && <span className={styles.status}>{project.status}</span>}
                  </div>
                  <p className={styles.description}>{project.description}</p>
                  <div className={styles.summary}>
                    <dl className={styles.meta} aria-label="Project details">
                      <div><dt>Role</dt><dd>{project.role}</dd></div>
                      <div><dt>Scope</dt><dd>{project.type}</dd></div>
                    </dl>
                    <dl className={styles.proof} aria-label="Contribution and outcome">
                      <div><dt>My contribution</dt><dd>{project.contribution}</dd></div>
                      <div><dt>Project result</dt><dd>{project.outcome}</dd></div>
                    </dl>
                  </div>
                  <div className={styles.action} aria-hidden="true"><span className={styles.actionLabel}>View case study <Arrow/></span></div>
              </div>
            </ProjectReveal>
          ))}
        </div>
        {!indexPage && <Link className={`${styles.textLink} mt-4`} href="/product-design">Explore product design portfolio <Arrow/></Link>}
      </div>
    </section>
    </ProjectMotionProvider>
  );
}
