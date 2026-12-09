import HeadlineStroke from "@/components/HeadlineStroke";
import Image from "next/image";
import { SiFigma, SiFramer, SiGithub, SiSketch } from "react-icons/si";
import { TbBrandAdobeAfterEffect, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from "react-icons/tb";

const tools = [
  { name: "Figma", Icon: SiFigma, color: "#A259FF", bg: "#202020" },
  { name: "Illustrator", Icon: TbBrandAdobeIllustrator, color: "#FF9A00", bg: "#330E00" },
  { name: "Framer", Icon: SiFramer, color: "#FFFFFF", bg: "#141414" },
  { name: "Photoshop", Icon: TbBrandAdobePhotoshop, color: "#31A8FF", bg: "#001E36" },
  { name: "After Effects", Icon: TbBrandAdobeAfterEffect, color: "#B0A6FF", bg: "#1C164D" },
  { name: "Sketch", Icon: SiSketch, color: "#FFB52D", bg: "#29221A" },
  { name: "GitHub", Icon: SiGithub, color: "#FFFFFF", bg: "#24292F" },
];

function HeroVisual() {
  return (
    <div className="hero-entrance-desc relative mx-auto w-full max-w-[440px] lg:ml-auto" aria-label="Create, Design, Solve — Chris Cruz and creative tools">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-10 sm:-inset-x-14 sm:-inset-y-12" style={{ background: "radial-gradient(ellipse at center, rgba(0,114,255,0.035) 0%, rgba(0,114,255,0.018) 38%, rgba(250,252,254,0.65) 58%, transparent 78%)" }} />
      <div className="relative isolate rounded-[28px] border border-[#E5EAF0] bg-white/65 px-5 py-6 sm:px-7 sm:py-8 shadow-[0_16px_55px_rgba(28,45,70,.045)]">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3" aria-label="Creative tools">
          {tools.map(({ name, Icon, color, bg }, index) => (
            <span key={name} title={name} aria-label={name} role="img"
              className="flex aspect-square w-[30px] sm:w-[37px] items-center justify-center rounded-[9px] shadow-sm motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-110"
              style={{ background: bg, color, marginTop: index % 2 === 0 ? -4 : 10 }}>
              <Icon size="58%" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="mt-8 sm:mt-10 grid grid-cols-[1fr_0.83fr] items-center gap-2">
          <div aria-hidden="true" className="relative z-10 font-[family-name:var(--font-space-heading)] text-[clamp(2rem,7.5vw,3.1rem)] font-bold uppercase leading-[.96] tracking-[-.065em] text-[#111111]">
            <span className="block">Create.</span>
            <span className="block">Design.</span>
            <span className="block text-[#0072FF]">Solve.</span>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-full bg-[#F1F5F9]">
            <Image src="/photo/chris-illustrated-cutout.png" alt="Illustrated portrait of Chris Cruz" fill sizes="(max-width: 639px) 35vw, 190px" className="object-contain grayscale" priority />
          </div>
        </div>
        <div className="mt-7 sm:mt-8 flex items-center justify-between border-t border-[#E5EAF0] pt-4">
          <span className="text-[10px] sm:text-xs font-medium tracking-[.12em] uppercase text-[#526174]">Design × Technology</span>
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#0072FF]" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[63svh] px-6 sm:px-7 md:px-20 pt-32 sm:pt-36 md:pt-40 pb-14 sm:pb-20 md:pb-20 flex flex-col justify-center">
      <div className="relative z-10 mx-auto w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)] gap-10 lg:gap-12 xl:gap-16 items-center">
        <div className="min-w-0">
          <p className="portfolio-eyebrow text-[#005FCC] mb-5 sm:mb-6 hero-entrance-label">
            Senior Product &amp; Visual Designer
          </p>
          <h1 className="portfolio-page-title text-white mb-5 sm:mb-7 hero-entrance-title hero-geist-title" style={{ textAlign: "left", textWrap: "pretty" }}>
            Designing at the intersection of technology and <HeadlineStroke text="human experience."/>
          </h1>
          <p className="text-[#465568] text-base md:text-lg max-w-[650px] leading-[1.6] hero-entrance-desc">
            Multidisciplinary designer with 6+ years of experience at Meta, simplifying complex problems through product design, scalable systems, and creative technology.
          </p>
          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-x-8 gap-y-1">
            <a href="#work-section" className="inline-flex min-h-11 items-center gap-3 text-[#005FCC] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-xs hover:text-[#005ACC] transition-colors hero-entrance-cta focus-visible:underline underline-offset-8">
              Explore selected work <span aria-hidden="true" className="hero-cta-arrow">↓</span>
            </a>
            <a href="/resume" className="inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-[#005FCC] hover:underline focus-visible:underline underline-offset-8">View résumé <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.5 12.5 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
