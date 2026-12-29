import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { LuArrowDown, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import HeroMotionHeadline from "./HeroMotionHeadline";
import motionStyles from "./HeroMotionHeadline.module.css";
import HeroCircularGallery from "./HeroCircularGallery";
import styles from "./HeroActions.module.css";

const galleryLabels = [
  "Markt — advertising creative",
  "Lucky Shrub — Instagram shopping",
  "Lucky Shrub — campaign optimization",
  "Advantage+ shopping campaigns",
  "Little Lemon — WhatsApp Business",
  "Instagram — creator insights",
  "Portfolio artwork 7",
  "Portfolio artwork 8"
];

export default function Hero() {
  const uploadedItems = galleryLabels.flatMap((text, index) => {
    const name = `carousel${index + 1}.webp`;
    return existsSync(join(process.cwd(), "public", "portfolio-media", name))
      ? [{ image: `/portfolio-media/${name}`, text }]
      : [];
  });
  return (
    <section id="home-intro" tabIndex={-1} aria-labelledby="home-heading" className="portfolio-home-hero relative min-h-[63svh] px-6 sm:px-7 md:px-20 pt-32 sm:pt-36 md:pt-40 pb-14 sm:pb-20 md:pb-20 flex flex-col justify-center">
      <div className="portfolio-home-hero-grid relative z-10 mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)] gap-10 lg:gap-12 xl:gap-16 items-center">
        <div className="min-w-0">
          <p className="mb-4 text-sm font-semibold leading-relaxed text-[#475569] sm:mb-6 md:text-base hero-entrance-label">
            Chris Cruz <span aria-hidden="true">·</span> <span className="text-[#17212B]">Senior Product &amp; Visual Designer</span>
          </p>
          <h1 id="home-heading" className={`portfolio-page-title text-[#111827] mb-4 sm:mb-6 hero-entrance-title hero-geist-title ${motionStyles.heading}`} style={{ textAlign: "left", textWrap: "pretty" }}>
            <HeroMotionHeadline text="I design how technology" accent="explains itself."/>
          </h1>
          <p className="portfolio-home-intro text-[#465568] text-base md:text-lg max-w-[650px] leading-[1.6] hero-entrance-desc">
            I combine visual design, scalable systems, motion and development to make complex technology easier to understand. At Meta Blueprint, I create learning experiences for global audiences.
          </p>
          <div className="portfolio-hero-actions mt-6 sm:mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#work-section" className={`portfolio-hero-primary hero-entrance-cta portfolio-action portfolio-action--primary ${styles.primary}`}>
              View featured work <LuArrowDown aria-hidden="true" size={16} strokeWidth={1.5} className={styles.downArrow}/>
            </a>
            <a href="/resume" className={`portfolio-action portfolio-action--secondary ${styles.secondary}`}>View résumé <LuArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} className={styles.outArrow}/></a>
          </div>
          <nav aria-label="Explore by design discipline" className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/visual-design" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-text-secondary)] hover:text-[var(--portfolio-action-blue)] hover:underline">Visual design portfolio <LuArrowRight aria-hidden="true" size={16} strokeWidth={1.5}/></Link>
            <Link href="/product-design" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-text-secondary)] hover:text-[var(--portfolio-action-blue)] hover:underline">Product design portfolio <LuArrowRight aria-hidden="true" size={16} strokeWidth={1.5}/></Link>
          </nav>
        </div>
        <figure className="portfolio-hero-showcase min-w-0">
          <HeroCircularGallery uploadedItems={uploadedItems} caption={uploadedItems.length ? "Selected Meta Blueprint course visuals, including fictional businesses used in lessons." : "Selected portfolio artwork."}/>
        </figure>
      </div>
    </section>
  );
}
