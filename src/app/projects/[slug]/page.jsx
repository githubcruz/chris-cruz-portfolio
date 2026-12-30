import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseChapterNavigation from "@/components/CaseChapterNavigation";
import Cursor from "@/components/Cursor";
import BlueprintCaseStudy from "@/components/BlueprintCaseStudy";
import SafeShareCaseStudy from "@/components/SafeShareCaseStudy";
import BartCaseStudy from "@/components/BartCaseStudy";
import { FALLBACK_PROJECTS } from "@/app/work/content";

const cases = {
 "meta-blueprint": [BlueprintCaseStudy, "/portfolio-media/meta-blueprint-featured.webp"],
 "meta-image-privacy": [SafeShareCaseStudy, "/portfolio-media/safeshare-hero-final.webp"],
 "bart-fare-gates": [BartCaseStudy, "/portfolio-media/bart-final-recreated.webp"],
};

const caseDescriptions = {
 "meta-blueprint":"Published Meta Blueprint work: reusable Figma components, responsive CMS courses, motion and localized learning experiences by Chris Cruz.",
 "meta-image-privacy":"SafeShare: Chris Cruz’s unshipped internal hackathon concept exploring mobile privacy controls, child safety and screenshot-protection interactions.",
 "bart-fare-gates":"Collaborative 2019 academic UX research and fare-gate concept for BART, with rider interviews, physical prototypes and preference testing."
};

export function generateStaticParams() {
 return FALLBACK_PROJECTS.map(({id}) => ({slug:id}));
}
export async function generateMetadata({params}) {
 const {slug} = await params;
 const project = FALLBACK_PROJECTS.find(p => p.id === slug);
 if (!project || !cases[slug]) return { title: "Page Not Found", description: "This portfolio page does not exist.", robots: { index: false, follow: false }, openGraph: null, twitter: null };
 const path = `/projects/${slug}`;
 const title = `${project.title} — Chris Cruz`;
 const image = cases[slug][1];
 const description = caseDescriptions[slug] ?? project.description;
 return {
  title:project.title, description, alternates:{canonical:path},
  openGraph:{title,url:path,description,images:[{url:image,alt:`${project.title} case study cover`}]},
  twitter:{card:"summary_large_image",title,description,images:[image]},
 };
}
export default async function ProjectPage({params}) {
 const {slug} = await params;
 if (!Object.hasOwn(cases,slug)) notFound();
 const [CaseStudy] = cases[slug];
 return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111111] overflow-x-hidden">
  <Cursor light/><Navbar/><CaseStudy/><CaseChapterNavigation key={slug}/><Footer/>
 </main>;
}
