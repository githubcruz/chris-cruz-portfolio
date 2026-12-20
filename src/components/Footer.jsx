import Link from "next/link";
import PortfolioSearchTrigger from "./PortfolioSearchTrigger";
import styles from "./Footer.module.css";

const links = [
  { label: "Work", href: "/projects" },
  { label: "Creative", href: "/creative" },
  { label: "Lab", href: "/lab" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" }
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <nav aria-label="Footer" className={styles.nav}>
          {links.map(({ label, href }) => (
            <Link key={href} href={href} className={styles.link}>{label}</Link>
          ))}
          <PortfolioSearchTrigger/>
        </nav>
        <p className={styles.copyright}>Designed &amp; built by <span className="font-semibold">Chris Cruz</span> © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
