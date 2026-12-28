import MotionHeadline from "@/components/MotionHeadline";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Image from "next/image";
import ProjectReveal from "@/components/ProjectReveal";
import {creativeProjects} from "@/data/creativeProjects";
import {getCreativeCover, getCreativeProjectsInEditorialOrder, selectedCreativeSlugs} from "@/data/creativeEditorial";
import styles from "@/components/CreativeEditorial.module.css";

export const metadata = {
  title: "Creative Work",
  description: "Explore original logos, visual identities, property campaigns, illustration and digital product explorations by Chris Cruz.",
  alternates: {canonical:"/creative"},
  openGraph: { title: "Creative Work | Chris Cruz", description: "Original visual identities, campaigns, illustration and digital design.", url: "/creative", images: [{url: getCreativeCover("raices-real-estate")?.src || "/portfolio-media/meta-blueprint-featured.webp", alt: "Raíces Real Estate brand identity"}] },
  twitter: {card: "summary_large_image", title: "Creative Work | Chris Cruz", description: "Original visual identities, campaigns, illustration and digital design.", images: [getCreativeCover("raices-real-estate")?.src || "/portfolio-media/meta-blueprint-featured.webp"]},
};

function ProjectCard({project,index=0,eager=false}) {
  const cover=getCreativeCover(project.slug);
  return <ProjectReveal className="min-w-0" delay={(index % 2) * 65}>
    <Link href={`/creative/${project.slug}`} className={`group block rounded-xl ${styles.projectLink}`}>
      {cover && <div className={`relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E1E6EA] ${project.slug==="raices-real-estate"?"bg-[#021839]":"bg-white"}`}>
        <Image src={cover.src} alt={cover.alt} fill unoptimized loading={eager?"eager":"lazy"} sizes="(max-width: 767px) 95vw, (max-width: 1200px) 48vw, 560px" className={`object-contain ${styles.imageZoom}`}/>
      </div>}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium text-[#536273]">{project.category}</p>
          <h3 className="text-[clamp(1.5rem,2.5vw,2.15rem)] font-semibold leading-tight tracking-[-.045em] motion-safe:transition-colors group-hover:text-[var(--portfolio-action-blue)] group-focus-visible:text-[var(--portfolio-action-blue)]">{project.title}</h3>
        </div>
        <LuArrowRight aria-hidden="true" size={22} className="mt-1 shrink-0 text-[var(--portfolio-action-blue)] transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-reduce:transition-none"/>
      </div>
      <p className="mt-2 max-w-[540px] text-sm leading-relaxed text-[#536273]">{project.intro}</p>
      {project.evidence && <p data-delivery-status className="mt-3 text-xs font-semibold leading-relaxed text-[#536273]">{project.evidence.cardNote}</p>}
    </Link>
  </ProjectReveal>;
}

export default function CreativePage() {
  const ordered = getCreativeProjectsInEditorialOrder(creativeProjects);
  const featured = ordered.filter(project=>selectedCreativeSlugs.includes(project.slug));
  const archive = ordered.filter(project=>!selectedCreativeSlugs.includes(project.slug));
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
      <Cursor light/><Navbar/>
      <div id="portfolio-content-start" tabIndex={-1} className="mx-auto max-w-[1300px] px-7 pb-24 pt-10 md:px-12 lg:px-20 lg:pt-44">
        <header className="border-b border-[#DFE5EB] pb-12 md:pb-16">
          <p className="portfolio-eyebrow mb-5 text-[var(--portfolio-action-blue)]">IDENTITY / CAMPAIGNS / DIGITAL / ILLUSTRATION</p>
          <h1 className="portfolio-page-title max-w-[980px] font-bold leading-[1.05] tracking-[-.055em]"><MotionHeadline text="Designing brands that" accent="tell a story."/></h1>
          <div className="mt-7 max-w-[720px]">
            <p className="max-w-[720px] text-base leading-[1.85] text-[#576775] md:text-lg">A broader look at my creative work—brand identities, lettering, campaigns, graphics and product explorations. Each project opens to original designs, explorations, and clearly labeled concept applications.</p>
            <Link href="/projects" className={`mt-3 inline-flex min-h-11 w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-[.12em] text-[var(--portfolio-action-blue)] hover:underline underline-offset-4 ${styles.textLink}`}>Product case studies <LuArrowRight aria-hidden="true" size={16}/></Link>
          </div>
        </header>
        <section aria-label="Selected creative work" className="pt-12 md:pt-16">
          <h2 className="mb-8 text-[clamp(1.9rem,3.1vw,2.8rem)] font-bold tracking-[-.045em]"><MotionHeadline text="Selected creative work" variant="section" onScroll/></h2>
          <div className="grid grid-cols-1 gap-x-9 gap-y-14 md:grid-cols-2 md:gap-y-16">
            {featured.map((project,index)=><ProjectCard key={project.slug} project={project} index={index} eager={index<2}/>)}
          </div>
        </section>
        <section aria-label="More creative work" className="mt-16 border-t border-[#DFE5EA] pt-10 md:mt-24">
          <h2 className="mb-8 text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-[-.045em]"><MotionHeadline text="More creative work" variant="section" onScroll/></h2>
          <div className="grid grid-cols-1 gap-x-9 gap-y-12 md:grid-cols-2">
            {archive.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}
          </div>
        </section>
        <div className="mt-24 border-t border-[#DFE5EA] pt-10">
          <p className="max-w-[840px] text-sm leading-[1.9] text-[#65717D]">Client work, student projects and independent concepts are labeled throughout the gallery.</p>
          <Link href="/contact" className="group relative mt-8 inline-flex overflow-hidden rounded-full bg-[var(--portfolio-action-blue)] px-7 py-3 text-sm font-semibold !text-white hover:!text-white focus-visible:!text-white"><span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-[#111111] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"/><span className="relative z-10 inline-flex items-center gap-1.5 !text-white">Get in touch <LuArrowRight aria-hidden="true" size={16}/></span></Link>
        </div>
      </div>
      <Footer/>
    </main>
  );
}
