import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

const projects = [
  {
    title: "Raíces Real Estate",
    type: "Client brand · live website",
    copy: "An original R-and-roots identity carried through a website, property graphics, and campaigns.",
    href: "/creative/raices-real-estate",
    image: "/creative-media/portfolio/raices-wordmark.webp",
    alt: "Raíces Real Estate original shield and wordmark artwork",
    background: "bg-[#021839]"
  },
  {
    title: "Elite Barbershop",
    type: "Client identity · concept applications",
    copy: "A distinctive lettering and identity system, explored across signage and branded touchpoints.",
    href: "/creative/elite-barbershop",
    image: "/creative-media/portfolio/008_elite-storefront.webp",
    alt: "Concept rendering of Elite Barbershop storefront signage",
    background: "bg-[#F7F8FA]"
  }
];

export default function CreativeHighlights({indexPage=false}) {
  return (
    <section id="creative-highlights-section" aria-labelledby="creative-highlights-heading" className="bg-white px-[clamp(1.5rem,6.25vw,5rem)] py-[clamp(3rem,6vw,5.5rem)]">
      <div className="mx-auto max-w-[1180px] border-t border-[#E2E8EF] pt-8 md:pt-12">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            {!indexPage && <p className="portfolio-eyebrow mb-3 text-[var(--portfolio-action-blue)]">VISUAL DESIGN / CLIENT WORK</p>}
            <h2 id="creative-highlights-heading" className="portfolio-section-heading">{indexPage ? "Visual & brand design" : "Visual craft beyond the interface"}<span className="text-[#0072FF]">.</span></h2>
          </div>
          <p className="max-w-[390px] text-base leading-[1.65] text-[#465568]">Brand identities, web experiences, and thoughtful details that make products and businesses recognizable.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map(project => (
            <Link key={project.href} href={project.href} aria-label={`Explore ${project.title} creative project`} className="group block min-w-0 rounded-[16px] border border-[#E1E7EF] p-3 transition-[border-color,box-shadow] duration-300 hover:border-[#B5CEE9] hover:shadow-[0_10px_26px_rgba(16,45,85,.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0072FF]">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-[12px] ${project.background}`}>
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 767px) 92vw, 46vw" className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025] motion-reduce:transition-none"/>
              </div>
              <div className="px-2 pb-2 pt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[.08em] text-[#64748B]">{project.type}</p>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[clamp(1.375rem,2.35vw,2rem)] font-semibold leading-[1.17] tracking-[-.04em] text-[#17212B]">{project.title}</h3>
                  <LuArrowRight size={22} className="mt-0.5 shrink-0 text-[var(--portfolio-action-blue)] transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true"/>
                </div>
                <p className="mt-2 max-w-[50ch] text-base leading-[1.65] text-[#465568]">{project.copy}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/creative" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--portfolio-action-blue)] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0072FF]">Explore all creative work <LuArrowRight aria-hidden="true" size={17}/></Link>
          {!indexPage && <Link href="/visual-design" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline focus-visible:underline">Explore visual design portfolio <LuArrowRight aria-hidden="true" size={17}/></Link>}
        </div>
      </div>
    </section>
  );
}
