"use client";

import { useEffect, useRef, useState } from "react";
import { useProjectMotion } from "./ProjectMotionControls";

export default function ProjectCardVideo({ src, poster, className }) {
  const ref = useRef(null);
  const { paused, register, reportBlocked } = useProjectMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let disposed = false;
    let attempt = 0;
    let blocked = false;
    video.muted = true;
    video.defaultMuted = true;

    const sync = (manual = false) => {
      if (disposed) return;
      if (!inView || paused || motion.matches || document.hidden) {
        ++attempt;
        video.autoplay = false;
        video.pause();
        return;
      }
      if (blocked && !manual) return;
      const token = ++attempt;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.autoplay = true;
      video.play().then(() => {
        if (disposed || token !== attempt) return;
        blocked = false;
        reportBlocked(src, false);
      }).catch(error => {
        if (disposed || token !== attempt) return;
        if (error.name === "NotAllowedError") {
          blocked = true;
          video.autoplay = false;
          reportBlocked(src, true);
        }
      });
    };
    const unregister = register(src, () => sync(true));
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(entries => {
          inView = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.15);
          sync();
        }, { threshold: 0.15 })
      : null;
    if (observer) observer.observe(video.parentElement || video);
    else { inView = true; sync(); }
    const visibility = () => sync();
    motion.addEventListener("change", visibility);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      observer?.disconnect();
      unregister();
      reportBlocked(src, false);
      motion.removeEventListener("change", visibility);
      document.removeEventListener("visibilitychange", visibility);
      video.autoplay = false;
      video.pause();
    };
  }, [src, paused, register, reportBlocked]);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none"
    aria-hidden="true" tabIndex={-1} className={className}
    data-failed={failed ? "true" : "false"}
    onPlaying={() => reportBlocked(src, false)}
    onError={() => { setFailed(true); reportBlocked(src, false); }}/>;
}
