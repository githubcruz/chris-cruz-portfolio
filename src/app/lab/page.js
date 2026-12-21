import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionHeadline from "@/components/MotionHeadline";
import LabGallery from "@/components/lab/LabGallery";
import styles from "@/components/lab/Lab.module.css";
import { labCategories, labExperiments } from "@/data/labExperiments";

export const metadata = {
  title: "Lab",
  description: "Explore interactive motion studies, creative coding and experimental interfaces in Chris Cruz's portfolio lab.",
  alternates: { canonical: "/lab" },
  openGraph: { title: "Lab | Chris Cruz", description: "Experiments at the intersection of design and technology.", url: "/lab" },
};

export default function LabPage() {
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
      <Cursor light/><Navbar/>
      <div id="portfolio-content-start" tabIndex={-1} className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Lab / Design &amp; technology</p>
          <h1><MotionHeadline text="Curiosity meets" accent="creation."/></h1>
          <p className={styles.intro}>A space to explore the intersection of design and technology through creative coding, motion, and interactive experiments. Small ideas, working prototypes, and things I’m curious about.</p>
        </header>
        <LabGallery experiments={labExperiments} categories={labCategories}/>
      </div>
      <Footer/>
    </main>
  );
}
