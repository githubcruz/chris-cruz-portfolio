"use client";

import { useEffect, useRef, useState } from "react";
import { useProjectMotion } from "./ProjectMotionControls";

export default function ProjectCardVideo({ src, className }) {
  const ref = useRef(null);
  const { paused } = useProjectMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let disposed = false;
    const sync = () => {
      if (disposed) return;
      if (!inView || paused || motion.matches || document.hidden) {
        video.pause();
        if (motion.matches) setPlaying(false);
        return;
      }
      video.muted = true;
      video.play().catch(() => { if (!disposed) setPlaying(false); });
    };
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(entries => {
          inView = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.15);
          sync();
        }, { threshold: 0.15 })
      : null;
    if (observer) observer.observe(video);
    else { inView = true; sync(); }
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer?.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src, paused]);

  return <video ref={ref} src={src} muted loop playsInline preload="none"
    aria-hidden="true" tabIndex={-1} className={className}
    data-playing={playing ? "true" : "false"}
    onPlaying={() => setPlaying(true)}
    onError={() => setPlaying(false)}/>;
}
