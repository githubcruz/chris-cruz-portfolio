"use client";

import { useState } from "react";
import { LuRotateCcw } from "react-icons/lu";
import BinaryField from "./BinaryField";
import MotionHeadline from "@/components/MotionHeadline";
import { ResponsiveSample } from "./LabPreview";
import styles from "./Lab.module.css";

function Reset({ onClick, children = "Reset" }) {
  return <button type="button" className="portfolio-action portfolio-action--secondary portfolio-action--compact" onClick={onClick}><LuRotateCcw aria-hidden="true" size={15}/>{children}</button>;
}

function MotionDemo() {
  const [variant, setVariant] = useState("primary");
  const [replay, setReplay] = useState(0);
  return (
    <div className={styles.demoLayout}>
      <div className={styles.demoSurface + " " + styles.motionStage}>
        <p className={styles.motionDemoText} data-testid="motion-preview">
          {variant === "static" ? <>Make it <span className={styles.accent}>move.</span></> : <MotionHeadline key={variant + replay} text="Make it" accent="move." variant={variant}/>}
        </p>
      </div>
      <div className={styles.demoControls}>
        <p className={styles.controlHeading}>Reveal speed</p>
        <div className={styles.controlChoices} role="group" aria-label="Reveal speed">
          {[["primary","Measured"],["section","Quick"],["static","Static"]].map(([value,label]) =>
            <button type="button" aria-pressed={variant === value} key={value} onClick={() => setVariant(value)}>{label}</button>
          )}
        </div>
        <p className={styles.controlNote}>Compare two reveal timings or switch to static text. Your device's reduced-motion preference is always respected.</p>
        <button type="button" className="portfolio-action portfolio-action--primary" disabled={variant === "static"} onClick={() => setReplay(value => value + 1)}><LuRotateCcw aria-hidden="true" size={16}/>Replay</button>
      </div>
    </div>
  );
}

function DotDemo() {
  const [spacing, setSpacing] = useState(24);
  const [opacity, setOpacity] = useState(19);
  const [fade, setFade] = useState(true);
  return (
    <div className={styles.demoLayout}>
      <div className={styles.demoSurface + " " + styles.dotStage}>
        <div aria-hidden="true" data-testid="dot-pattern" data-fade={fade} className={styles.dotPattern} style={{"--dot-spacing":spacing+"px","--dot-opacity":opacity/100}}/>
        <div className={styles.dotStageText}>
          <span>Less noise.</span>
          <strong>More focus.</strong>
        </div>
      </div>
      <div className={styles.demoControls}>
        <label className={styles.rangeLabel} htmlFor="dot-spacing">Spacing <output htmlFor="dot-spacing">{spacing}px</output></label>
        <input type="range" id="dot-spacing" min="12" max="40" step="2" value={spacing} onChange={event => setSpacing(Number(event.target.value))}/>
        <label className={styles.rangeLabel} htmlFor="dot-opacity">Opacity <output htmlFor="dot-opacity">{opacity}%</output></label>
        <input type="range" id="dot-opacity" min="0" max="45" value={opacity} onChange={event => setOpacity(Number(event.target.value))}/>
        <label className={styles.checkLabel}><input type="checkbox" checked={fade} onChange={event => setFade(event.target.checked)}/> Fade toward the edges</label>
        <Reset onClick={() => {setSpacing(24); setOpacity(19); setFade(true);}}/>
      </div>
    </div>
  );
}

function ResponsiveDemo() {
  const [width, setWidth] = useState(520);
  return (
    <div className={styles.demoLayout}>
      <div className={styles.demoSurface + " " + styles.responsiveStage}>
        <div className={styles.resizable} style={{width:width + "px"}} data-testid="responsive-preview"><ResponsiveSample/></div>
      </div>
      <div className={styles.demoControls}>
        <label className={styles.rangeLabel} htmlFor="component-width">Target width <output htmlFor="component-width">{width}px</output></label>
        <input type="range" id="component-width" min="220" max="640" step="10" value={width} onChange={event => setWidth(Number(event.target.value))}/>
        <div className={styles.controlChoices} role="group" aria-label="Width presets">
          {[["Compact",250],["Wide",520]].map(([label,value]) => <button type="button" key={label} aria-pressed={width === value} onClick={() => setWidth(value)}>{label}</button>)}
        </div>
        <p className={styles.controlNote}>The preview fits the available space on smaller screens. The card stacks below a 360px container.</p>
        <Reset onClick={() => setWidth(520)}/>
      </div>
    </div>
  );
}

function BinaryDemo() {
  const [playing, setPlaying] = useState(false);
  const [opacity, setOpacity] = useState(38);
  return <div className={styles.demoLayout}>
    <div className={styles.demoSurface + " " + styles.binaryStage}>
      <BinaryField playing={playing} opacity={opacity}/>
      <p className={styles.binaryTitle}>Signal / noise</p>
    </div>
    <div className={styles.demoControls}>
      <label className={styles.rangeLabel} htmlFor="binary-opacity">Intensity <output htmlFor="binary-opacity">{opacity}%</output></label>
      <input type="range" id="binary-opacity" min="10" max="60" value={opacity} onChange={event=>setOpacity(Number(event.target.value))}/>
      <button type="button" className="portfolio-action portfolio-action--primary" aria-pressed={playing} onClick={()=>setPlaying(value=>!value)}>{playing ? "Pause motion" : "Play motion"}</button>
      <p className={styles.controlNote}>Animation is optional and remains still when reduced motion is enabled.</p>
      <Reset onClick={()=>{setPlaying(false);setOpacity(38);}}/>
    </div>
  </div>;
}

export default function LabDemo({ demo }) {
  if (demo === "motion") return <MotionDemo/>;
  if (demo === "dots") return <DotDemo/>;
  if (demo === "binary") return <BinaryDemo/>;
  if (demo === "responsive") return <ResponsiveDemo/>;
  return <p>This demo is not available.</p>;
}
