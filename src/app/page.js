export const metadata = {
 alternates: { canonical: "/" },
 description: "Chris Cruz is a Senior Product & Visual Designer with 6+ years of experience at Meta. Explore published learning design, scalable Figma systems, responsive web experiences, and client brand identities.",
};

import Navbar from "../components/Navbar";
import Cursor from "../components/Cursor";
import Hero from "../components/Hero";
import ExperienceMetrics from "../components/ExperienceMetrics";
import FeaturedPortfolio from "../components/FeaturedPortfolio";
import CreativeHighlights from "../components/CreativeHighlights";
import Capabilities from "../components/Capabilities";
import HomeLabPreview from "../components/lab/HomeLabPreview";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="portfolio-cursor portfolio-light portfolio-home min-h-screen bg-white text-[#111111] overflow-x-hidden">
      <a href="#home-intro" className="portfolio-skip-link">Skip to content</a>
      <Cursor light />
      <Navbar />
      <Hero />
      <ExperienceMetrics />
      <FeaturedPortfolio />
      <CreativeHighlights />
      <Capabilities />
      <HomeLabPreview />
      <Contact />
      <Footer />
    </main>
  );
}
