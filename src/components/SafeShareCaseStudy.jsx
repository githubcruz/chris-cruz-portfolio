"use client";
import CaseStudyFacts from "./CaseStudyFacts";
import MotionHeadline from "@/components/MotionHeadline";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NextCaseStudy from "./NextCaseStudy";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectPreviewAction } from "./ProjectMotionControls";
import styles from "./SafeShareCaseStudy.module.css";

const chapters = [["The challenge","safeshare-challenge"],["Primary user","safeshare-user"],["Design exploration","safeshare-exploration"],["The solution","safeshare-solution"],["Final UI","safeshare-final-ui"],["Validation","safeshare-validation"],["My contribution","safeshare-contribution"],["Reflection","safeshare-reflection"]];
const preview = "/portfolio-media/safeshare-card.mp4?v=71e1f3a";
const poster = "/portfolio-media/safeshare-hero-final.webp";

function Eyebrow({children}) {
  return <p className="text-[var(--portfolio-action-blue)] text-xs font-bold uppercase tracking-[.24em]">{children}</p>;
}
function SectionHeading({index,label,title,description}) {
  return <div className="max-w-3xl">
    <Eyebrow>{index} / {label}</Eyebrow>
    <h2 className="portfolio-section-heading mt-4 font-bold"><MotionHeadline text={title} variant="section" onScroll/></h2>
    {description && <p className="mt-5 text-[#5D5D5D] text-lg leading-relaxed">{description}</p>}
  </div>;
}
function OriginalLink({src,title}) {
  return <a href={src} target="_blank" rel="noopener noreferrer" aria-label={title ? "View "+title+" at full size" : undefined} className={styles.original}>View original at full size ↗</a>;
}
function Asset({src,alt,title,caption,height=1280}) {
  const [available,setAvailable]=useState(true);
  return <figure className={styles.asset}>
    <a href={src} target="_blank" rel="noopener noreferrer" className={styles.assetFrame} aria-label={title+" — enlarge full-size image"}>
      {available ? <Image src={src} alt={alt} width={2048} height={height} className={styles.assetImage} unoptimized onError={()=>setAvailable(false)}/> :
        <div className={styles.assetFallback}><strong>{title}</strong><p>Image could not load. Open the original to try again.</p></div>}
    </a>
    <figcaption>{caption && <p className={styles.assetCaption}>{caption}</p>}<OriginalLink src={src} title={title}/></figcaption>
  </figure>;
}
function MiniCard({title,body,href,linkLabel}) {
 return <div className={styles.miniCard}>
   <h3 className="text-[#151515] font-bold text-xl">{title}</h3>
   <p className="mt-3 text-[#536273] text-sm leading-relaxed">{body}</p>
   {href && <a href={href} className={styles.original}>{linkLabel}</a>}
 </div>;
}
const finalSteps=[
 {file:"safeshare-01-selection.webp",width:750,title:"Choose a photo",body:"Select a family moment to share.",alt:"Photo picker displaying the selected family photo."},
 {file:"safeshare-02-protection.webp",width:750,title:"Set protection",body:"Make the privacy choice before posting.",alt:"New post with proposed screenshot protection toggle and Learn more link."},
 {file:"safeshare-03-feed.webp",width:750,title:"View the post",body:"Keep the everyday viewing experience familiar.",alt:"Family image displayed in the social feed before the proposed capture warning."},
 {file:"safeshare-04-warning.webp",width:751,title:"Explain the restriction",body:"Show the proposed warning after a capture attempt.",alt:"Illustrative image protection warning with an explanation link and proposed notification behavior."},
 {file:"safeshare-05-activity.webp",width:750,title:"Explore Stories feedback",body:"A parallel Stories activity concept, not a continuation of the feed-post flow. Capture feedback is illustrative.",alt:"Separate Stories activity concept showing proposed screenshot and viewing information."}
];
function FinalGallery(){
 return <figure className={styles.asset}>
   <p className={styles.scrollHint}>Select any screen to see the original at full resolution. Swipe or scroll horizontally to view all five concepts on smaller displays.</p>
   <div className={styles.galleryScroll} role="region" aria-label="Four SafeShare feed-post interaction screens and a separate Stories activity concept" tabIndex={0}>
     <ul className={styles.screenGrid} role="list">
       {finalSteps.map(({file,width,title,body,alt})=>{
         const src="/safeshare/"+file;
         return <li key={file} className={styles.screenCard}>
           <a href={src} target="_blank" rel="noopener noreferrer" className={styles.screenFrame} aria-label={title+" — enlarge original at full size"}>
             <Image src={src} alt={alt} width={width} height={1624} unoptimized className={styles.screenImage}/>
           </a>
           <div className={styles.screenText}><h3>{title}</h3><p>{body}</p></div>
         </li>;
       })}
     </ul>
   </div>
   <figcaption><p className={styles.assetCaption}>Concept screens, not production UI. The first four form the feed-post flow; the final screen is a separate Stories activity exploration. The restrictions, counts and notifications shown are proposed interactions, not validated capabilities.</p><OriginalLink src="/safeshare/final-uis.webp" title="original five-screen overview"/></figcaption>
 </figure>;
}
export default function SafeShareCaseStudy(){
 return <article id="portfolio-content-start" tabIndex={-1} className={styles.case+" mx-auto max-w-[1320px] px-7 md:px-20 pt-10 lg:pt-40 pb-28 text-[#111]"}>
  <Link href="/projects" className={styles.back}>← All projects</Link>
  <header className="mt-6 lg:mt-14 max-w-6xl">
   <Eyebrow>SafeShare / Internal hackathon</Eyebrow>
   <h1 className="portfolio-page-title mt-5 font-bold"><MotionHeadline text="SafeShare:" accent="screenshot protection." variant="caseStudy"/></h1>
   <p className="portfolio-page-lead mt-7 max-w-4xl font-medium">Putting privacy controls where parents decide what to share.</p>
   <p className="mt-6 max-w-3xl text-[#636363] text-lg leading-relaxed">I designed mobile UI concepts and created a concept video to communicate how screenshot protection could fit into everyday social sharing. The exploration focused on making privacy controls discoverable without interrupting the posting flow.</p>
  </header>

  <CaseStudyFacts facts={[
    ["My role","Interaction and UI design · Concept video"],
    ["Focus","Child safety · Privacy interaction design"],
    ["Visibility","Executive-level discussion · Project-reported"],
    ["Status","Unshipped concept"]
  ]}/>

  <a href="#safeshare-contribution" className={styles.evidenceJump}>See my contribution and project evidence <span aria-hidden="true">↓</span></a>

  <ProjectMotionProvider>
   <figure id="safeshare-concept-video" className={styles.showcase}>
    <div className={styles.media} data-project-preview>
     <Image src={poster} alt="SafeShare concept: screenshot protection toggle and explanation sheet on mobile screens" fill sizes="(max-width: 768px) 94vw, (max-width: 1200px) 84vw, 1160px" unoptimized className={styles.poster}/>
     <ProjectCardVideo src={preview} poster={poster} className={styles.video}/>
    </div>
    <figcaption className={styles.caption}>
     <div><strong>SafeShare in motion</strong><p>Motion walkthrough of the concept. <a href={poster} target="_blank" rel="noopener noreferrer">View static cover ↗</a></p></div>
     <ProjectPreviewAction src={preview} name="SafeShare" className={styles.playback}/>
    </figcaption>
   </figure>
  </ProjectMotionProvider>
  <nav data-case-study-chapters="" className={styles.chapterNav} aria-label="SafeShare case study chapters">
   <h2>Explore the case study</h2>
   <ol>{chapters.map(([label,id],i)=><li key={id}><a data-chapter-label={label} href={"#"+id}><span>{String(i+1).padStart(2,"0")}</span>{label}</a></li>)}</ol>
  </nav>

  <section id="safeshare-challenge" className="mt-20 md:mt-24">
   <SectionHeading index="01" label="The challenge" title="Sharing a photo shouldn't mean losing control." description="Parents want to share family milestones without losing control of where their children's images go or how they are used."/>
   <div className="mt-8 border-l-[3px] border-[#0072FF] pl-5 md:pl-7 max-w-[930px]">
    <p className="text-[var(--portfolio-action-blue)] text-xs font-bold uppercase tracking-[.17em]">Why child safety matters beyond one app</p>
    <h3 className="mt-3 text-[clamp(1.35rem,2.6vw,1.85rem)] leading-snug tracking-tight font-bold text-[#172B37]">A child's photo can travel far beyond its intended audience.</h3>
    <p className="mt-3 text-[#536273] leading-relaxed">Once an image is shared, it can be saved, reposted, or altered with AI tools—sometimes without the family's knowledge or consent. That makes protecting children's imagery a challenge far bigger than any single social platform.</p>
    <p className="mt-3 text-[#536273] leading-relaxed">Although these concepts use familiar social-posting interfaces, the larger design opportunity is cross-platform: clearer consent, safer sharing choices, and more transparent responses to misuse. No single setting can guarantee that an image will never be copied or manipulated.</p>
   </div>
   <div className="mt-9">
    <Asset src="/safeshare/problem-final.webp" title="SafeShare: problem and proposed feedback" alt="Two family-photo states comparing ordinary sharing with an illustrative privacy warning and attempted screenshot notification." caption="The comparison shows a familiar feed post alongside a proposed privacy warning and attempted-capture notification. Capture prevention and alerts are illustrative, not validated platform capabilities." height={853}/>
   </div>
  </section>

  <section id="safeshare-user" className="mt-20 md:mt-24">
   <SectionHeading index="02" label="Primary user" title="Designing around a parent's privacy concerns." description="Alex Ruiz is a design persona representing parents who want to share family milestones while retaining greater awareness of how their photos are handled."/>
   <div className="mt-9">
    <Asset src="/safeshare/persona-final.webp" title="Alex Ruiz — concise design persona" alt="Alex Ruiz design persona with a family photograph, key goals, pain points and needs, and a design opportunity: help parents protect family photos without complicating sharing." caption="Illustrative design persona, not a research participant. Alex wants to share family milestones with people who matter, worries photos may be saved or reused outside the intended audience, and needs a clear privacy choice that fits the posting flow." height={1194}/>
   </div>
  </section>

  <section id="safeshare-exploration" className="mt-20 md:mt-24">
   <SectionHeading index="03" label="Design exploration" title="Where should screenshot protection live?" description="I compared a separate settings entry point with an inline toggle on the posting screen. Both offered a way to introduce protection, but placed different demands on the sharing experience."/>
   <p className={styles.ownership}><strong>My contribution:</strong> I explored both control placements, designed the proposed author and viewer interaction states, and created the concept video.</p>
   <div className="mt-10">
    <Asset src="/safeshare/design-exploration.webp" title="Side-by-side screenshot protection design explorations" alt="Two proposed new-post screens compare a separate settings entry point with a selected inline screenshot-protection toggle, with annotated advantages, trade-offs, and final design decision." height={1564} caption="The comparison explores a dedicated settings entry point and an inline toggle. The selected interaction keeps the choice in the posting flow, with a Learn more explanation; usability testing is still needed."/>
   </div>
   <div className="mt-8 grid md:grid-cols-[.9fr_1.1fr] gap-6 items-start">
    <div className="rounded-[18px] border border-[#DDE6F4] p-6">
     <p className="text-[var(--portfolio-action-blue)] text-xs font-bold uppercase tracking-[.2em]">Direction selected</p>
     <h3 className="mt-3 font-bold text-2xl tracking-tight">Inline toggle + Learn more</h3>
     <p className="mt-3 text-[#666] leading-relaxed">Place the control directly in the posting flow, with an optional explanation for anyone who needs more context.</p>
    </div>
    <div className="rounded-[18px] bg-[#F3F7FD] p-6">
     <p className="text-[var(--portfolio-action-blue)] text-xs font-bold uppercase tracking-[.2em]">Trade-off</p>
     <p className="mt-3 text-[#45556B] leading-relaxed">A dedicated settings screen offers more room for education, but adds a navigation step. The inline choice still needs usability testing.</p>
    </div>
   </div>
  </section>

  <section id="safeshare-solution" className="mt-20 md:mt-24">
   <SectionHeading index="04" label="The solution" title="Make protection part of the posting flow." description="The selected concept puts the manual screenshot-protection choice where the author is already preparing to share. A proposed viewer-facing state would explain the intended restriction rather than silently changing familiar actions."/>
   <div className="mt-8 grid md:grid-cols-3 gap-4">
    <MiniCard title="Before posting" body="Give the author a visible protection choice and a way to learn what it means."/>
    <MiniCard title="While viewing" body="Communicate the intended privacy restriction at the point of interaction."/>
    <MiniCard title="After an attempt" body="Explore whether meaningful feedback can be provided without making unsupported promises."/>
   </div>
   <aside className={styles.notice} aria-label="Context for the original concept artwork">
    <strong>Original concept artwork — protection is a proposal, not a guarantee.</strong>
    <p>The board’s absolute claims about blocking capture, preventing copying and sending instant alerts describe an aspiration, not verified platform behavior. The “Smart Detection” idea, which would automatically identify children in photos, was an exploratory concept rather than a requirement of the manual inline toggle presented here.</p>
    <p>Actual capture restrictions, detection and notifications would require engineering, privacy and safety validation. No interface can promise universal capture prevention.</p>
   </aside>
   <div className="mt-9">
    <Asset src="/safeshare/ui-flow-final.webp" title="Original screenshot-protection concept board" alt="Original annotated concept board showing the manual screenshot-protection toggle, an exploratory Smart Detection idea, and a proposed viewer warning. Its blocking and notification claims are unvalidated." caption="Selected interaction: make the protection choice before posting, explain the intended restriction to viewers, and explore capture-attempt feedback where feasible. The original board is shown unchanged; it does not establish that screenshots can always be blocked or that alerts can always be delivered." height={1280}/>
   </div>
  </section>

  <section id="safeshare-final-ui" className="mt-20 md:mt-24">
   <SectionHeading index="05" label="Final UI explorations" title="From selecting a photo to seeing feedback." description="Four screens trace the proposed feed-post experience from choosing a photo to explaining the intended restriction. A fifth, separate Stories exploration considers what capture-attempt activity feedback might look like."/>
   <div className="mt-9"><FinalGallery/></div>
  </section>

  <section id="safeshare-validation" className="mt-20 md:mt-24">
   <SectionHeading index="06" label="Validation" title="What would make this concept ready?" description="I would evaluate the selected direction with research, engineering and safety partners before moving beyond the hackathon. These are proposed validation activities, not completed tests."/>
   <div className="grid md:grid-cols-3 gap-5 mt-9">
    <MiniCard title="User comprehension" body="Compare the inline and settings-based concepts in a posting task. Observe whether participants find the control unaided and can explain its limits in their own words."/>
    <MiniCard title="Platform feasibility" body="Work with engineering to map which capture and notification behaviors are supported across devices and operating systems, and identify states that cannot be reliably detected."/>
    <MiniCard title="Safety and trust" body="Test whether the explanation creates false reassurance. Review privacy, consent and abuse scenarios with safety partners; revise any wording that implies a guarantee."/>
   </div>
  </section>

  <section id="safeshare-contribution" className="mt-20 md:mt-24 pt-12 border-t border-[#E2E2E2]">
   <SectionHeading index="07" label="My contribution" title="What I delivered." description="My individual contribution was the interaction and mobile UI design, along with the concept video. The broader problem framing and technical considerations were collaborative."/>
   <div className="grid md:grid-cols-3 gap-5 mt-9">
    <MiniCard title="Interaction design" body="I explored two control placements and selected an inline direction to keep the privacy choice in the posting flow." href="#safeshare-exploration" linkLabel="View the design comparison"/>
    <MiniCard title="Mobile UI concepts" body="I designed the proposed author and viewer states, from choosing a photo to explaining the capture restriction." href="#safeshare-final-ui" linkLabel="Explore the concept screens"/>
    <MiniCard title="Motion storytelling" body="I created a concept video to make the proposed interaction tangible and communicate the idea beyond static screens." href="#safeshare-concept-video" linkLabel="See the concept video"/>
   </div>
   <aside className={styles.projectOutcome} aria-label="Project outcome">
    <h3>Project outcome</h3>
    <p>The concept reached executive-level discussion, as reported by the project team. It remained an unshipped hackathon concept; this does not establish approval, implementation or measured user impact.</p>
   </aside>
  </section>

  <section id="safeshare-reflection" className="mt-20 md:mt-24">
   <SectionHeading index="08" label="Reflection" title="What I'd carry forward." description="The exploration helped me see how much the placement and wording of a privacy control shape what people expect it to do."/>
   <div className="grid md:grid-cols-3 gap-5 mt-9">
    <MiniCard title="Make the choice visible" body="People should encounter privacy controls at the moment the decision matters."/>
    <MiniCard title="Avoid false reassurance" body="Clear limits matter as much as confident messaging; no interface alone can promise universal capture prevention."/>
    <MiniCard title="Think beyond one platform" body="Children's image safety also requires broader approaches to consent, AI-enabled reuse, and abuse reporting—not just an in-app screenshot toggle."/>
   </div>
  </section>

  <NextCaseStudy current="meta-image-privacy"/>
 </article>;
}
