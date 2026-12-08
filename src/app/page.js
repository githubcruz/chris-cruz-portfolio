export const metadata = {
 alternates: { canonical: "/" },
};

import Navbar from "../components/Navbar";
import Cursor from "../components/Cursor";
import Hero from "../components/Hero";
import FeaturedPortfolio from "../components/FeaturedPortfolio";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-[#FAFCFE] text-[#111111] overflow-x-hidden" style={{ backgroundColor: "#FAFCFE" }}>
      <Cursor light />
      <Navbar />
      <Hero />
      <FeaturedPortfolio />
      <Contact />
      <Footer />
    </main>
  );
}
