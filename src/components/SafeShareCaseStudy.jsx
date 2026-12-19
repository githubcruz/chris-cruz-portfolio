"use client";
import MotionHeadline from "@/components/MotionHeadline";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CaseStudyScrollExpand from "./CaseStudyScrollExpand";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectPreviewAction } from "./ProjectMotionControls";
import styles from "./SafeShareCaseStudy.module.css";

const chapters = [["The challenge","safeshare-challenge"],["Primary user","safeshare-user"],["Design exploration","safeshare-exploration"],["The solution","safeshare-solution"],["Final UI","safeshare-final-ui"],["Validation","safeshare-validation"],["My contribution","safeshare-contribution"],["Reflection","safeshare-reflection"]];
const preview = "/portfolio-media/safeshare-card.mp4?v=71e1f3a";
const poster = "/portfolio-media/safeshare-hero-final.webp";

function Eyebrow({children}) {
  return <p className="text-[#0072FF] text-xs font-bold uppercase tracking-[.24em]">{children}</p>;
}
function SectionHeading({index,label,title,description}) {
  return <div className="max-w-3xl">
    <Eyebrow>{index} / {label}</Eyebrow>
    <h2 className="portfolio-section-heading mt-4 font-bold"><MotionHeadline text={title} variant="section" onScroll/></h2>
    {description && <p className="mt-5 text-[#5D5D5D] text-lg leading-relaxed">{description}</p>}
  </div>;
}
/* The image frames have a graceful fallback until the original approved assets are uploaded. */
function Asset({src,alt,title,caption,aspect="aspect-[8/5]",maxWidth="w-full max-w-[1100px] mx-auto",expand=false}) {
  const [available,setAvailable]=useState(true);
  const Frame = expand ? CaseStudyScrollExpand : "div";
  return <figure className={maxWidth}>
    <Frame className={"relative flex items-center justify-center overflow-hidden rounded-[20px] border border-[#E6EAF0] bg-[#FAFBFD] " + aspect}>
      {available ? <Image src={src} alt={alt} fill sizes="(max-width: 768px) 94vw, (max-width: 1200px) 84vw, 1100px" className="object-contain" unoptimized onError={()=>setAvailable(false)}/> :
        <div className="px-7 max-w-sm text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D6E5FD] bg-[#EBF3FF] text-[#0072FF] text-2xl">↗</div>
          <p className="text-[#172B4A] font-semibold text-lg">{title}</p>
          <p className="mt-3 text-[#6A778A] text-sm leading-relaxed">Approved design image ready to be added to this section.</p>
        </div>}
    </Frame>
    {caption && <figcaption className="mt-3 text-[#7A7A7A] text-xs leading-relaxed">{caption}</figcaption>}
    {available && <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex mt-2 text-[#0072FF] text-xs font-semibold hover:underline underline-offset-4">View image full size ↗</a>}
  </figure>;
}
function MiniCard({num,title,body}) {
 return <div className="rounded-[18px] border border-[#DFE5ED] p-6 bg-white transition-colors hover:border-[#0072FF]/50">
   <span className="text-[#0072FF] text-xs tracking-widest font-bold">{num}</span>
   <h3 className="mt-6 text-[#151515] font-bold text-xl">{title}</h3>
   <p className="mt-3 text-[#636363] text-sm leading-relaxed">{body}</p>
 </div>;
}
export default function SafeShareCaseStudy(){
 return <article className={styles.case+" mx-auto max-w-[1320px] px-7 md:px-20 pt-10 lg:pt-40 pb-28 text-[#111]"}>
  <Link href="/projects" className={styles.back}>← All projects</Link>
  <header className="mt-6 lg:mt-14 max-w-6xl">
   <Eyebrow>SafeShare / Product concept · Not shipped</Eyebrow>
   <h1 className="portfolio-page-title mt-5 font-bold"><MotionHeadline text="SafeShare:" accent="screenshot protection." variant="caseStudy"/></h1>
   <p className="portfolio-page-lead mt-7 max-w-4xl font-medium">Putting privacy controls where parents decide what to share.</p>
   <p className="mt-6 max-w-3xl text-[#636363] text-lg leading-relaxed">I designed mobile UI concepts and created a concept video to communicate how screenshot protection could fit into everyday social sharing. The exploration focused on making privacy controls discoverable without interrupting the posting flow.</p>
  </header>

  <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 border-y border-[#DDD] py-7">
   {[["MY ROLE","UI design · Concept video"],["FOCUS","Child safety · Privacy interaction design"],["VISIBILITY","Executive-level discussion · Project-reported"],["STATUS","Exploratory concept · Not launched"]].map(([k,v])=><div key={k}><p className="text-[#0072FF] text-[10px] font-bold tracking-[.16em]">{k}</p><p className="mt-2 text-sm leading-relaxed text-[#343434]">{v}</p></div>)}
  </div>

  <ProjectMotionProvider>
   <figure className={styles.showcase}>
    <div className={styles.media} data-project-preview>
     <Image src={poster} alt="SafeShare concept: screenshot protection toggle and explanation sheet on mobile screens" fill sizes="(max-width: 768px) 94vw, (max-width: 1200px) 84vw, 1160px" unoptimized className={styles.poster}/>
     <ProjectCardVideo src={preview} poster={poster} className={styles.video}/>
    </div>
    <figcaption className={styles.caption}>
     <div><strong>SafeShare in motion</strong><p>Portfolio motion preview of the conceptual UI, not a production demonstration. <a href={poster} target="_blank" rel="noopener noreferrer">View static cover ↗</a></p></div>
     <ProjectPreviewAction src={preview} name="SafeShare" className={styles.playback}/>
    </figcaption>
   </figure>
  </ProjectMotionProvider>
  <nav className={styles.chapterNav} aria-label="SafeShare case study chapters">
   <h2>Explore the case study</h2>
   <ol>{chapters.map(([label,id],i)=><li key={id}><a href={"#"+id}><span>{String(i+1).padStart(2,"0")}</span>{label}</a></li>)}</ol>
  </nav>

  <section id="safeshare-challenge" className="mt-20 md:mt-24">
   <SectionHeading index="01" label="The challenge" title="Sharing a photo shouldn't mean losing control." description="Parents want to share family milestones without losing control of where their children's images go or how they are used."/>
   <div className="mt-8 border-l-[3px] border-[#0072FF] pl-5 md:pl-7 max-w-[930px]">
    <p className="text-[#0072FF] text-xs font-bold uppercase tracking-[.17em]">Why child safety matters beyond one app</p>
    <h3 className="mt-3 text-[clamp(1.35rem,2.6vw,1.85rem)] leading-snug tracking-tight font-bold text-[#172B37]">A child's photo can travel far beyond its intended audience.</h3>
    <p className="mt-3 text-[#536273] leading-relaxed">Once an image is shared, it can be saved, reposted, or altered with AI tools—sometimes without the family's knowledge or consent. That makes protecting children's imagery a challenge far bigger than any single social platform.</p>
    <p className="mt-3 text-[#536273] leading-relaxed">Although these concepts use familiar social-posting interfaces, the larger design opportunity is cross-platform: clearer consent, safer sharing choices, and more transparent responses to misuse. No single setting can guarantee that an image will never be copied or manipulated.</p>
   </div>
   <div className="mt-9">
    <Asset src="/safeshare/problem-final.webp" title="SafeShare: problem and proposed feedback" alt="Two family-photo states comparing ordinary sharing with an illustrative privacy warning and attempted screenshot notification." caption="Conceptual warning and notification copy. Capture prevention and attempted-screenshot alerts are illustrative; implementation and platform capabilities would require validation." aspect="aspect-[2048/853]"/>
   </div>
   <p className="mt-5 text-[#0072FF] text-xl font-semibold italic">“Moments shared. Privacy protected.”</p>
   <p className="text-[#888] text-xs mt-2">Concept tagline — not a user-research quotation or proven outcome.</p>
  </section>

  <section id="safeshare-user" className="mt-20 md:mt-24">
   <SectionHeading index="02" label="Primary user" title="Designing around a parent's privacy concerns." description="Alex Ruiz is a design persona representing parents who want to share family milestones while retaining greater awareness of how their photos are handled."/>
   <div className="mt-9">
    <Asset src="/safeshare/persona-final.webp" title="Alex Ruiz — concise design persona" alt="Alex Ruiz design persona with a family photograph, key goals, pain points and needs, and a design opportunity: help parents protect family photos without complicating sharing." caption="Design persona created to frame user needs and product decisions; not presented as a validated interview participant." aspect="aspect-[2048/1194]" maxWidth="w-full max-w-[1060px] mx-auto"/>
   </div>
  </section>

  <section id="safeshare-exploration" className="mt-20 md:mt-24">
   <SectionHeading index="03" label="Design exploration" title="Where should screenshot protection live?" description="I compared a separate settings entry point with an inline toggle on the posting screen. Both offered a way to introduce protection, but placed different demands on the sharing experience."/>
   <div className="mt-10">
    <Asset src="/safeshare/design-exploration.webp" title="Side-by-side screenshot protection design explorations" alt="Two proposed new-post screens compare a separate settings entry point with a selected inline screenshot-protection toggle, with annotated advantages, trade-offs, and final design decision." aspect="aspect-[2048/1564]" caption="Exploratory UI directions and design rationale. No completed usability test or platform implementation is implied."/>
   </div>
   <div className="mt-8 grid md:grid-cols-[.9fr_1.1fr] gap-6 items-start">
    <div className="rounded-[18px] border border-[#DDE6F4] p-6">
     <p className="text-[#0072FF] text-[10px] font-bold uppercase tracking-[.2em]">Direction selected</p>
     <h3 className="mt-3 font-bold text-2xl tracking-tight">Inline toggle + Learn more</h3>
     <p className="mt-3 text-[#666] leading-relaxed">Keeping the control on the posting screen avoids an additional navigation step. An optional explanation offers more context when it's needed.</p>
    </div>
    <div className="rounded-[18px] bg-[#F3F7FD] p-6">
     <p className="text-[#0072FF] text-[10px] font-bold uppercase tracking-[.2em]">Trade-off</p>
     <p className="mt-3 text-[#45556B] leading-relaxed">The inline approach gives users less room to learn about an unfamiliar privacy feature than a dedicated settings screen. It's a design choice to investigate further, rather than a validated performance advantage.</p>
    </div>
   </div>
  </section>

  <section id="safeshare-solution" className="mt-20 md:mt-24">
   <SectionHeading index="04" label="The solution" title="Make protection part of the posting flow." description="The proposed experience introduces a screenshot-protection decision where the user is already preparing to share. A viewer-facing state explains that the image has protections, instead of silently changing familiar actions."/>
   <div className="mt-9">
    <Asset expand src={poster} title="Screenshot Protection — final concept hero" alt="Two overlapping mobile new-post concept screens: an inline screenshot-protection toggle and explanation sheet against a pastel gradient." caption="Selected UI direction: an inline protection control with optional explanation." aspect="aspect-[8/5]"/>
   </div>
   <div className="mt-9">
    <Asset src="/safeshare/ui-flow-final.webp" title="Proposed screenshot-protection interaction flow" alt="Annotated concept sequence describing the screenshot-protection toggle, possible smart detection, and proposed protected-image viewer state." caption="Exploratory flow, not shipped functionality. Automatic detection, capture blocking, and real-time notifications shown in the artwork would require technical validation and may not be feasible across all platforms." aspect="aspect-[8/5]"/>
   </div>
  </section>

  <section id="safeshare-final-ui" className="mt-20 md:mt-24">
   <SectionHeading index="05" label="Final UI explorations" title="From selecting a photo to seeing feedback." description="Five screens illustrate the proposed experience, from the author’s decision to the viewer-facing protection state and activity concepts."/>
   <div className="mt-9 overflow-x-auto rounded-[20px]" role="region" aria-label="Five SafeShare mobile interface concepts; scroll sideways on small screens" tabIndex={0}>
    <div className="min-w-[1024px] md:min-w-0">
     <Asset src="/safeshare/final-uis.webp" title="Five final SafeShare UI concept screens" alt="Five mobile concept screens: selecting family photos, adding screenshot protection during posting, a protected Instagram-style feed, a viewer warning dialog, and a proposed activity screen." aspect="aspect-[2048/727]" maxWidth="w-full max-w-[1200px] mx-auto" caption="Final UI concept compositions, not production screenshots. Capture counts, attempted screenshot tracking, and related notifications are illustrative, not implemented or validated product behavior."/>
    </div>
   </div>
   <p className="mt-2 text-xs text-[#617287] md:hidden">Swipe sideways to explore all five UI concepts.</p>
   <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[#53667E] text-xs md:text-sm">
    {["01 · Choose photo","02 · Set protection","03 · Protected view","04 · Viewer guidance","05 · Activity concept"].map(step=><span key={step} className="whitespace-nowrap">{step}</span>)}
   </div>
  </section>

  <section id="safeshare-validation" className="mt-20 md:mt-24">
   <SectionHeading index="06" label="Validation" title="Designing for informed expectations." description="Before a protection feature could move beyond exploration, these questions would need to be investigated with research, engineering and safety partners."/>
   <div className="grid md:grid-cols-3 gap-5 mt-9">
    <MiniCard num="01" title="User comprehension" body="Can people find the setting, understand its scope, and explain what it cannot protect against?"/>
    <MiniCard num="02" title="Platform feasibility" body="Which capture and notification behaviors are technically possible across devices and operating systems?"/>
    <MiniCard num="03" title="Safety and trust" body="Could the wording create false reassurance? How should the experience communicate limitations and respond to misuse?"/>
   </div>
  </section>

  <section id="safeshare-contribution" className="mt-20 md:mt-24 grid lg:grid-cols-2 gap-10 md:gap-16 pt-12 border-t border-[#E2E2E2]">
   <div><SectionHeading index="07" label="My contribution" title="Bringing a concept to life."/></div>
   <div className="space-y-5 text-[#5C5C5C] leading-relaxed text-lg">
    <p>I designed the UI concepts and created the video presentation used to illustrate how screenshot protection might work within familiar social-sharing experiences.</p>
    <p>The broader project, including its problem framing and technical considerations, was a collaborative exploration. The designs communicated potential behavior; they were not evidence of a launched feature.</p>
    <p>According to the project account, SafeShare advanced beyond the immediate design team to executive-level discussion. That level of visibility made the concept an opportunity to communicate the problem and proposed interaction clearly. It does not establish that the work was approved for development, that its technical behavior was validated, or that it is scheduled to launch.</p>
   </div>
  </section>

  <section id="safeshare-reflection" className="mt-20 md:mt-24">
   <SectionHeading index="08" label="Reflection" title="What I'd carry forward." description="The value of this exploration was making privacy decisions visible and understandable—not proving screenshot protection had been solved."/>
   <div className="grid md:grid-cols-3 gap-5 mt-9">
    <MiniCard num="01" title="Make the choice visible" body="People should encounter privacy controls at the moment the decision matters."/>
    <MiniCard num="02" title="Avoid false reassurance" body="Clear limits matter as much as confident messaging; no interface alone can promise universal capture prevention."/>
    <MiniCard num="03" title="Think beyond one platform" body="Children's image safety also requires broader approaches to consent, AI-enabled reuse, and abuse reporting—not just an in-app screenshot toggle."/>
   </div>
   <p className="mt-7 text-[#6D6D6D] text-sm">Status: explorations only. These visuals do not represent a released Meta feature, validated technical capability, or measured outcome.</p>
  </section>

  <div className="mt-24 pt-8 border-t border-[#DDD] flex flex-wrap items-center justify-between gap-6">
    <Link href="/projects" className="text-[#0072FF] font-semibold hover:underline">← All projects</Link>
    <Link href="/projects/bart-fare-gates" className="text-[#0072FF] font-semibold hover:underline">Next: BART Fare Gates ↗</Link>
  </div>
 </article>;
}
