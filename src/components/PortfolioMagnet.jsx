"use client";
import Magnet from "./Magnet";
import styles from "./PortfolioMagnet.module.css";

export default function PortfolioMagnet({ children }) {
 return <Magnet padding={14} magnetStrength={9} maxOffset={5} tilt={0} scale={1} spring={{stiffness:210,damping:24,mass:1}} innerClassName={styles.inner}>{children}</Magnet>;
}
