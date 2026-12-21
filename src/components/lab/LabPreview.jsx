import { LuArrowUpRight, LuLayers } from "react-icons/lu";
import BinaryField from "./BinaryField";
import {MotionMiniPreview, DotMiniPreview} from "./LabMiniPreviews";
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
    return <Image src={media.cover.src} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1440px) 44vw, 580px" className={styles.coverImage}/>;
  }
  if (media.type === "image") {
    return <Image src={media.src} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1440px) 44vw, 580px" className={styles.coverImage}/>;
  }
  if (media.type === "video" && media.poster) {
    return <Image src={media.poster} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1440px) 44vw, 580px" className={styles.coverImage}/>;
  }
  if (media.key === "motion") return <MotionMiniPreview/>;
  if (media.key === "dots") return <DotMiniPreview/>;
  if (media.key === "binary") return <div className={styles.binaryPreview}><BinaryField/></div>;
  if (media.key === "responsive") return (
    <div className={styles.responsivePreview}>
      <div className={styles.previewBrowser}><div className={styles.browserBar}><i/><i/><i/></div><ResponsiveSample/></div>
      <div className={styles.previewPhone}><ResponsiveSample/></div>
    </div>
  );
  return <div className={styles.genericPreview}><LuArrowUpRight size={32}/><span>{experiment.title}</span></div>;
}
