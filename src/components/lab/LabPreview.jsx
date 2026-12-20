import { LuArrowUpRight, LuLayers, LuScanLine } from "react-icons/lu";
import BinaryField from "./BinaryField";
import Image from "next/image";
import styles from "./Lab.module.css";

// A small version of the actual interactive demos, not placeholder artwork.
export function ResponsiveSample() {
  return (
    <div className={styles.sampleContainer}>
      <div className={styles.sampleCard} data-testid="responsive-card">
        <div className={styles.sampleArt} aria-hidden="true">
          <LuLayers size={28} strokeWidth={1.5}/>
        </div>
        <div className={styles.sampleText}>
          <span className={styles.sampleCategory}>Design system</span>
          <span className={styles.sampleTitle}>Made to adapt.</span>
          <span className={styles.sampleDescription}>One component. Many contexts.</span>
        </div>
      </div>
    </div>
  );
}

export default function LabPreview({ experiment }) {
  const {media} = experiment;
  if (media.cover) {
    return <Image src={media.cover.src} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1279px) 44vw, 32vw" className={styles.coverImage}/>;
  }
  if (media.type === "image") {
    return <Image src={media.src} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1279px) 44vw, 32vw" className={styles.coverImage}/>;
  }
  if (media.type === "video" && media.poster) {
    return <Image src={media.poster} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1279px) 44vw, 32vw" className={styles.coverImage}/>;
  }
  if (media.key === "motion") return (
    <div className={styles.motionPreview}>
      <span className={styles.previewKicker}>Motion study</span>
      <span className={styles.previewMotionText}>Make it <span>move.</span></span>
      <div className={styles.motionTimeline}><span/><span/><span/><span/></div>
    </div>
  );
  if (media.key === "dots") return (
    <div className={styles.dotPreview}>
      <div className={styles.dotPreviewCard}>
        <LuScanLine size={26} strokeWidth={1.5}/>
        <span>Less noise.<br/><strong>More focus.</strong></span>
      </div>
    </div>
  );
  if (media.key === "binary") return <div className={styles.binaryPreview}><BinaryField/></div>;
  if (media.key === "responsive") return (
    <div className={styles.responsivePreview}>
      <div className={styles.previewBrowser}><div className={styles.browserBar}><i/><i/><i/></div><ResponsiveSample/></div>
      <div className={styles.previewPhone}><ResponsiveSample/></div>
    </div>
  );
  return <div className={styles.genericPreview}><LuArrowUpRight size={32}/><span>{experiment.title}</span></div>;
}
