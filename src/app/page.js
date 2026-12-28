import {portfolioDescription,homeStructuredData,serializeJsonLd} from "@/data/portfolioSeo";

export const metadata = {
 alternates: { canonical: "/" },
 description: portfolioDescription,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(homeStructuredData)}}/>
      <a href="#home-intro" className="portfolio-skip-link">Skip to content</a>
      <Cursor light />
      <Navbar />
      <Hero />
      <ExperienceMetrics />
      <CreativeHighlights />
      <FeaturedPortfolio />
      <Capabilities />
      <HomeLabPreview />
      <Contact />
      <Footer />
    </main>
  );
}
