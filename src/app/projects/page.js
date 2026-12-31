import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import FeaturedPortfolio from "@/components/FeaturedPortfolio";
import Footer from "@/components/Footer";
import CreativeHighlights from "@/components/CreativeHighlights";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

export const metadata = {
 title: "Selected Work",
 description: "Explore published product and visual systems, independent concepts, collaborative research and original brand identities.",
 alternates: { canonical: "/projects" },
 openGraph: { title: "Selected Work | Chris Cruz", url: "/projects", description: "Selected visual design, product design, and research case studies, including published Meta Blueprint work.", images: [{ url: "/portfolio-media/meta-blueprint-featured.webp", alt: "Selected Meta Blueprint work by Chris Cruz" }] },
 twitter: { card: "summary_large_image", images: ["/portfolio-media/meta-blueprint-featured.webp"] },
};

export default function ProjectsPage() {
 return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
  <Cursor light/><Navbar/>
  <div className="lg:pt-24"><FeaturedPortfolio indexPage/><CreativeHighlights indexPage/></div>
  <nav aria-label="Role-specific portfolios" className="mx-auto max-w-[1180px] px-6 pb-12 md:px-12 lg:px-20">
    <div className="flex flex-wrap gap-3 border-t border-[#DFE5EB] pt-6">
      <Link className="portfolio-action portfolio-action--secondary" href="/product-design">Product design portfolio <LuArrowRight aria-hidden="true" size={16}/></Link>
      <Link className="portfolio-action portfolio-action--secondary" href="/visual-design">Visual design portfolio <LuArrowRight aria-hidden="true" size={16}/></Link>
    </div>
  </nav>
 <Footer/>
 </main>;
}
