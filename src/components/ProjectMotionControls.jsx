"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const ProjectMotionContext = createContext({ paused: false, setPaused: () => {}, blocked: false, register: () => () => {}, reportBlocked: () => {}, playPreviews: () => {} });

export function ProjectMotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  const [blockedSources, setBlockedSources] = useState([]);
  const players = useRef(new Map());
  const register = useCallback((src, play) => {
    players.current.set(src, play);
    return () => { if (players.current.get(src) === play) players.current.delete(src); };
  }, []);
  const reportBlocked = useCallback((src, blocked) => {
    setBlockedSources(current => {
      if (current.includes(src) === blocked) return current;
      return blocked ? [...current, src] : current.filter(value => value !== src);
    });
  }, []);
  const playPreviews = () => {
    for (const play of players.current.values()) play();
  };
  return (
    <ProjectMotionContext.Provider value={{ paused, setPaused, blocked: blockedSources.length > 0, register, reportBlocked, playPreviews }}>
      {children}
    </ProjectMotionContext.Provider>
  );
}

export function useProjectMotion() {
  return useContext(ProjectMotionContext);
}

export function ProjectMotionToggle({ className }) {
  const { paused, setPaused, blocked, playPreviews } = useProjectMotion();
  const showPlay = paused || blocked;
  return (
    <button type="button" className={className} onClick={() => {
      if (paused) setPaused(false);
      else if (blocked) playPreviews();
      else setPaused(true);
    }}>
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
        {showPlay
          ? <path d="M5 3.5 12 8l-7 4.5V3.5Z" fill="currentColor"/>
          : <path d="M6 4v8m4-8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>}
      </svg>
      {paused ? "Resume previews" : blocked ? "Play previews" : "Pause previews"}
    </button>
  );
}
