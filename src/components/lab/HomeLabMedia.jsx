"use client";

import {useEffect, useState} from "react";
import {LuRotateCcw, LuGrid3X3} from "react-icons/lu";
import {MotionMiniPreview, DotMiniPreview} from "./LabMiniPreviews";
import styles from "./Lab.module.css";

function MotionMedia() {
  const [replay, setReplay] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return <>
    <div className={styles.cardMedia} aria-hidden="true"><MotionMiniPreview replay={replay}/></div>
    <div className={styles.miniControlBar}>
      <button type="button" className={styles.miniControl} disabled={reduced} onClick={() => setReplay(value => value + 1)} aria-label={reduced ? "Replay unavailable: reduced motion enabled" : "Replay motion preview"}>
        <LuRotateCcw aria-hidden="true" size={15}/>{reduced ? "Reduced motion" : "Replay motion"}
      </button>
    </div>
  </>;
}
function DotMedia() {
  const [dense, setDense] = useState(false);
  return <>
    <div className={styles.cardMedia} aria-hidden="true"><DotMiniPreview dense={dense}/></div>
    <div className={styles.miniControlBar}>
      <button type="button" className={styles.miniControl} aria-pressed={dense} onClick={() => setDense(value => !value)} aria-label="Dense dot pattern">
        <LuGrid3X3 aria-hidden="true" size={15}/>Dense dots
      </button>
    </div>
  </>;
}
export default function HomeLabMedia({kind}) {
  return kind === "motion" ? <MotionMedia/> : <DotMedia/>;
}
