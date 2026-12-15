"use client";

import { createContext, useContext, useState } from "react";

const ProjectMotionContext = createContext({ paused: false, setPaused: () => {} });

export function ProjectMotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  return (
    <ProjectMotionContext.Provider value={{ paused, setPaused }}>
      {children}
    </ProjectMotionContext.Provider>
  );
}

export function useProjectMotion() {
  return useContext(ProjectMotionContext);
}

export function ProjectMotionToggle({ className }) {
  const { paused, setPaused } = useProjectMotion();
  return (
    <button type="button" className={className} onClick={() => setPaused(value => !value)}>
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
        {paused
          ? <path d="M5 3.5 12 8l-7 4.5V3.5Z" fill="currentColor"/>
          : <path d="M6 4v8m4-8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>}
      </svg>
      {paused ? "Resume previews" : "Pause previews"}
    </button>
  );
}
