"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const ProjectMotionContext = createContext(null);

export function ProjectMotionProvider({ children, initialPaused = false }) {
  const [paused, setPaused] = useState(initialPaused);
  const [statuses, setStatuses] = useState({});
  const players = useRef(new Map());
  const register = useCallback((src, player) => {
    players.current.set(src, player);
    return () => { if (players.current.get(src) === player) players.current.delete(src); };
  }, []);
  const reportStatus = useCallback((src, status) => {
    setStatuses(current => current[src] === status ? current : {...current, [src]: status});
  }, []);
  const playOne = src => {
    setPaused(false);
    players.current.get(src)?.play();
  };
  const pauseOne = src => players.current.get(src)?.pause();
  const playPreviews = () => {
    setPaused(false);
    for (const [src, player] of players.current) {
      if (statuses[src] === "blocked") player.play();
    }
  };
  return (
    <ProjectMotionContext.Provider value={{ paused, setPaused, statuses, register, reportStatus, playOne, pauseOne, playPreviews }}>
      {children}
    </ProjectMotionContext.Provider>
  );
}

export function useProjectMotion() {
  return useContext(ProjectMotionContext);
}

function PlaybackIcon({ playing }) {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
    {playing ? <path d="M6 4v8m4-8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/> : <path d="M5 3.5 12 8l-7 4.5V3.5Z" fill="currentColor"/>}
  </svg>;
}

export function ProjectPreviewAction({ src, name, className }) {
  const { statuses, playOne, pauseOne } = useProjectMotion();
  const status = statuses[src];
  const playing = status === "playing";
  if (status === "error") return <a href={src} className={className} target="_blank" rel="noopener noreferrer" data-status="error">Open video ↗</a>;
  return <button type="button" className={className} data-status={status || "idle"}
    aria-label={(playing ? "Pause " : "Play ") + name + " video preview"}
    onClick={() => playing ? pauseOne(src) : playOne(src)}>
    <PlaybackIcon playing={playing}/>{playing ? "Pause video" : "Play video"}
  </button>;
}

export function ProjectMotionToggle({ className }) {
  const { paused, setPaused, statuses, playPreviews } = useProjectMotion();
  const blocked = Object.values(statuses).includes("blocked");
  return (
    <button type="button" className={className} onClick={() => {
      if (paused || blocked) playPreviews();
      else setPaused(true);
    }}>
      <PlaybackIcon playing={!paused && !blocked}/>
      {paused ? "Resume previews" : blocked ? "Play previews" : "Pause previews"}
    </button>
  );
}
