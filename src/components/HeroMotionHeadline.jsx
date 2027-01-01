import { Fragment } from "react";
import styles from "./HeroMotionHeadline.module.css";

// React Bits Split Text-inspired masked word reveal (shared public page titles).
// Keep real selectable words and preserve natural responsive wrapping.
export default function HeroMotionHeadline({ text, accent = "" }) {
 const words = [...String(text).trim().split(/\s+/).filter(Boolean).map(word=>({word,accent:false})), ...String(accent).trim().split(/\s+/).filter(Boolean).map(word=>({word,accent:true}))];
 return <span>{words.map(({word,accent},index)=><Fragment key={index}>
  {index > 0 ? " " : null}<span className={styles.splitClip + (accent ? " " + styles.accentClip : "")}><span className={styles.splitWord + (accent ? " " + styles.accent : "")} style={{"--word-delay":`${index * 65}ms`}}>{accent ? <span className={styles.maskedAccent}>{word}</span> : word}</span></span>
 </Fragment>)}</span>;
}
