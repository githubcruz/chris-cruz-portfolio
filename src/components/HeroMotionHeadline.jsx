import { Fragment } from "react";
import styles from "./HeroMotionHeadline.module.css";

// React Bits Split Text-inspired masked word reveal (homepage trial).
// Keep real selectable words and preserve natural responsive wrapping.
export default function HeroMotionHeadline({ text, accent }) {
 const words = [...text.split(" ").map(word=>({word,accent:false})), ...accent.split(" ").map(word=>({word,accent:true}))];
 return <span>{words.map(({word,accent},index)=><Fragment key={index}>
  {index > 0 ? " " : null}<span className={styles.splitClip}><span className={styles.splitWord + (accent ? " " + styles.accent : "")} style={{"--word-delay":`${index * 65}ms`}}>{accent ? <span className={styles.maskedAccent}>{word}</span> : word}</span></span>
 </Fragment>)}</span>;
}
