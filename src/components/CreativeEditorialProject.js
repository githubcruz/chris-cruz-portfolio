import Image from "next/image";
import Link from "next/link";
import MotionHeadline from "@/components/MotionHeadline";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import { editorialProjects, getEditorialArtwork, getCreativeCover } from "@/data/creativeEditorial";
import { creativeMedia } from "@/data/creativeMedia";

export function ArtworkCredit({ media }) {
  return media.type === "Conceptual application" ? "Concept mockup" : media.type === "Independent redesign" ? "Independent redesign" : "Original artwork";
}

function EditorialArtwork({ media, hero=false, pair=false, tall=false, priority=false, navy=false }) {
  if (!media) return null;
  const natural = !hero && !pair && media.width && media.height;
  const portrait = media.width && media.height && media.height >= media.width;
  const nativeLink = media.src.includes("/cleaned/") ? media.src.replace("/cleaned/","/work/") : media.src;
  return <figure className={`min-w-0 ${!hero && !pair && portrait ? "mx-auto w-full max-w-[700px]" : !hero && !pair && !media.width ? "mx-auto w-full max-w-[900px]" : ""}`}>
    <a href={nativeLink} target="_blank" rel="noopener noreferrer"
       aria-label={`View full-size image: ${media.alt}`}
       className={`group relative block overflow-hidden rounded-xl border border-[#E4E7EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072FF] ${navy ? "bg-[#021839]" : "bg-white"} ${natural ? "" : hero ? (portrait ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3] sm:aspect-[16/10]") : tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
      {natural
        ? <Image src={media.src} alt={media.alt} width={media.width} height={media.height} unoptimized priority={priority} className="block h-auto w-full"/>
        : <Image src={media.src} alt={media.alt} fill unoptimized priority={priority} sizes={hero ? "(max-width: 767px) 95vw, 1140px" : "(max-width: 767px) 95vw, 560px"} className="object-contain"/>}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#E3E7EB] bg-white/95 px-3 py-1.5 text-xs text-[#344454] shadow-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">View full size ↗</span>
    </a>
    <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-[#526271]">
      <span className="font-semibold text-[#253442]">{media.alt}</span><span><ArtworkCredit media={media}/></span>
    </figcaption>
  </figure>;
}

function GalleryRow({slug,indices}) {
  const items = indices.map(index=>getEditorialArtwork(slug,index)).filter(Boolean);
  if (!items.length) return null;
  const pair = items.length > 1;
  const tall = items.every(item=>item.width && item.height && item.height > item.width);
  return <div className={pair ? "grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8" : ""}>
    {items.map(media=><EditorialArtwork key={media.index} media={media} pair={pair} tall={tall} navy={slug==="raices-real-estate"&&media.index===14}/>)}
  </div>;
}

function Palette({colors}) {
  return <div className="mt-8">
    <h3 className="mb-3 text-sm font-semibold text-[#283745]">Brand palette</h3>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {colors.map(([name,hex])=><div key={hex}>
        <div className="h-20 rounded-lg border border-black/10 sm:h-28" style={{backgroundColor:hex}}/>
        <p className="mt-2 text-sm font-semibold text-[#283745]">{name}</p><p className="text-xs text-[#627384]">{hex}</p>
      </div>)}
    </div>
  </div>;
}

function RaicesWebsite({project}) {
  return <section className="border-t border-[#E1E6EA] pt-12 md:pt-16" aria-labelledby="raices-digital">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><h2 id="raices-digital" className="portfolio-section-heading font-bold tracking-tight"><MotionHeadline text="From identity to website." variant="section" onScroll/></h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#536273]">I designed and developed the brand website, extending the navy-and-gold identity into listings, agent storytelling and ways for clients to connect.</p></div>
      {project.external && <a href={project.external.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">Visit live website ↗</a>}
    </div>
    <div className="grid gap-7 md:grid-cols-2">
      <figure><a href="/creative-media/portfolio/raices-website-homepage-preview.jpg" target="_blank" rel="noopener noreferrer" className="flex justify-center rounded-xl border border-[#E4E7EB] bg-[#F7F5EF] p-4 md:p-6"><Image src="/creative-media/portfolio/raices-website-homepage-preview.jpg" alt="Actual Raíces website homepage" width={404} height={742} unoptimized className="h-auto w-full max-w-[404px] object-contain"/></a><figcaption className="mt-3 text-xs text-[#536273]">Homepage · Original website capture</figcaption></figure>
      <figure><div tabIndex={0} aria-label="Scroll through the original Raíces website capture" className="h-[500px] overflow-y-auto overscroll-contain rounded-xl border border-[#E4E7EB] bg-[#F7F5EF] p-4 focus-visible:outline-2 focus-visible:outline-[#0072FF] md:h-[650px] md:p-6"><Image src="/creative-media/portfolio/raices-website-full.jpg" alt="Full-page Raíces website capture" width={404} height={2048} unoptimized className="mx-auto h-auto w-full max-w-[404px]"/></div><figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#536273]"><span>Full website · Scroll to explore</span><a href="/creative-media/portfolio/raices-website-full.jpg" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--portfolio-action-blue)] hover:underline">Open original ↗</a></figcaption></figure>
    </div>
  </section>;
}

export default function CreativeEditorialProject({project,next}) {
  const slug=project.slug;
  const layout=editorialProjects[slug];
  const cover=getCreativeCover(slug);
  const shown=new Set([layout.cover,...layout.groups.flatMap(group=>group.rows.flat()),...(layout.exclude??[])]);
  const archive=(creativeMedia[slug]??[]).filter(media=>!shown.has(media.index)).map(media=>getEditorialArtwork(slug,media.index));
  return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
    <Cursor light/><Navbar/>
    <article id="portfolio-content-start" tabIndex={-1} className="mx-auto max-w-[1340px] px-6 pb-24 pt-10 md:px-12 lg:px-20 lg:pt-40">
      <Link href="/creative" className="text-xs font-semibold uppercase tracking-[.14em] text-[#0072FF] hover:underline underline-offset-4">← Creative work</Link>
      <header className="mt-6 lg:mt-10">
        <p className="portfolio-eyebrow mb-4 text-[#0072FF]">{project.category}</p>
        <h1 className="portfolio-page-title font-bold tracking-[-.055em]"><MotionHeadline text={project.title} variant="caseStudy"/></h1>
        <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)] md:items-end">
          <p className="max-w-2xl text-[clamp(1rem,2vw,1.2rem)] leading-[1.7] text-[#536273]">{project.intro}</p>
          <div className="border-l border-[#E0E5EA] pl-5 text-sm leading-relaxed text-[#536273]"><p className="font-semibold text-[#253442]">Project scope</p><p className="mt-1">{project.role}</p><p className="mt-2 text-xs">{project.status}</p>{project.external && !layout.website && <a href={project.external.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-[var(--portfolio-action-blue)] hover:underline">{project.external.title} ↗</a>}</div>
        </div>
      </header>
      <div className="mt-9 md:mt-12">
        <EditorialArtwork media={cover} hero priority navy={slug==="raices-real-estate"}/>
      </div>
      <section className="mt-10 grid gap-6 border-y border-[#E1E6EA] py-9 md:grid-cols-[.8fr_1.2fr] md:items-start md:gap-12 md:py-12" aria-labelledby="design-direction">
        <h2 id="design-direction" className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-[-.04em]"><MotionHeadline text={layout.heading} variant="section" onScroll/></h2>
        <div className="space-y-3 text-sm leading-[1.8] text-[#536273] md:text-base"><p>{project.concept?.brief??project.details[0]}</p><p>{project.concept?.solution??project.details[1]}</p></div>
      </section>
      <div className="space-y-14 pt-12 md:space-y-20 md:pt-16">
      {layout.groups.map((group,i)=><section key={group.title} aria-labelledby={"editorial-group-"+i} className={i===0?"":"border-t border-[#E1E6EA] pt-12 md:pt-16"}>
        <h2 id={"editorial-group-"+i} className="portfolio-section-heading mb-7 font-bold tracking-tight"><MotionHeadline text={group.title} variant="section" onScroll/></h2>
        <div className="space-y-9 md:space-y-12">{group.rows.map((indices,row)=><GalleryRow key={row} slug={slug} indices={indices}/>)}</div>
        {i===0 && layout.palette && <Palette colors={layout.palette}/>}
        {slug==="pekaboo" && i===0 && <p className="mt-5 text-sm text-[#536273]">The original wordmark uses Broadacre; the supplied artwork preserves its exact letterforms.</p>}
      </section>)}
      {layout.website && <RaicesWebsite project={project}/>}
      {!!archive.length && <details className="border-y border-[#E1E6EA] py-7">
        <summary className="cursor-pointer text-base font-semibold text-[var(--portfolio-action-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">{layout.archiveTitle} ({archive.length})</summary>
        <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{archive.map(media=><EditorialArtwork key={media.index} media={media} pair/>)}</div>
      </details>}
      </div>
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-[#536273]">{project.details[2]}</p>
      <nav aria-label="Creative project navigation" className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#E1E6EA] pt-7">
        <Link href="/creative" className="text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">← All creative projects</Link>
        <Link href={"/creative/"+next.slug} className="text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline">Next project: {next.title} <span aria-hidden="true">→</span></Link>
      </nav>
    </article>
    <Footer/>
  </main>;
}
