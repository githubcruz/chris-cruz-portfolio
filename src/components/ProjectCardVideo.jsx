"use client";

import { useEffect, useRef, useState } from "react";
import { useProjectMotion } from "./ProjectMotionControls";

export default function ProjectCardVideo({ src, poster, mobilePoster, className }) {
  const ref = useRef(null);
  const syncRef = useRef(null);
  const { paused, register, reportStatus } = useProjectMotion();
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const [failed, setFailed] = useState(false);
  const [resolvedPoster, setResolvedPoster] = useState(null);

  useEffect(() => {
    if (!mobilePoster) return;
    const media = window.matchMedia("(max-width: 1023px)");
    const update = () => {
      const next = media.matches ? mobilePoster : poster;
      // Apply the poster before the playback observer starts, without waiting for playback.
      if (ref.current) ref.current.poster = next;
      setResolvedPoster(next);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [mobilePoster, poster]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = video.closest("[data-project-preview]") || video;
    let visible = false, disposed = false, blocked = false, localPause = false, manualMotion = false;
    let attempt = 0;
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const pause = () => {
      ++attempt;
      video.autoplay = false;
      video.pause();
    };
    const play = (manual = false) => {
      if (disposed || document.hidden) return;
      if (manual) {
        localPause = false;
        blocked = false;
        manualMotion = true;
      } else if (!visible || pausedRef.current || localPause || (motion.matches && !manualMotion) || blocked) return;
      const token = ++attempt;
      video.muted = true;
      // Do not request video bytes until playback is needed. The static cover remains visible.
      if (video.getAttribute("src") !== src) video.src = src;
      video.preload = "auto";
      video.autoplay = !motion.matches && !pausedRef.current;
      video.play().catch(error => {
        if (disposed || token !== attempt) return;
        if (error.name === "AbortError") return;
        if (video.error) { reportStatus(src, "error"); return; }
        blocked = true;
        video.autoplay = false;
        reportStatus(src, "blocked");
      });
    };
    const sync = () => {
      if (disposed) return;
      if (!visible || pausedRef.current || localPause || document.hidden || (motion.matches && !manualMotion)) pause();
      else if (video.paused) play();
    };
    syncRef.current = sync;
    const unregister = register(src, {
      play: () => play(true),
      pause: () => { localPause = true; manualMotion = false; pause(); }
    });
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
          sync();
        }, { threshold: [0, 0.1] })
      : null;
    if (observer) observer.observe(frame);
    else { visible = true; sync(); }
    const motionChange = () => { manualMotion = false; sync(); };
    motion.addEventListener("change", motionChange);
    document.addEventListener("visibilitychange", sync);
    // A visible video may have been paused by the browser during scrolling.
    const retry = () => { if (!blocked) sync(); };
    window.addEventListener("pageshow", retry);
    return () => {
      disposed = true;
      observer?.disconnect();
      unregister();
      syncRef.current = null;
      motion.removeEventListener("change", motionChange);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", retry);
      pause();
    };
  }, [src, register, reportStatus]);

  useEffect(() => { syncRef.current?.(); }, [paused]);

  return <video ref={ref} poster={resolvedPoster || poster} muted loop playsInline preload="none"
    data-poster-pending={mobilePoster && !resolvedPoster ? "true" : undefined}
    aria-hidden="true" tabIndex={-1} className={className}
    data-failed={failed ? "true" : "false"}
    onPlaying={() => { setFailed(false); reportStatus(src, "playing"); }}
    onPause={() => reportStatus(src, "paused")}
    onError={() => { setFailed(true); reportStatus(src, "error"); }}/>;
}
