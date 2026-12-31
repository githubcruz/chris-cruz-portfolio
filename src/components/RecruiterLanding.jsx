import Image from "next/image";
import Link from "next/link";
import MotionHeadline from "@/components/MotionHeadline";
import { LuArrowRight, LuArrowDown, LuDownload } from "react-icons/lu";
import Navbar from "./Navbar";
import Cursor from "./Cursor";
import Footer from "./Footer";
import { creativeProjects } from "@/data/creativeProjects";
import { getCreativeCover, selectedCreativeSlugs } from "@/data/creativeEditorial";
import { labExperiments } from "@/data/labExperiments";

const blueprint = {
  title: "Meta Blueprint",
  href: "/projects/meta-blueprint",
  status: "Published work · Meta",
  image: "/portfolio-media/meta-blueprint-gallery.webp",
  alt: "Collection of original Meta Blueprint course visuals and product illustrations",
};

const modes = {
  visual: {
    role: "Senior Visual Designer",
    headline: "Making complex ideas",
    accent: "visually clear.",
    description: "I design visual systems, brand identities, digital experiences and motion that make complex ideas easier to understand. At Meta Blueprint, I helped bring a consistent visual language to published learning experiences for global audiences.",
    resume: "Chris_Cruz_Visual_Designer_ATS.pdf",
    otherHref: "/product-design",
    otherLabel: "Explore product design",
    feature: {...blueprint, description:"Visual systems, brand-in-product design, illustration, motion and responsive layouts built for reusable, localized learning experiences."},
    workHeading: "Selected brand & visual work",
    moreHref: "/creative",
    moreLabel: "All creative work",
    labIntro: "Independent experiments in AI-assisted visual design, typography in motion, expressive texture and adaptable compositions.",
  },
  product: {
    role: "Senior Product Designer",
    headline: "Making complex experiences",
    accent: "easier to use.",
    description: "I combine product thinking, visual design and front-end implementation to simplify digital experiences. My work spans reusable Figma systems, published responsive learning experiences, interaction concepts and collaborative UX research.",
    resume: "Chris_Cruz_Product_Designer_ATS.pdf",
    otherHref: "/visual-design",
    otherLabel: "Explore visual design",
    feature: {...blueprint, description:"Reusable Figma components, responsive HTML/CSS and interactive learning patterns that brought complex advertising workflows into published experiences."},
    workHeading: "Selected product case studies",
    moreHref: "/projects",
    moreLabel: "Explore all work",
    labIntro: "Independent AI-assisted product concepts and interactive studies of responsive components, motion and accessibility.",
  },
};

const productProjects = [
  {title:"Dibs", href:"/lab/dibs-marketplace", status:"Independent interactive prototype · Unshipped", image:"/portfolio-media/dibs/high-fidelity/explore_marketplace_desktop.webp", alt:"Original Dibs marketplace desktop design", description:"An end-to-end design exploration and guest-first interactive prototype for browsing, listing and arranging pickup. Usability research is the next step."},
  {title:"SafeShare", href:"/projects/meta-image-privacy", status:"Internal hackathon · Unshipped concept", image:"/portfolio-media/safeshare-mobile-poster.webp", alt:"SafeShare mobile privacy interaction concepts", description:"Privacy controls, interaction flows and a concept video exploring safer family-photo sharing."},
  {title:"BART Fare Gates", href:"/projects/bart-fare-gates", status:"Academic research · Transit concept", image:"/portfolio-media/bart-final-recreated.webp", alt:"Recreated visual of the 2019 student fare-gate proposal", description:"Collaborative rider research and physical prototype testing to explore fare-gate security and the passenger experience."},
];

function creativeCardData(slug) {
  const project = creativeProjects.find(item => item.slug === slug);
  const cover = getCreativeCover(slug);
  if (!project || !cover) return null;
  return {title:project.title, href:"/creative/"+slug, status:project.status, image:cover.src, alt:cover.alt, description:project.intro, navy:slug==="raices-real-estate"};
}

function WorkCard({project, featured=false}) {
  return (
    <article className={`group relative grid min-w-0 overflow-hidden rounded-2xl border border-[#DFE5EB] bg-white transition-colors hover:border-[#95BDE9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--portfolio-action-blue)] ${featured?"lg:grid-cols-[1.25fr_1fr]":""}`}>
      <div className={`relative overflow-hidden ${featured?"aspect-[16/10] lg:aspect-auto lg:min-h-[300px]":"aspect-[4/3]"} ${project.navy?"bg-[#021839]":"bg-[#F7F8FA]"}`}>
        <Image src={project.image} alt={project.alt} fill priority={featured} sizes={featured?"(max-width: 1023px) 92vw, 55vw":"(max-width: 767px) 92vw, 46vw"} className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025] motion-reduce:transition-none"/>
      </div>
      <div className={`flex min-w-0 flex-col items-start justify-center gap-3 p-5 sm:p-7 ${featured?"lg:p-8":""}`}>
        <p className="text-xs font-semibold uppercase tracking-[.075em] text-[var(--portfolio-action-blue)]">{project.status}</p>
        <h3 className="text-[clamp(1.5rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-.045em] text-[#17212B]"><Link href={project.href} aria-label={`View ${project.title} ${project.href.startsWith("/creative")?"project":"case study"}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-[var(--portfolio-action-blue)]">{project.title}</Link></h3>
        <p className="text-sm leading-[1.75] text-[#465568] sm:text-base">{project.description}</p>
        <span aria-hidden="true" className="mt-1 inline-flex items-center gap-2 rounded-full border border-[#C3D5EA] px-4 py-2.5 text-sm font-semibold text-[var(--portfolio-action-blue)] group-hover:border-[var(--portfolio-action-blue)]">View {project.href.startsWith("/creative")?"project":"case study"} <LuArrowRight aria-hidden="true" size={17}/></span>
      </div>
    </article>
  );
}

export default function RecruiterLanding({mode}) {
  const config = modes[mode];
  const selected = mode === "visual" ? selectedCreativeSlugs.map(creativeCardData).filter(Boolean) : productProjects;
  const experiments = (mode === "visual" ? ["dibs-marketplace","type-in-motion","dot-field","binary-signal"] : ["responsive-patterns","type-in-motion"]).map(slug=>labExperiments.find(item=>item.slug===slug)).filter(Boolean);
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
      <Cursor light/><Navbar/>
      <div id="portfolio-content-start" tabIndex={-1} className="mx-auto max-w-[1300px] px-6 pb-24 pt-10 sm:px-7 md:px-12 lg:px-20 lg:pt-32">
        <header className="max-w-[850px] pb-12 md:pb-16">
          <p className="mb-5 text-sm font-semibold text-[#465568]">Chris Cruz <span aria-hidden="true">·</span> <span className="text-[#17212B]">{config.role}</span></p>
          <h1 className="portfolio-page-title"><MotionHeadline text={config.headline} accent={config.accent}/></h1>
          <p className="mt-6 max-w-[64ch] text-base leading-[1.75] text-[#465568] md:text-lg">{config.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#recruiter-work" className="portfolio-action portfolio-action--primary">View selected work <LuArrowDown aria-hidden="true" size={17}/></a>
            <a href={"/"+config.resume} download className="portfolio-action portfolio-action--secondary">Download résumé <LuDownload aria-hidden="true" size={17}/></a>
          </div>
          <Link href={config.otherHref} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">{config.otherLabel} <LuArrowRight aria-hidden="true" size={16}/></Link>
        </header>
        <section id="recruiter-work" className="scroll-mt-8 border-t border-[#DFE5EB] pt-9 md:pt-12" aria-labelledby="featured-recruiter">
          <h2 id="featured-recruiter" className="mb-5 portfolio-section-heading">Featured professional work<span className="text-[#0072FF]">.</span></h2>
          <WorkCard project={config.feature} featured/>
          <div className="mt-10 grid grid-cols-3 divide-x divide-[#DFE5EB] rounded-xl border border-[#DFE5EB] bg-white py-4 md:py-6" role="group" aria-label="Meta Blueprint project scale">
            {[["60+","Courses contributed to"],["16","Courses in the team redesign"],["20+","Languages supported"]].map(([value,label])=>(
              <div key={label} className="min-w-0 px-2 text-center sm:px-4">
                <p className="text-[clamp(1.5rem,4vw,2.7rem)] font-bold tracking-tight text-[#17212B]">{value}</p>
                <p className="mt-1 text-xs leading-snug text-[#465568] sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-16 border-t border-[#DFE5EB] pt-10 md:mt-20" aria-labelledby="selected-recruiter">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="selected-recruiter" className="portfolio-section-heading">{config.workHeading}<span className="text-[#0072FF]">.</span></h2>
            <Link href={config.moreHref} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">{config.moreLabel} <LuArrowRight aria-hidden="true" size={17}/></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">{selected.map(project=><WorkCard key={project.href} project={project}/>)}</div>
        </section>
        <section className="mt-16 border-t border-[#DFE5EB] pt-10 md:mt-20" aria-labelledby="recruiter-lab">
          <h2 id="recruiter-lab" className="portfolio-section-heading">Experiments in the Lab<span className="text-[#0072FF]">.</span></h2>
          <p className="mt-3 max-w-[64ch] leading-relaxed text-[#465568]">{config.labIntro}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {experiments.map(experiment=><Link key={experiment.slug} href={"/lab/"+experiment.slug} className="flex items-center justify-between gap-4 rounded-xl border border-[#DFE5EB] bg-white p-5 hover:border-[#95BDE9]"><span><span className="block text-xs font-semibold text-[#536273]">{experiment.category}</span><span className="mt-1 block font-semibold text-[#17212B]">{experiment.title}</span></span><LuArrowRight aria-hidden="true" className="shrink-0 text-[var(--portfolio-action-blue)]" size={19}/></Link>)}
          </div>
          <Link href="/lab" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">Explore all experiments <LuArrowRight aria-hidden="true" size={16}/></Link>
        </section>
        <section className="mt-16 border-t border-[#DFE5EB] pt-10 md:mt-20" aria-labelledby="recruiter-contact">
          <h2 id="recruiter-contact" className="portfolio-section-heading">Let’s connect<span className="text-[#0072FF]">.</span></h2>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-[#465568]">Based in the San Francisco Bay Area. I’m open to remote and Bay Area hybrid opportunities across design and creative technology.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact" className="portfolio-action portfolio-action--primary">Get in touch <LuArrowRight aria-hidden="true" size={17}/></Link><Link href="/about" className="portfolio-action portfolio-action--secondary">About me <LuArrowRight aria-hidden="true" size={17}/></Link></div>
        </section>
      </div>
      <Footer/>
    </main>
  );
}

