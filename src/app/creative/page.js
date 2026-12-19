import MotionHeadline from "@/components/MotionHeadline";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import CreativeArtwork from "@/components/CreativeArtwork";
import ProjectReveal from "@/components/ProjectReveal";
import {creativeProjects} from "@/data/creativeProjects";
import {creativeMedia, creativeHighlights} from "@/data/creativeMedia";

export const metadata = {
  title: "Creative Work",
  description: "Explore original logos, visual identities, property campaigns, illustration and digital product explorations by Chris Cruz.",
  alternates: {canonical:"/creative"},
};

function ArtworkPreview({project}) {
  const artwork=creativeMedia[project.slug] ?? [];
  const featuredIndex=(creativeHighlights[project.slug] ?? [])[0];
  const featured=artwork.find(piece=>piece.index===featuredIndex) ?? artwork[0];
  if(!featured)return null;
  return <CreativeArtwork glare media={featured} aspect="wide" whiteBackground={project.slug!=="raices-real-estate"} darkBackground={project.slug==="raices-real-estate"} coverInset={project.slug==="elite-barbershop"}/>;
}

function FeaturedProject({project}) {
  return (
    <ProjectReveal className="grid gap-9 border-b border-[#DFE5EA] py-14 lg:grid-cols-[minmax(240px,.52fr)_minmax(0,1fr)] lg:gap-16 lg:py-20">
      <div className="lg:pt-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.15em] text-[#0072FF]">{project.category}</p>
        <h2 className="max-w-[520px] text-[clamp(2.45rem,4.7vw,4.8rem)] font-bold leading-[1.05] tracking-[-.055em]">{project.title}</h2>
        <p className="mt-6 max-w-[450px] text-base leading-[1.8] text-[#576775]">{project.intro}</p>
        <p className="mt-6 text-[11px] font-medium uppercase leading-6 tracking-[.12em] text-[#8995A0]">{project.tags.join("  /  ")}</p>
        <Link href={`/creative/${project.slug}`} className="mt-8 inline-flex border-b border-[#111] pb-2 text-sm font-semibold transition-colors hover:border-[#0072FF] hover:text-[#0072FF]">Explore project ↗</Link>
      </div>
      <Link href={`/creative/${project.slug}`} aria-label={`Explore all ${project.title} visual work`} className="block transition-transform duration-300 hover:-translate-y-1">
        <ArtworkPreview project={project}/>
      </Link>
    </ProjectReveal>
  );
}
function ProjectCard({project,index=0}) {
  return (
    <ProjectReveal className="group min-w-0" delay={(index % 3) * 65}>
      <Link href={`/creative/${project.slug}`} className="block">
        <ArtworkPreview project={project}/>
        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#0072FF]">{project.category}</p>
            <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] font-semibold leading-[1.16] tracking-[-.04em] transition-colors group-hover:text-[#4B5563]">{project.title}</h3>
          </div>
          <span className="pt-2 text-[#0072FF]" aria-hidden="true">↗</span>
        </div>
        <p className="mt-3 text-sm leading-[1.8] text-[#596875]">{project.intro}</p>
        <p className="mt-3 text-xs font-medium text-[#8B98A2]">{(creativeMedia[project.slug]??[]).length} artwork images & concept applications</p>
      </Link>
    </ProjectReveal>
  );
}

export default function CreativePage() {
  const featured = ["raices-real-estate","elite-barbershop","pekaboo","the-mexican-museum"].map(slug=>creativeProjects.find(project=>project.slug===slug)).filter(Boolean);
  const archive = creativeProjects.filter(project=>!featured.includes(project));
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
      <Cursor light/><Navbar/>
      <div className="mx-auto max-w-[1300px] px-7 pb-24 pt-10 md:px-12 lg:px-20 lg:pt-44">
        <header className="border-b border-[#DFE5EB] pb-12 md:pb-16">
          <p className="portfolio-eyebrow mb-5 text-[#0072FF]">IDENTITY / CAMPAIGNS / DIGITAL / ILLUSTRATION</p>
          <h1 className="portfolio-page-title max-w-[980px] font-bold leading-[1.05] tracking-[-.055em]"><MotionHeadline text="Designing brands that" accent="tell a story."/></h1>
          <div className="mt-7 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[720px] text-base leading-[1.85] text-[#576775] md:text-lg">A broader look at my creative work—brand identities, lettering, campaigns, graphics and product explorations. Each project opens to original designs, explorations, and clearly labeled concept applications.</p>
            <Link href="/projects" className="shrink-0 text-xs font-semibold uppercase tracking-[.12em] text-[#0072FF] hover:underline underline-offset-4">Product case studies ↗</Link>
          </div>
        </header>
        <section aria-label="Featured creative work">
          {featured.slice(0,2).map(project=><FeaturedProject key={project.slug} project={project}/>)}
        </section>
        <section aria-label="Additional creative projects" className="pt-14 md:pt-20">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(1.9rem,3.1vw,2.8rem)] font-bold tracking-[-.045em]"><MotionHeadline text="Selected identity studies" variant="section" onScroll/></h2>
          </div>
          <div className="grid grid-cols-1 gap-x-7 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
            {featured.slice(2).map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}
          </div>
        </section>
        <details className="mt-14 border-t border-[#DFE5EA] pt-6">
          <summary className="w-fit cursor-pointer text-base font-semibold text-[#005FCC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">More creative projects ({archive.length})</summary>
          <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {archive.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}
          </div>
        </details>
        <div className="mt-24 border-t border-[#DFE5EA] pt-10">
          <p className="max-w-[840px] text-sm leading-[1.9] text-[#65717D]">Original project artwork is shown at its available source resolution. Concepts and unproduced applications are explicitly labeled on the individual project pages. Client assignments are distinguished from academic and independent explorations.</p>
          <Link href="/contact" className="group relative mt-8 inline-flex overflow-hidden rounded-full bg-[#0072FF] px-7 py-3 text-sm font-semibold !text-white hover:!text-white focus-visible:!text-white"><span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-[#111111] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"/><span className="relative z-10 !text-white">Get in touch ↗</span></Link>
        </div>
      </div>
      <Footer/>
    </main>
  );
}
