import { existsSync } from "node:fs";
import { join } from "node:path";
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
          <p className="mb-5 text-sm font-semibold leading-relaxed text-[#475569] sm:mb-6 md:text-base hero-entrance-label">
            Chris Cruz <span aria-hidden="true">·</span> <span className="text-[#17212B]">Senior Product &amp; Visual Designer</span>
          </p>
          <h1 id="home-heading" className={`portfolio-page-title text-[#111827] mb-5 sm:mb-7 hero-entrance-title hero-geist-title ${motionStyles.heading}`} style={{ textAlign: "left", textWrap: "pretty" }}>
            <HeroMotionHeadline text="I make complex products" accent="easier to understand."/>
          </h1>
          <p className="portfolio-home-intro text-[#465568] text-base md:text-lg max-w-[650px] leading-[1.6] hero-entrance-desc">
            With 6+ years of experience at Meta, I’ve designed scalable Figma systems, responsive web experiences and instructional visuals that help businesses navigate complex advertising tools.
          </p>
          <div className="portfolio-hero-actions mt-7 sm:mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#work-section" className={`portfolio-hero-primary hero-entrance-cta inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold ${styles.primary}`}>
              View case studies <span aria-hidden="true" className={styles.downArrow}>↓</span>
            </a>
            <a href="/resume" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${styles.secondary}`}>View résumé <svg aria-hidden="true" className={styles.outArrow} viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.5 12.5 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
          </div>
        </div>
        <figure className="min-w-0">
          <HeroCircularGallery uploadedItems={uploadedItems} />
          {uploadedItems.length > 0 && <figcaption className="mt-3 text-xs leading-relaxed text-[#465568]">Selected Meta Blueprint course visuals, including fictional businesses used in lessons.</figcaption>}
        </figure>
      </div>
    </section>
  );
}
