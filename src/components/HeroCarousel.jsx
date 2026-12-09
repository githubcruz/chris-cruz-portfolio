"use client";

import { useState } from "react";
import CircularCarousel from "./CircularCarousel";
import { LuPause, LuPlay } from "react-icons/lu";
import styles from "./HeroCarousel.module.css";

// Temporary full-color project artwork; replace with eight custom square exports.
const items = [
  {
    "src": "/portfolio-media/meta-blueprint-featured.webp",
    "alt": "Meta Blueprint course designs",
    "title": "Meta Blueprint",
    "subtitle": "Design systems"
  },
  {
    "src": "/creative-media/portfolio/065_pekaboo-nail-polish-packaging.webp",
    "alt": "Pekaboo nail polish packaging",
    "title": "Pekaboo",
    "subtitle": "Brand identity"
  },
  {
    "src": "/portfolio-media/safeshare-hero-final.webp",
    "alt": "Safeshare mobile product design",
    "title": "Safeshare",
    "subtitle": "Product design"
  },
  {
    "src": "/creative-media/portfolio/raices-shield.webp",
    "alt": "Raíces Real Estate shield identity",
    "title": "Raíces Real Estate",
    "subtitle": "Visual identity"
  },
  {
    "src": "/portfolio-media/bart-final-recreated.webp",
    "alt": "BART fare gate concept",
    "title": "BART",
    "subtitle": "Research and prototyping"
  },
  {
    "src": "/creative-media/portfolio/068_museum-exhibition-poster.webp",
    "alt": "Mexican Museum exhibition poster",
    "title": "Mexican Museum",
    "subtitle": "Art direction"
  },
  {
    "src": "/creative-media/portfolio/013_elite-poster.webp",
    "alt": "Elite Barbershop poster",
    "title": "Elite Barbershop",
    "subtitle": "Brand identity"
  },
  {
    "src": "/photo/chris-illustrated-cutout.png",
    "alt": "Illustrated portrait of Chris Cruz",
    "title": "Personal illustration",
    "subtitle": "Illustration"
  }
];

export default function HeroCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`hero-entrance-desc ${styles.gallery}`}>
      <div className={styles.stage}>
        <CircularCarousel
          items={items}
          preset="cylinder"
          intro="spin"
          cardWidth={240}
          aspectRatio={1}
          speed={10}
          autoplay={paused ? "off" : "drift"}
          pauseOnHover
          captions={false}
          depthFade={0.16}
          fadeColor="#FFFFFF"
          innerShade={0.88}
        />
      </div>
      <button type="button" className={styles.control} onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume carousel rotation" : "Pause carousel rotation"}>
        {paused ? <LuPlay size={15} aria-hidden="true" /> : <LuPause size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
