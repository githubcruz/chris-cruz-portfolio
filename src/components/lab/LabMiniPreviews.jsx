import { LuScanLine } from "react-icons/lu";
import styles from "./Lab.module.css";

// Both the gallery thumbnails and homepage controls use identical preview art.
export function MotionMiniPreview({replay=0}) {
  return <div className={styles.motionPreview}>
    <span className={styles.previewKicker}>Motion study</span>
    <div key={replay} className={styles.previewMotionText} data-replaying={replay > 0} data-testid="mini-motion-preview">
      <span className={styles.motionWord}>Make it</span>
      <span className={styles.motionWord + " " + styles.motionAccent}>move.</span>
    </div>
    <div key={"timeline-" + replay} className={styles.motionTimeline} data-replaying={replay > 0}><span/><span/><span/><span/></div>
  </div>;
}

export function DotMiniPreview({dense}) {
  return <div className={styles.dotPreview} data-testid="mini-dot-preview" data-density={dense === undefined ? undefined : dense ? "dense" : "sparse"}>
    <div className={styles.dotPreviewCard}>
      <LuScanLine size={26} strokeWidth={1.5}/>
      <span>Less noise.<br/><strong>More focus.</strong></span>
    </div>
  </div>;
}
