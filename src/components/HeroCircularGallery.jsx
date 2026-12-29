"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { LuPause, LuPlay } from "react-icons/lu";
import styles from "./HeroCircularGallery.module.css";

const CircularGallery = dynamic(() => import("./CircularGallery"), {
  ssr: false,
  loading: () => <p className={styles.galleryLoading} role="status">Loading animated gallery…</p>,
});

// Temporary portfolio artwork. Replace with eight portrait exports.
const temporaryItems = [
  {
    "image": "/portfolio-media/meta-blueprint-featured.webp",
    "text": "Meta Blueprint"
  },
  {
    "image": "/creative-media/portfolio/065_pekaboo-nail-polish-packaging.webp",
    "text": "Pekaboo"
  },
  {
    "image": "/portfolio-media/safeshare-hero-final.webp",
    "text": "SafeShare"
  },
  {
    "image": "/creative-media/portfolio/raices-shield.webp",
    "text": "Raíces Real Estate"
  },
  {
    "image": "/portfolio-media/bart-final-recreated.webp",
    "text": "BART"
  },
  {
    "image": "/creative-media/portfolio/068_museum-exhibition-poster.webp",
    "text": "Mexican Museum"
  },
  {
    "image": "/creative-media/portfolio/013_elite-poster.webp",
    "text": "Elite Barbershop"
  },
  {
    "image": "/photo/chris-illustrated-cutout.png",
    "text": "Personal illustration"
  }
];

export default function HeroCircularGallery({ uploadedItems = [], caption }) {
  const items = uploadedItems.length ? uploadedItems : temporaryItems;
  const rootRef = useRef(null);
  const [supported, setSupported] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gl;
    try {
      gl = document.createElement("canvas").getContext("webgl2");
    } catch {}
    const available = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const sync = () => {
      const enabled = available && !media.matches;
      setSupported(enabled);
      if (!enabled) setPlaying(false);
    };
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !supported || !playing) return;
    // Do not trap vertical page scrolling when a pointer is over the gallery.
    const onWheel = event => {
      if (Math.abs(event.deltaY) >= Math.abs(event.deltaX)) {
        event.stopPropagation();
      }
    };
    root.addEventListener("wheel", onWheel, { capture: true, passive: true });
    return () => root.removeEventListener("wheel", onWheel, true);
  }, [supported, playing]);

  return (
    <>
    <div ref={rootRef} className={styles.gallery}>
      {supported && playing ? (
        <CircularGallery
          items={items}
          bend={3}
          textColor="#111111"
          borderRadius={0.05}
          scrollEase={0.05}
          autoScroll={-0.55}
          showTitles={false}
          grayscale={false}
          itemSize={0.82}
          font="bold 30px sans-serif"
        />
      ) : (
        <div className={styles.fallback} tabIndex={0} role="region" aria-label="Selected portfolio artwork; scroll horizontally to explore more">
          {items.map((item, index) => (
            <img key={item.image} src={item.image} alt={item.text} crossOrigin="anonymous" loading={index < 2 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} decoding="async" />
          ))}
        </div>
      )}
    </div>
    <figcaption className={styles.galleryCaption}>
      <span>{caption}<span className={styles.galleryHint}>{playing && supported ? " Animated gallery · return to stills anytime." : " Scroll to explore the still artwork."}</span></span>
      {supported && (
        <button type="button" className={styles.pause} onClick={() => setPlaying(value => !value)} aria-label={playing ? "Return to still artwork" : "Play animated gallery"} aria-pressed={playing}>
          {playing ? <LuPause size={14} aria-hidden="true" /> : <LuPlay size={14} aria-hidden="true" />}
        </button>
      )}
    </figcaption>
    </>
  );
}
