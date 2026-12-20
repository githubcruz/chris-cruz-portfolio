import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import FeaturedPortfolio from "@/components/FeaturedPortfolio";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
 title: "Selected Work",
 description: "Explore published work and design concepts from Meta Blueprint, Safeshare, and BART.",
 alternates: { canonical: "/projects" },
 openGraph: { title: "Selected Work | Chris Cruz", url: "/projects", description: "Selected visual design, product design, and research case studies, including published Meta Blueprint work.", images: [{ url: "/portfolio-media/meta-blueprint-featured.webp", alt: "Selected Meta Blueprint work by Chris Cruz" }] },
 twitter: { card: "summary_large_image", images: ["/portfolio-media/meta-blueprint-featured.webp"] },
};

export default function ProjectsPage() {
 return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
  <Cursor light/><Navbar/>
  <div className="lg:pt-24"><FeaturedPortfolio indexPage/></div>
  <div className="px-7 pb-24 md:px-20"><Link href="/" className="text-sm font-semibold text-[var(--portfolio-action-blue)]">← Back to homepage</Link></div>
 <Footer/>
 </main>;
}
