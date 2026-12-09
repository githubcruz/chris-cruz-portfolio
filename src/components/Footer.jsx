import Link from "next/link";
import GradientASCII from "./GradientASCII";
import styles from "./Footer.module.css";

const links = [
  { label: "Work", href: "/projects" },
  { label: "Creative", href: "/creative" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export default function Footer() {
  return (
    <footer className={`relative px-6 sm:px-7 md:px-20 py-14 ${styles.footer}`}>
      <div className={styles.background} aria-hidden="true">
        <GradientASCII
          colors={["#ffffff", "#0072ff"]}
          shape="rise"
          characters=" 01"
          cellSize={18}
          density={0.36}
          glyphOpacity={0.3}
          gradientOpacity={0.87}
          glow={0.15}
          flicker={0.3}
          intro={false}
          dpr={1}
        />
      </div>
      <div className={`mx-auto w-full max-w-[1180px] ${styles.content}`}>
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          <div>
            <p className="text-[#0072FF] text-xs tracking-[.25em] uppercase mb-3">Senior Visual &amp; Product Designer</p>
            <p className="text-3xl md:text-5xl font-bold tracking-tighter">Chris Cruz.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-4 items-end">
            {links.map(x => (
              <Link key={x.href} href={x.href} className={`text-xs uppercase tracking-widest ${styles.link}`}>{x.label}</Link>
            ))}
          </nav>
        </div>
        <p className={`text-xs mt-12 sm:mt-16 ${styles.copyright}`}>© {new Date().getFullYear()} Chris Cruz. All rights reserved.</p>
      </div>
    </footer>
  );
}
