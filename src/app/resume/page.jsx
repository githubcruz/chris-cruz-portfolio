import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { LuDownload } from "react-icons/lu";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResumePrint from "@/components/ResumePrint";

const experience = [
 {
  name: "Meta Blueprint",
  role: "Contractor",
  dates: "March 2020 – Present",
  progression: [
   { role: "Creative Designer", dates: "March 2024 – Present" },
   { role: "Content Developer", dates: "March 2022 – March 2024" },
   { role: "Production Assistant", dates: "March 2020 – March 2022" },
  ],
  location: "Menlo Park, California",
  bullets: [
   "Designed and developed 60+ digital learning courses for global audiences and small businesses across Meta’s product ecosystem.",
   "Contributed to a 16-course team refresh, creating reusable Figma components, templates and responsive design patterns; introduced Figma design resources adopted by other team members.",
   "Supported the Facebook Blueprint to Meta Blueprint rebrand, helping resolve visual choices and component sizing trade-offs between load speed and design quality.",
   "Designed and published landing pages, web and mobile learning interfaces, prototypes, interaction flows, illustrations, icons and instructional assets across hundreds of content updates.",
   "Evaluated usability, visual hierarchy, responsive layouts and brand consistency; implemented responsive experiences using HTML/CSS, CMS and LMS platforms.",
   "Produced motion graphics and instructional video assets supporting global localization across 20+ languages.",
   "Owned visual design, Figma components and assets for a published Instagram lesson on ad testing.",
   "Partnered with product, technical, creative, instructional design, brand and legal teams from concept through publication."
  ],
 },
];
const projects = [
 {
  name: "SafeShare — Screenshot Protection",
  type: "Hackathon project · Mobile UX & privacy concept",
  href: "/projects/meta-image-privacy",
  detail: "Designed mobile privacy controls, interaction flows and executive presentation visuals exploring child safety and screenshot protection. The concept reached executive-level discussion and was not launched.",
 },
 {
  name: "BART Fare Gates",
  type: "Collaborative academic UX research · 2019",
  href: "/projects/bart-fare-gates",
  detail: "Conducted team research, surveys, affinity mapping and physical prototype testing to explore fare-gate security and passenger experience. BART used our team’s research data to inform fare-gate decisions, according to my firsthand account; I do not claim that the team’s prototype was deployed.",
 },
 {
  name: "Raíces Real Estate",
  type: "Brand identity & web design",
  href: "/creative/raices-real-estate",
  detail: "Developed the brand identity and website, including typography, color, marketing materials and digital touchpoints.",
 },
 {
  name: "Personal Portfolio",
  type: "AI-assisted design & development",
  href: "/",
  detail: "Built a responsive portfolio integrating interactive UI components, motion design and AI-assisted front-end workflows.",
 },
];

const downloads = [
 { label: "Product designer résumé", file: "Chris_Cruz_Product_Designer_ATS.pdf" },
 { label: "Visual designer résumé", file: "Chris_Cruz_Visual_Designer_ATS.pdf" },
];

export const metadata = {
 title: "Resume",
 description: "Chris Cruz — senior product and visual designer working with Meta Blueprint since March 2020, 60+ courses created, experience in design systems, brand design, motion and front-end implementation.",
 alternates: { canonical: "/resume" },
 openGraph: { title: "Chris Cruz | Résumé", url: "/resume", images: [{url:"/photo/chris-headshot-large.png",width:1254,height:1254,alt:"Portrait of Chris Cruz"}] },
 twitter: { card: "summary", title: "Chris Cruz | Résumé", images: ["/photo/chris-headshot-large.png"] },
};

export default function ResumePage() {
 const availableDownloads = downloads.filter(({file}) => existsSync(join(process.cwd(), "public", file)));
 return (
  <main className="portfolio-cursor portfolio-light resume-page min-h-screen bg-white text-[#17232f]">
   <Cursor light/>
   <Navbar/>
   <div id="portfolio-content-start" tabIndex={-1} className="resume-content mx-auto max-w-[900px] px-6 pb-24 pt-10 sm:px-7 md:px-12 lg:pt-40">
    <Link href="/" className="resume-link text-xs font-bold uppercase tracking-[.16em] text-[#0072FF]">← Portfolio</Link>
    <header className="mt-6 lg:mt-12 border-b border-[#E1E7EC] pb-8">
     <h1 className="portfolio-page-title font-bold tracking-[-.07em]">Chris Cruz<span className="text-[#0072FF]">.</span></h1>
     <p className="mt-3 text-[clamp(1rem,2vw,1.25rem)] font-semibold text-[#253849]">Senior Product &amp; Visual Designer <span className="font-normal text-[#637385]">/ UI/UX, Brand &amp; Design Systems</span></p>
     <p className="mt-3 text-sm leading-[1.8] text-[#617182]">
      San Francisco Bay Area, CA · <a className="resume-link text-[#0072FF]" href="mailto:chrissscruz@gmail.com">chrissscruz@gmail.com</a> · <a className="resume-link text-[#0072FF]" href="https://www.linkedin.com/in/cruzchris/" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a className="resume-link text-[#0072FF]" href="https://github.com/githubcruz" target="_blank" rel="noopener noreferrer">GitHub</a> · <Link href="/" className="resume-link text-[#0072FF]">Portfolio</Link>
     </p>
     <div className="resume-print-control mt-6">
      {availableDownloads.length > 0 && <>
       <p className="text-sm font-semibold text-[#253849]">Download a tailored résumé</p>
       <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-[var(--portfolio-action-blue)]"><Link href="/visual-design" className="resume-link">Visual design portfolio →</Link><Link href="/product-design" className="resume-link">Product design portfolio →</Link></div>
       <div className="mt-3 flex flex-wrap gap-3">
        {availableDownloads.map(({label,file}) => <a key={file} href={"/"+file} download className="portfolio-action portfolio-action--secondary"><LuDownload size={17} aria-hidden="true"/>{label} <span className="text-xs font-normal">(PDF)</span></a>)}
       </div>
      </>}
      <ResumePrint/>
     </div>
    </header>

    <section className="mt-10">
     <h2 className="text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Professional summary</h2>
     <p className="mt-3 max-w-3xl text-[15px] leading-[1.85] text-[#354554]">
      Product and visual designer working with Meta Blueprint since March 2020, creating responsive digital experiences, scalable brand systems and visual storytelling for global audiences and small businesses. Combines UI/UX design, interaction design, reusable Figma components, prototyping, typography, motion and front-end implementation to simplify complex products, improve usability and strengthen brand consistency.
     </p>
    </section>

    <section className="mt-10">
     <h2 className="border-b border-[#C9DFF9] pb-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Professional experience</h2>
     {experience.map(job=>(
      <article className="mt-6" key={job.name}>
       <h3 className="text-xl font-bold tracking-tight text-[#1A2B3D]">{job.name} <span className="font-semibold text-[#486072]">| {job.role}</span></h3>
       <p className="mt-1 text-xs text-[#526174]">{job.dates} · {job.location}</p>
       <ul aria-label="Career progression" className="mt-3 space-y-1 text-sm leading-relaxed text-[#435567]">
        {job.progression.map(step=><li key={step.role}><strong>{step.role}</strong> · {step.dates}</li>)}
       </ul>
       <p className="mt-4 text-xs font-semibold text-[#526174]">Selected contributions across these roles</p>
       <ul className="mt-2 list-disc space-y-2.5 pl-5 text-sm leading-[1.8] text-[#435567] marker:text-[#0072FF]">
        {job.bullets.map(b=><li key={b}>{b}</li>)}
       </ul>
      </article>
     ))}
    </section>

    <section className="mt-12">
     <h2 className="border-b border-[#C9DFF9] pb-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Selected projects</h2>
     <div className="mt-5 space-y-6">
      {projects.map(project=>(
       <article key={project.name}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
         <h3 className="text-base font-bold text-[#24364A]"><Link href={project.href} className="resume-link text-[var(--portfolio-action-blue)]">{project.name} <span aria-hidden="true">→</span></Link></h3>
         <span className="text-xs text-[#526174]">{project.type}</span>
        </div>
        <p className="mt-2 text-sm leading-[1.8] text-[#4A5F71]">{project.detail}</p>
       </article>
      ))}
     </div>
    </section>

    <section className="mt-11">
     <h2 className="border-b border-[#C9DFF9] pb-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Skills &amp; tools</h2>
     <div className="mt-4 space-y-3 text-sm leading-[1.75] text-[#435668]">
      <p><strong className="text-[#213347]">Product design:</strong> UI/UX, interaction design, responsive design, user flows, prototyping, user research, usability evaluation and visual hierarchy.</p>
      <p><strong className="text-[#213347]">Visual &amp; brand design:</strong> Brand identity, digital design, art direction, typography, layout, composition, illustration, motion and visual storytelling.</p>
      <p><strong className="text-[#213347]">Design systems:</strong> Figma, component libraries, design patterns, brand guidelines, scalable templates and design quality assurance.</p>
      <p><strong className="text-[#213347]">Tools &amp; technology:</strong> Adobe Creative Cloud (Illustrator, Photoshop, InDesign, After Effects, Premiere Pro), Sketch, HTML/CSS, CMS/LMS and AI-assisted workflows.</p>
     </div>
    </section>

    <section className="mt-11">
     <h2 className="border-b border-[#C9DFF9] pb-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Education</h2>
     <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#435668]">
      <p><strong className="text-[#24364A]">MA, Web Design &amp; New Media</strong> — Academy of Art University, San Francisco · 2019</p>
     </div>
    </section>
    <section className="mt-11">
     <h2 className="border-b border-[#C9DFF9] pb-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Additional experience</h2>
     <p className="mt-4 text-sm leading-relaxed text-[#435668]"><strong className="text-[#24364A]">United States Air Force &amp; California Air National Guard | Staff Sergeant</strong> — June 2012–June 2021 · Technical operations, safety and team leadership.</p>
     <ul className="mt-2 space-y-1 text-sm leading-relaxed text-[#435668]">
      <li>United States Air Force · Aircrew Flight Equipment · June 2012–June 2018</li>
      <li>California Air National Guard · Aircrew Flight Equipment · June 2018–June 2021</li>
     </ul>
    </section>
    <div className="mt-16 border-t border-[#E2E7EE] pt-6 flex flex-wrap items-center justify-between gap-4">
     <Link href="/contact" className="text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">Let's connect <span aria-hidden="true">→</span></Link>
     <Link href="/projects/meta-blueprint" className="text-sm font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">See my Meta Blueprint work <span aria-hidden="true">→</span></Link>
    </div>
   </div>
   <Footer/>
  </main>
 );
}
