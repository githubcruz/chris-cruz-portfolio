import styles from "./Lab.module.css";

// Deterministic groups retain the original binary motif and avoid hydration
// differences. The repeating rows are long enough to fill large previews.
export default function BinaryField({ playing = false, opacity = 38 }) {
 return <div className={styles.binaryField} data-testid="binary-field" data-playing={playing} aria-hidden="true" style={{"--binary-opacity":opacity/100}}>
  {Array.from({length:10},(_,row)=><div key={row} className={styles.binaryRow} style={{"--digit-delay":`${-row*.19}s`}}>
   {Array.from({length:8},(_,group)=><span key={group} style={{"--group-delay":`${-((row*7+group*3)%11)*.13}s`}}>
    {Array.from({length:48},(_,i)=>String((Math.imul(1103515245,i+row*53+group*317+1)>>>16)&1)).join(" ")}
   </span>)}
  </div>)}
 </div>;
}
