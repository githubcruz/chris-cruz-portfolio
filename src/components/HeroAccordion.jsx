"use client";

import AccordionGallery from "./AccordionGallery";
import styles from "./HeroAccordion.module.css";

// Temporary artwork, ready to replace with five portrait exports.
const items = [
  {
    "image": "/portfolio-media/bart-final-recreated.webp",
    "label": "BART",
    "alt": "BART fare gate concept"
  },
  {
    "image": "/creative-media/portfolio/065_pekaboo-nail-polish-packaging.webp",
    "label": "Pekaboo",
    "alt": "Pekaboo nail polish packaging"
  },
  {
    "image": "/portfolio-media/meta-blueprint-featured.webp",
    "label": "Meta Blueprint",
    "alt": "Meta Blueprint course designs"
  },
  {
    "image": "/portfolio-media/safeshare-hero-final.webp",
    "label": "Safeshare",
    "alt": "Safeshare mobile product design"
  },
  {
    "image": "/creative-media/portfolio/raices-shield.webp",
    "label": "Raíces Real Estate",
    "alt": "Raíces Real Estate shield identity"
  }
];

export default function HeroAccordion() {
  return (
    <div className={`hero-entrance-desc ${styles.gallery}`}>
      <AccordionGallery
        items={items}
        defaultIndex={2}
        expandRatio={0.52}
        trigger="hover"
        showLabels={false}
        height={480}
        grayscale={false}
        accentColor="#0072FF"
        overlayColor="#111111"
        gap={8}
        radius={12}
        tilt={4}
      />
    </div>
  );
}
