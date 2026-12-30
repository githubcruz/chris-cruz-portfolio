import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import MotionHeadline from "@/components/MotionHeadline";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import { editorialProjects, getEditorialArtwork, getCreativeCover } from "@/data/creativeEditorial";
import { creativeMedia } from "@/data/creativeMedia";
import styles from "./CreativeEditorial.module.css";

export function ArtworkCredit({ media }) {
  return media.type === "Conceptual application" ? "Concept mockup" : media.type === "Independent redesign" ? "Independent redesign" : "Original artwork";
}

// These views select existing mockup panels without changing the source art or its full-size link.
function ArtworkPanel({media,panel}) {
  const [x,y,w,h]=panel.crop;
  return <div data-artwork-panel={panel.label} className="relative w-full overflow-hidden rounded-md bg-white" style={{aspectRatio:`${w} / ${h}`}}>
    <Image src={media.src} alt={panel.label} width={media.width} height={media.height} unoptimized loading="lazy"
      className="absolute max-w-none"
      style={{width:`${media.width/w*100}%`,height:`${media.height/h*100}%`,left:`${-x/w*100}%`,top:`${-y/h*100}%`}}/>
  </div>;
}

function ArtworkPanels({media,panels}) {
  if(panels.length===1) return <div className="absolute inset-0 flex items-center"><ArtworkPanel media={media} panel={panels[0]}/></div>;
  if(panels.length<=3) return <div className={`grid items-start gap-4 p-3 sm:p-4 ${panels.length===3?"md:grid-cols-3":"sm:grid-cols-2"}`}>
    {panels.map(panel=><div key={panel.label} className="mx-auto w-full max-w-[320px] min-w-0">
      <ArtworkPanel media={media} panel={panel}/>
      <p className="mt-2 text-xs font-semibold leading-relaxed text-[#253442]">{panel.label}</p>
    </div>)}
  </div>;
  return <div className="space-y-2 p-2 sm:space-y-3 sm:p-3">
    <div className="grid items-start gap-2 sm:grid-cols-[1.12fr_1fr] sm:gap-3">
      <ArtworkPanel media={media} panel={panels[0]}/>
      <div className="grid gap-2 sm:gap-3">{panels.slice(1,3).map(panel=><ArtworkPanel key={panel.label} media={media} panel={panel}/>)}</div>
    </div>
    <div className="grid grid-cols-2 items-start gap-2 md:grid-cols-4 sm:gap-3">
      {panels.slice(3).map(panel=><ArtworkPanel key={panel.label} media={media} panel={panel}/>)}
    </div>
  </div>;
}

function EditorialArtwork({ media, hero=false, pair=false, tall=false, priority=false, navy=false, inset=false, summary, captionTitle, panels, compact=false }) {
  if (!media) return null;
  const natural = !hero && !pair && media.width && media.height;
  const singleNativePanel = panels?.length===1 && !pair;
  const portrait = media.width && media.height && media.height >= media.width;
  // Crop panels still load the complete original for accurate editorial details.
  const imageSizes = hero ? (navy ? "(max-width: 1099px) 90vw, (max-width: 1440px) 40vw, 560px" : "(max-width: 1023px) 90vw, (max-width: 1440px) 76vw, 1140px") : navy ? "220px" : pair ? "(max-width: 767px) 90vw, (max-width: 1099px) 44vw, 420px" : compact ? "(max-width: 639px) 90vw, 560px" : portrait ? "(max-width: 767px) 90vw, 700px" : "(max-width: 1023px) 90vw, (max-width: 1440px) 76vw, 1140px";
  const nativeLink = media.src.includes("/cleaned/") ? media.src.replace("/cleaned/","/work/") : media.src;
  return <figure className={`min-w-0 ${compact ? "mx-auto w-full max-w-[560px]" : panels?.length===3 ? "mx-auto w-full max-w-[900px]" : !hero && !pair && portrait ? "mx-auto w-full max-w-[700px]" : !hero && !pair && !media.width ? "mx-auto w-full max-w-[900px]" : ""}`}>
    <a href={nativeLink} target="_blank" rel="noopener noreferrer"
       aria-label={`View full-size image: ${media.alt}`}
       style={singleNativePanel ? {aspectRatio:`${panels[0].crop[2]} / ${panels[0].crop[3]}`} : undefined}
       className={`group relative block overflow-hidden rounded-xl border border-[#E4E7EB] ${styles.artworkLink} ${navy ? "bg-[#021839]" : "bg-white"} ${panels?.length>1 || singleNativePanel || (natural && !panels) ? "" : hero ? (portrait ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3] sm:aspect-[16/10]") : tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
      {panels?.length
        ? <ArtworkPanels media={media} panels={panels}/>
        : natural
        ? <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={imageSizes} priority={priority} loading={priority?undefined:"lazy"} className={`block h-auto w-full ${styles.imageZoom}`}/>
        : <Image src={media.src} alt={media.alt} fill priority={priority} loading={priority?undefined:"lazy"} sizes={imageSizes} className={`object-contain ${inset ? "p-6 sm:p-8 lg:p-10" : ""} ${styles.imageZoom}`}/>}
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#E3E7EB] bg-white/95 px-3 py-1.5 text-xs text-[var(--portfolio-action-blue)] shadow-sm ${styles.affordance}`}>View full size ↗</span>
    </a>
    <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-[#526271]">
      <span className="font-semibold text-[#253442]">{captionTitle??media.alt}</span><span><ArtworkCredit media={media}/></span>
      {summary && <p className="basis-full text-sm leading-relaxed text-[#536273]">{summary}</p>}
    </figcaption>
  </figure>;
}

function GalleryRow({slug,indices}) {
  const items = indices.map(index=>getEditorialArtwork(slug,index)).filter(Boolean);
  if (!items.length) return null;
  const pair = items.length > 1;
  const tall = items.every(item=>item.width && item.height && item.height > item.width);
  const raicesHighlights = slug==="raices-real-estate" && items.length===3;
  return <div className={raicesHighlights ? "mx-auto grid max-w-[440px] gap-8 min-[1100px]:max-w-none min-[1100px]:grid-cols-3 min-[1100px]:gap-6" : pair ? "grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8" : ""}>
    {items.map(media=><EditorialArtwork key={media.index} media={media} pair={pair} tall={tall||raicesHighlights} navy={slug==="raices-real-estate"&&media.index===14} inset={slug==="elite-barbershop"&&media.index===1} summary={editorialProjects[slug]?.captions?.[media.index]} captionTitle={editorialProjects[slug]?.captionTitles?.[media.index]} panels={editorialProjects[slug]?.panels?.[media.index]} compact={editorialProjects[slug]?.compact?.includes(media.index)}/>)}
  </div>;
}

function ArtworkReference({slug,reference}) {
  const media=getEditorialArtwork(slug,reference.index);
  if(!media)return null;
  const href=media.src.includes("/cleaned/")?media.src.replace("/cleaned/","/work/"):media.src;
  return <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#536273]">
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>{reference.label} ↗</a>
    <span className="text-xs"><ArtworkCredit media={media}/></span>
  </div>;
}

function Palette({colors,compact=false,wide=false}) {
  return <div className={compact ? "" : "mt-8"}>
    {compact ? <h4 className="mb-3 text-sm font-semibold text-[#283745]">Brand palette</h4> : <h3 className="mb-3 text-sm font-semibold text-[#283745]">Brand palette</h3>}
    <div className={`grid grid-cols-2 gap-3 ${wide ? (colors.length===7 ? "sm:grid-cols-4 lg:grid-cols-7" : "sm:grid-cols-3 md:grid-cols-5") : compact ? "xl:grid-cols-4" : "sm:grid-cols-4"}`}>
      {colors.map(([name,hex])=><div key={hex}>
        <div data-palette-swatch={hex} className={`${compact ? "h-16 sm:h-20" : "h-20 sm:h-28"} rounded-lg border ${hex.toUpperCase()==="#FFFFFF" ? "border-[#7A8694]" : "border-black/10"}`} style={{backgroundColor:hex}}/>
        <p className="mt-2 text-sm font-semibold text-[#283745]">{name}</p><p className="text-xs text-[#536273]">{hex}</p>
      </div>)}
    </div>
  </div>;
}

function BrandSystem({system}) {
  if(system.guidance) return <div className="mt-8 border-t border-[#E1E6EA] pt-6">
    <h3 className="mb-5 text-base font-semibold text-[#253442]">{system.heading}</h3>
    <Palette colors={system.colors} compact wide/>
    <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-10">
      {system.guidance.map(item=><div key={item.title} className="min-w-0">
        <h4 className="text-sm font-semibold text-[#283745]">{item.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#536273]">{item.body}</p>
      </div>)}
    </div>
    <p className="mt-4 max-w-3xl text-xs leading-relaxed text-[#536273]">{system.note}</p>
  </div>;
  return <div className="mt-8 border-t border-[#E1E6EA] pt-6">
    <h3 className="mb-5 text-base font-semibold text-[#253442]">Color palette &amp; typography</h3>
    <div className="grid items-start gap-6 md:grid-cols-2 md:gap-10">
      <Palette colors={system.colors} compact/>
      <div className="min-w-0">
        <h4 className="mb-3 text-sm font-semibold text-[#283745]">Typography direction</h4>
        <div className="rounded-lg border border-[#E1E6EA] bg-white px-4 py-3 sm:px-5">
          <p className="text-xs text-[#536273]">Display · Bold uppercase sans-serif</p>
          <p className="mt-1 text-xl font-bold uppercase leading-tight tracking-tight text-[#024100] sm:text-2xl">{system.display}</p>
          <p className="mt-4 text-xs text-[#536273]">Supporting · Clear sans-serif</p>
          <p className="mt-1 text-base leading-relaxed text-[#024100]">{system.supporting}</p>
        </div>
      </div>
    </div>
    <p className="mt-4 max-w-3xl text-xs leading-relaxed text-[#536273]">{system.note}</p>
  </div>;
}

function IllustratedIdentity({slug,group}) {
  return <div className="space-y-9 md:space-y-12">
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-10">
      <div className="mx-auto w-full max-w-[360px]"><GalleryRow slug={slug} indices={group.rows[0]}/></div>
      {group.notesHeading
        ? <div className="min-w-0 text-sm leading-[1.7] text-[#536273]">
          <h4 className="mb-3 text-base font-semibold text-[#253442]">{group.notesHeading}</h4>
          <dl className="divide-y divide-[#E1E6EA]">
            {group.notes.map(note=><div key={note.title} className="py-2.5 lg:grid lg:grid-cols-[minmax(0,110px)_1fr] lg:gap-3">
              <dt className="font-semibold text-[#253442]">{note.title}</dt>
              <dd>{note.body}</dd>
            </div>)}
          </dl>
        </div>
        : <div className="space-y-5 text-sm leading-[1.7] text-[#536273]">
          {group.notes.map((note,i)=><div key={note.title} className={i?"border-t border-[#E1E6EA] pt-4":""}>
            <h4 className="font-semibold text-[#253442]">{note.title}</h4>
            <p className="mt-1">{note.body}</p>
          </div>)}
        </div>}
    </div>
    {group.rows.slice(1).map((indices,row)=><GalleryRow key={row} slug={slug} indices={indices}/>)}
  </div>;
}

function RaicesBrandSystem({slug,group}) {
  const shield=getEditorialArtwork(slug,group.rows[0][0]);
  return <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-10">
    <div className="w-full max-w-[220px]"><EditorialArtwork media={shield} navy/></div>
    <div className="space-y-5 text-sm leading-[1.7] text-[#536273]">
      <div>
        <h4 className="font-semibold text-[#253442]">Full wordmark &amp; standalone shield</h4>
        <p className="mt-1">The full lockup introduces the brand name where there is room to read it. The standalone R and roots shield gives smaller listing graphics and social posts a recognizable brand signature without needing the complete wordmark.</p>
      </div>
      <div className="border-t border-[#E1E6EA] pt-4">
        <h4 className="font-semibold text-[#253442]">A consistent color language</h4>
        <p className="mt-1">Navy anchors the identity across light and dark applications. White separates listing details from photography, while gold draws attention to selected headlines and brand details.</p>
      </div>
      <div className="border-t border-[#E1E6EA] pt-4">
        <h4 className="font-semibold text-[#253442]">Typography in the original artwork</h4>
        <p className="mt-1"><strong className="font-semibold text-[#253442]">Display serif:</strong> the wordmark and campaign headlines convey a classic, established character.</p>
        <p className="mt-2"><strong className="font-semibold text-[#253442]">Sans-serif:</strong> spaced uppercase supporting labels and listing details create contrast and readable hierarchy.</p>
      </div>
    </div>
  </div>;
}

function RaicesOpeningWebsite() {
  return <figure className="min-w-0" data-raices-homepage>
    <a href="/creative-media/portfolio/raices-website-homepage-preview.jpg" target="_blank" rel="noopener noreferrer" aria-label="View full-size image: Actual Raíces website homepage" className={`group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-[#E4E7EB] bg-[#F7F5EF] p-3 sm:p-4 ${styles.artworkLink}`}>
      <Image src="/creative-media/portfolio/raices-website-homepage-preview.jpg" alt="Actual Raíces website homepage" width={2048} height={1138} sizes="(max-width: 1099px) 90vw, (max-width: 1440px) 46vw, 640px" priority className={`block h-auto w-full object-contain ${styles.imageZoom}`}/>
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#E3E7EB] bg-white/95 px-3 py-1.5 text-xs text-[var(--portfolio-action-blue)] shadow-sm ${styles.affordance}`}>View full size ↗</span>
    </a>
    <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-[#536273]"><span className="font-semibold text-[#253442]">Delivered website homepage</span><span>Original website capture</span></figcaption>
  </figure>;
}

function RaicesWebsite({project}) {
  return <section className="border-t border-[#E1E6EA] pt-12 md:pt-16" aria-labelledby="raices-digital">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><h3 id="raices-digital" className="portfolio-section-heading scroll-mt-32 font-bold tracking-tight"><MotionHeadline text="From identity to website." variant="section" onScroll/></h3><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#536273]">I designed and developed the client website, translating the navy-and-gold brand into a responsive experience. I prioritized property search, agent storytelling and direct contact rather than making the homepage solely a brand showcase. The delivered version also includes English and Spanish language options.</p></div>
      {project.external && <a href={project.external.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>Visit current client website ↗</a>}
    </div>
    <p className="mb-7 max-w-2xl text-xs leading-relaxed text-[#536273]">The captures show the version I delivered. The public client website may have changed since then.</p>
    <div className="grid items-start gap-7 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <dl className="min-w-0 divide-y divide-[#E1E6EA] text-sm leading-[1.7] text-[#536273]">
        {[
          ["Property discovery","Property search gives buyers a clear starting point rather than treating the homepage as a static brand brochure."],
          ["Agent story & contact","The agent introduction and direct contact options keep the people behind the brand visible."],
          ["English & Spanish","The language options support both English- and Spanish-speaking visitors within the same brand experience."]
        ].map(([title,body])=><div key={title} className="py-4 first:pt-0"><dt className="font-semibold text-[#253442]">{title}</dt><dd className="mt-1">{body}</dd></div>)}
      </dl>
      <figure className="min-w-0"><div tabIndex={0} aria-label="Scroll through the original Raíces website capture" className={`h-[360px] overflow-y-auto overscroll-contain rounded-xl border border-[#E4E7EB] bg-[#F7F5EF] p-3 sm:h-[420px] md:h-[360px] md:p-4 xl:h-[420px] ${styles.scrollFrame}`}><Image src="/creative-media/portfolio/raices-website-full.jpg" alt="Full-page Raíces website capture" width={1538} height={8024} sizes="(max-width: 767px) 82vw, (max-width: 1099px) 32vw, 460px" loading="lazy" className="block h-auto w-full"/></div><figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#536273]"><span>Full website · Scroll to explore</span><a href="/creative-media/portfolio/raices-website-full.jpg" target="_blank" rel="noopener noreferrer" className={`font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>Open original ↗</a></figcaption></figure>
    </div>
  </section>;
}

export default function CreativeEditorialProject({project,next}) {
  const slug=project.slug;
  const layout=editorialProjects[slug];
  const cover=getCreativeCover(slug);
  const openingArt=layout.openingArt ? getEditorialArtwork(slug,layout.openingArt) : null;
  const splitOpening=Boolean(layout.website||openingArt);
  const shown=new Set([layout.cover,...(openingArt?[openingArt.index]:[]),...layout.groups.flatMap(group=>group.rows.flat()),...(layout.exclude??[])]);
  const archive=(creativeMedia[slug]??[]).filter(media=>!shown.has(media.index)).map(media=>getEditorialArtwork(slug,media.index));
  return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
    <Cursor light/><Navbar/>
    <article id="portfolio-content-start" tabIndex={-1} className={`mx-auto max-w-[1340px] px-6 pb-24 pt-10 md:px-12 lg:px-20 ${splitOpening?"lg:pt-24":"lg:pt-40"}`}>
      <Link href="/creative" className={`inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[.14em] text-[var(--portfolio-action-blue)] hover:underline underline-offset-4 ${styles.textLink}`}>← Creative work</Link>
      <header className="mt-6 lg:mt-10">
        <p className="portfolio-eyebrow mb-4 text-[var(--portfolio-action-blue)]">{project.category}</p>
        <h1 className="portfolio-page-title font-bold tracking-[-.055em]"><MotionHeadline text={project.title} variant="caseStudy"/></h1>
        <section aria-labelledby="creative-brief-role" className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)] md:items-start">
          <div>
            <h2 id="creative-brief-role" className="portfolio-eyebrow mb-3 text-[var(--portfolio-action-blue)]">Brief &amp; role</h2>
            <p className="max-w-2xl text-[clamp(1rem,2vw,1.2rem)] leading-[1.7] text-[#536273]">{project.intro}</p>
            <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#536273]">{project.concept?.brief??project.details[0]}</p>
          </div>
          <div className="border-l border-[#E0E5EA] pl-5 text-sm leading-relaxed text-[#536273] md:mt-8"><p className="font-semibold text-[#253442]">My role</p><p className="mt-1">{project.role}</p><p className="mt-3 text-sm font-semibold text-[#536273]">{project.status}</p>{project.evidence && <nav aria-label="Project evidence" className="mt-3 flex flex-col items-start">
              {project.evidence.links.map(({label,href})=><a key={href} href={href} className={`inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4 ${styles.textLink}`}>{label}<span aria-hidden="true">↓</span></a>)}
            </nav>}{project.external && !layout.website && <a href={project.external.url} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-flex min-h-11 items-center font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>{project.external.title} ↗</a>}</div>
        </section>
      </header>
      <div data-creative-opening className={`mt-9 ${splitOpening?"md:mt-10 grid items-start gap-6 min-[1100px]:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] min-[1100px]:gap-8":"md:mt-12"}`}>
        {openingArt && <EditorialArtwork media={openingArt} hero priority inset captionTitle={layout.captionTitles?.[openingArt.index]} summary={layout.captions?.[openingArt.index]}/>}
        <EditorialArtwork media={cover} hero priority navy={slug==="raices-real-estate"} captionTitle={openingArt?layout.captionTitles?.[cover.index]:undefined} summary={openingArt?layout.captions?.[cover.index]:undefined}/>
        {layout.website && <RaicesOpeningWebsite/>}
      </div>
      <section className="mt-10 border-y border-[#E1E6EA] py-9 md:py-12" aria-labelledby="design-direction">
        <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-start md:gap-12">
          <div>
            <h2 id="design-direction" className="portfolio-eyebrow mb-3 text-[var(--portfolio-action-blue)]">Creative direction</h2>
            <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-[-.04em]"><MotionHeadline text={layout.heading} variant="section" onScroll/></p>
          </div>
          <div className="space-y-3 text-sm leading-[1.8] text-[#536273] md:text-base">
            <p>{project.concept?.solution??project.details[1]}</p>
            {slug==="pekaboo" && <p>The original wordmark uses Broadacre: its rounded geometry complements the playful illustration, and its simple letterforms are intended to support readability at small sizes. Hot pink brings energy, soft pink adds warmth, and black and white anchor the identity with crisp contrast. The original wordmark is shown in the artwork; the packaging mockups are separate visual interpretations.</p>}
          </div>
        </div>
        {layout.palette && <Palette colors={layout.palette}/>}
        {layout.brandSystem && <BrandSystem system={layout.brandSystem}/>}
      </section>
      <section className="pt-12 md:pt-16" aria-labelledby="creative-visual-system">
        <h2 id="creative-visual-system" className="portfolio-eyebrow mb-5 text-[var(--portfolio-action-blue)]">Visual system &amp; applications</h2>
        <div className="space-y-14 md:space-y-20">
          {layout.groups.map((group,i)=><Fragment key={group.title}>
            <section aria-labelledby={"editorial-group-"+i} className={i===0?"":"border-t border-[#E1E6EA] pt-12 md:pt-16"}>
              <h3 id={"editorial-group-"+i} className="portfolio-section-heading scroll-mt-32 mb-7 font-bold tracking-tight"><MotionHeadline text={group.title} variant="section" onScroll/></h3>
              {group.intro && <p className="mb-7 max-w-3xl text-sm leading-relaxed text-[#536273] md:text-base">{group.intro}</p>}
              {group.kind==="raices-brand-system"
                ? <RaicesBrandSystem slug={slug} group={group}/>
                : group.kind==="identity-with-notes"
                ? <IllustratedIdentity slug={slug} group={group}/>
                : <div className="space-y-9 md:space-y-12">{group.rows.map((indices,row)=><GalleryRow key={row} slug={slug} indices={indices}/>)}</div>}
              {group.reference && <ArtworkReference slug={slug} reference={group.reference}/>}
            </section>
            {layout.website && i===0 && <RaicesWebsite project={project}/>}
          </Fragment>)}
          {layout.launchPlan && <section aria-labelledby="elite-digital-direction" className="border-t border-[#E1E6EA] pt-12 md:pt-16">
            <p className="portfolio-eyebrow mb-3 text-[var(--portfolio-action-blue)]">Next phase · proposed, not launched</p>
            <h3 id="elite-digital-direction" className="portfolio-section-heading scroll-mt-32 mb-3 font-bold tracking-tight"><MotionHeadline text="From storefront to booking." variant="section" onScroll/></h3>
            <p className="max-w-3xl text-sm leading-[1.8] text-[#536273] md:text-base">The digital direction is a mobile-first website that carries the identity into a straightforward customer journey. These are the proposed priorities, not a live booking flow.</p>
            <ol aria-label="Proposed customer journey" className="mt-6 grid gap-6 rounded-xl border border-[#E1E6EA] bg-[#F5F8FA] p-5 md:grid-cols-3 md:gap-8 md:p-7">
              {layout.launchPlan.map((step,i)=><li key={step.title} className="min-w-0 border-t border-[#E1E6EA] pt-4 first:border-0 first:pt-0 md:border-t-0 md:border-l md:pl-5 md:pt-0 md:first:pl-0">
                <p className="mb-3 text-sm font-semibold text-[var(--portfolio-action-blue)]">{String(i+1).padStart(2,"0")}</p>
                <h4 className="font-semibold text-[#253442]">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#536273]">{step.body}</p>
              </li>)}
            </ol>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#536273]">Before launch, use genuine shop photography, confirm the booking destination and service information, and test the page on mobile and with a keyboard.</p>
          </section>}
          {!!archive.length && <details className="border-y border-[#E1E6EA] py-7">
            <summary className={`cursor-pointer text-base font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>{layout.archiveTitle} ({archive.length})</summary>
            <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{archive.map(media=><EditorialArtwork key={media.index} media={media} pair/>)}</div>
          </details>}
        </div>
      </section>
      <section className="mt-12 border-t border-[#E1E6EA] pt-7 md:mt-16" aria-labelledby="creative-status-next">
        <h2 id="creative-status-next" className="portfolio-eyebrow mb-3 text-[var(--portfolio-action-blue)]">Status &amp; next project</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[#536273]">{project.details[2]}</p>
        <nav aria-label="Creative project navigation" className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/creative" className={`inline-flex min-h-11 items-center text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>← All creative projects</Link>
          <Link href={"/creative/"+next.slug} className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline ${styles.textLink}`}>Next project: {next.title} <span aria-hidden="true">→</span></Link>
        </nav>
      </section>
    </article>
    <Footer/>
  </main>;
}
