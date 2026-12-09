"use client";

import { useEffect, useState } from "react";
import InfiniteSpiral from "./InfiniteSpiral";
import { LuPause, LuPlay } from "react-icons/lu";
import styles from "./HeroSpiral.module.css";

// Temporary gallery artwork. Replace these entries with the final square images
// when they are uploaded to public/images/spiral/.
const images = [
  {
    "src": "/portfolio-media/meta-blueprint-featured.webp",
    "alt": "Meta Blueprint course designs"
  },
  {
    "src": "/creative-media/portfolio/043_pekaboo-main-logo.webp",
    "alt": "Pekaboo logo"
  },
  {
    "src": "/portfolio-media/safeshare-hero-final.webp",
    "alt": "Safeshare mobile product design"
  },
  {
    "src": "/creative-media/portfolio/raices-shield.webp",
    "alt": "Raíces Real Estate shield"
  },
  {
    "src": "/portfolio-media/bart-final-recreated.webp",
    "alt": "BART fare gate concept"
  },
  {
    "src": "/creative-media/portfolio/066_museum-refined-ollin-logo.webp",
    "alt": "Mexican Museum identity"
  },
  {
    "src": "/creative-media/portfolio/074_optik-primary-logo.webp",
    "alt": "Optik identity"
  },
  {
    "src": "/portfolio-media/blueprint-design-ui-kit.webp",
    "alt": "Meta Blueprint UI kit"
  },
  {
    "src": "/creative-media/portfolio/013_elite-poster.webp",
    "alt": "Elite Barbershop poster"
  },
  {
    "src": "/creative-media/portfolio/089_steamboat-original-refined-logo.webp",
    "alt": "Steamboat identity"
  },
  {
    "src": "/creative-media/portfolio/097_foodpoint-primary-logo.webp",
    "alt": "Foodpoint logo"
  },
  {
    "src": "/photo/chris-illustrated-cutout.png",
    "alt": "Illustrated portrait of Chris Cruz"
  },
  {
    "src": "/creative-media/portfolio/108_green-clean-campaign-poster.webp",
    "alt": "Green and Clean campaign"
  },
  {
    "src": "/creative-media/portfolio/065_pekaboo-nail-polish-packaging.webp",
    "alt": "Pekaboo packaging"
  }
];

export default function HeroSpiral() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  return (
    <div className={`hero-entrance-desc ${styles.gallery}`}>
      <div className={styles.stage}>
        <InfiniteSpiral
          items={images}
          animationMode={paused || reduced ? "drag" : "all"}
          speed={0.55}
          radius={170}
          cardWidth={100}
          cardHeight={100}
          verticalSpacing={60}
          perspective={1000}
          cardRadius={10}
          centerScale={1.2}
          edgeBlur={6}
          cardsPerTurn={7}
          pauseOnHover
          imageFit="contain"
          grayscale={0}
        />
      </div>
      {!reduced && (
        <button type="button" className={styles.control} onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume gallery animation" : "Pause gallery animation"}>
          {paused ? <LuPlay size={15} aria-hidden="true" /> : <LuPause size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
