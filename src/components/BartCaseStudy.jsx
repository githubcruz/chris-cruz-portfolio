import CaseStudyFacts from "./CaseStudyFacts";
import MotionHeadline from "@/components/MotionHeadline";
import Link from "next/link";
import NextCaseStudy from "./NextCaseStudy";
import Image from "next/image";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectPreviewAction } from "./ProjectMotionControls";
import MetricCountUp from "./MetricCountUp";

const preview = "/portfolio-media/bart-card.mp4";
const poster = "/portfolio-media/bart-mobile-poster.webp";

const decisionResults = [
  {name:"Gate configuration",value:"63.6%",decision:"Single gate",n:"22 participants",note:"Preferred the single-gate concept",application:"The team carried the single-gate layout into the final proposal."},
  {name:"Clipper sensor",value:"96.2%",decision:"Top-mounted",n:"26 participants",note:"Preferred the sensor on top",application:"The final proposal placed the Clipper tap point on top of the gate."},
  {name:"Barrier material",value:"92.3%",decision:"Tempered glass",n:"Sample size not documented",note:"Favored the glass option",application:"The proposal used transparent tempered glass as the barrier material."},
  {name:"Opening behavior",value:"53.8%",decision:"Sliding doors",n:"Sample size not documented",note:"A narrow preference, not a decisive win",application:"The proposal included sliding doors, but this direction needed further validation."}
];

const researchThemes=[
  {heading:"Rider concerns",body:"The original survey summary surfaced safety, cleanliness, and smell as recurring concerns."},
  {heading:"Synthesis",body:"Affinity mapping organized comments about safety, schedules, belongings, and the overall riding experience."},
  {heading:"Design opportunity",body:"While riders raised broader concerns about safety, cleanliness, and the overall transit experience, our team narrowed its design exploration to station entrances, focusing on balancing fare-gate security with a clear, intuitive rider experience."}
];

const conceptFeatures = [
 {index:"01",heading:"Visible card reading",text:"A Clipper reader on top of the gate places the tap point within easy reach. Its placement was explicitly compared in concept testing.",evidence:"Tested preference · 96.2%"},
 {index:"02",heading:"Tall, transparent barrier",text:"A tempered-glass sliding barrier aimed to discourage bypassing while maintaining visibility of the entry path.",evidence:"Material preference · 92.3%"},
 {index:"03",heading:"Information with privacy",text:"The proof of concept shows a fare balance appearing on the glass after a tap, then disappearing while the doors slide open.",evidence:"Proposed interaction · Not field-tested"},
 {index:"04",heading:"Adaptive access & detection",text:"The concept included reversible entry/exit direction and a proposed sensor alarm if more than one passenger attempted to pass.",evidence:"Proposed behavior · Not field-tested"}
];

const conceptTestGallery = [
 {title:"Single versus double gate",src:"/portfolio-media/bart-ab-configuration.webp",result:"63.6% preferred single gate",detail:"22 participants"},
 {title:"Clipper reader placement",src:"/portfolio-media/bart-ab-sensor.webp",result:"96.2% preferred top placement",detail:"26 participants"},
 {title:"Barrier material",src:"/portfolio-media/bart-ab-material.webp",result:"92.3% preferred tempered glass",detail:"A/B concept comparison"},
 {title:"Opening behavior",src:"/portfolio-media/bart-ab-motion.webp",result:"53.8% preferred sliding doors",detail:"Narrow preference"}
];

function Eyebrow({children}){return <p className="text-[var(--portfolio-action-blue)] text-xs font-bold uppercase tracking-[.22em]">{children}</p>}
function SectionHeading({number,title,children}){return <div className="max-w-4xl"><Eyebrow>{number}</Eyebrow><h2 className="portfolio-section-heading mt-4 font-bold text-[#111]"><MotionHeadline text={title} variant="section" onScroll/></h2>{children && <p className="mt-5 text-base md:text-lg leading-[1.75] text-[#60707D]">{children}</p>}</div>}

export default function BartCaseStudy(){
 return <article id="portfolio-content-start" tabIndex={-1} className="mx-auto max-w-[1340px] px-7 md:px-20 pb-24 pt-10 lg:pt-40">
  <Link href="/projects" className="inline-flex text-xs font-semibold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">← All projects</Link>
  <header className="mt-6 lg:mt-12 max-w-5xl">
   <Eyebrow>HUMAN-CENTERED PRODUCT DESIGN · 2019 TEAM PROJECT</Eyebrow>
   <h1 className="portfolio-page-title mt-5 font-bold text-[#111]"><MotionHeadline text="BART" accent="fare gates." variant="caseStudy"/></h1>
   <p className="portfolio-page-lead mt-7 max-w-4xl font-semibold text-[#263443]">Designing for a more secure, intuitive station entrance.</p>
   <p className="mt-6 max-w-3xl text-base md:text-lg leading-[1.75] text-[#61707C]">For a Fall 2019 human-centered design course, our three-person team investigated the BART rider experience and explored a fare-gate concept that could discourage fare evasion while keeping entry intuitive. We carried the idea from research and physical prototypes to concept testing, then submitted the findings and proposal to BART.</p>
  </header>

  <CaseStudyFacts facts={[
    ["Project type","School research for BART · Fall 2019"],
    ["My role","UX research & concept design · Team collaborator"],
    ["Methods","Interviews · UX testing · A/B comparisons"],
    ["Team","Chris Cruz · Yuki Zhang · Swathi Ayyagari"]
  ]}/>
  <p className="mt-6 max-w-4xl text-sm leading-relaxed text-[#536273]"><strong className="text-[#243443]">My contribution:</strong> As one of three team members, I helped develop concepts and research questions, conducted rider interviews and UX tests, and analyzed participant feedback with my teammates. The prototypes, research findings and final proposal were collaborative team deliverables.</p>
  <ProjectMotionProvider>
   <figure className="mt-12">
    <div className="relative aspect-video overflow-hidden rounded-[24px] border border-[#DFE6EE] bg-white" data-project-preview>
     <Image src={poster} alt="Modern presentation rendering of the team's 2019 Bargate concept with tall glass barriers and a top-mounted card reader" fill sizes="(max-width: 767px) 94vw, (max-width: 1200px) 84vw, 1180px" className="object-contain" priority unoptimized/>
     <ProjectCardVideo src={preview} poster={poster} className="absolute inset-0 h-full w-full object-contain data-[failed=true]:hidden"/>
    </div>
    <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[#536273]">
     <div><strong className="text-[#243443]">Bargate in motion</strong><p className="mt-1 text-xs leading-relaxed">Modern visualization of the 2019 student proposal, not footage of an installed gate. <a href={poster} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--portfolio-action-blue)] hover:underline">View static cover ↗</a></p></div>
     <ProjectPreviewAction src={preview} name="Bargate" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#DCE5EE] px-4 py-2 text-sm font-semibold text-[var(--portfolio-action-blue)] transition-colors hover:bg-[#EDF5FF] focus-visible:outline-2 focus-visible:outline-[#0072FF]"/>
    </figcaption>
   </figure>
  </ProjectMotionProvider>

  <section aria-labelledby="bart-at-a-glance" className="mt-12 border-y border-[#E0E8F0] py-8 md:py-10">
   <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
    <div>
     <Eyebrow>Project at a glance</Eyebrow>
     <h2 id="bart-at-a-glance" className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-[-.04em] text-[#152A3D]">Bargate: a proof of concept informed by riders.</h2>
     <p className="mt-3 text-sm leading-relaxed text-[#536273]">Rider feedback informed the proposed reader placement, gate configuration and barrier material. Our team submitted its research and design proposal to BART.</p>
     <div aria-label="Research evidence" role="group" className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
      {[
       ["Review research archive","bart-research"],
       ["View original prototypes","bart-prototyping"],
       ["Explore the concept tests","bart-results"]
      ].map(([label,id])=><a key={id} href={"#"+id} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--portfolio-action-blue)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072FF]">{label} <span aria-hidden="true" className="ml-1">↓</span></a>)}
     </div>
    </div>
    <div role="group" aria-label="2019 concept test preferences" className="grid grid-cols-2 gap-3 sm:gap-4">
     <h3 className="col-span-2 text-sm font-semibold text-[#253C50]">2019 concept testing — participant preferences</h3>
     {[{...decisionResults[1],label:"Preferred top-mounted reader"},{...decisionResults[0],label:"Preferred single gate"}].map(item=><div key={item.name} className="min-w-0 rounded-[18px] border border-[#DCE7F3] bg-[#F6FAFF] p-3 sm:p-4 lg:p-6">
      <p className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold tabular-nums tracking-[-.05em] text-[#153954]"><MetricCountUp value={item.value}/></p>
      <p className="mt-2 text-sm font-semibold text-[#253C50]">{item.label}</p><p className="mt-1 text-sm leading-relaxed text-[#536273]">{item.n}</p>
     </div>)}
     <p className="col-span-2 text-sm leading-relaxed text-[#536273]">Preferences among proposed designs, not measurements of station performance.</p>
    </div>
   </div>
  </section>

  <nav data-case-study-chapters="" aria-label="Case study sections" className="mt-9 border-b border-[#E5EAF0] pb-6">
   <h2 className="text-sm font-semibold text-[#263443]">Explore the case study</h2>
   <ol className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    {[["Challenge","bart-challenge"],["Research","bart-research"],["Ideation","bart-ideation"],["Prototyping","bart-prototyping"],["Testing","bart-results"],["Iteration","bart-iteration"],["Final concept","bart-final-concept"],["Interaction","bart-features"],["Afterward","bart-real-world-parallel"],["Reflection","bart-reflection"]].map(([label,id],i)=><li key={id}><a data-chapter-label={label} href={"#"+id} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#E1E8F0] px-3 py-2 text-sm font-semibold text-[#263443] hover:border-[#0072FF] hover:text-[var(--portfolio-action-blue)] focus-visible:outline-2 focus-visible:outline-[#0072FF]"><span className="text-xs tabular-nums text-[var(--portfolio-action-blue)]">{String(i+1).padStart(2,"0")}</span>{label}</a></li>)}
   </ol>
  </nav>

  <section id="bart-challenge" className="scroll-mt-32 mt-20 md:mt-28 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
   <SectionHeading number="01 / The challenge" title="Balance security with rider confidence."/>
   <div className="space-y-6 text-base md:text-lg leading-[1.8] text-[#53606D]">
    <p>Our research started with the wider experience of riding BART, then narrowed to fare evasion and the point where riders enter a station.</p>
    <p>The design challenge brought competing needs into focus: <strong className="text-[#1F2A35]">entrance security, rider confidence, clarity, and busy-station flow.</strong> A barrier is only useful if paying passengers can understand and use it.</p>
    <blockquote className="border-l-[3px] border-[#0072FF] pl-6 text-xl md:text-2xl font-semibold leading-snug tracking-tight text-[#1B2B3A]">How might we prevent fare evasion by improving entrance-gate security without making the experience harder to navigate?</blockquote>
   </div>
  </section>

  <section id="bart-research" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="02 / Discovery & synthesis" title="Start with the rider experience.">The team used survey research and affinity mapping to organize rider concerns and identify a focused design opportunity.</SectionHeading>
   <div className="mt-9 grid gap-4 md:grid-cols-3">
    {researchThemes.map(x=><div key={x.heading} className="rounded-[20px] border border-[#E0E7EE] bg-[#F7FAFD] p-6 md:p-7"><h3 className="text-xl font-bold tracking-tight text-[#1F2D39]">{x.heading}</h3><p className="mt-3 text-sm leading-[1.75] text-[#536273]">{x.body}</p></div>)}
   </div>
   <div className="mt-10 space-y-9">
    {[
     {
      src:"/portfolio-media/bart-survey-findings.svg",
      original:"/portfolio-media/bart-archival-survey.webp",
      title:"Rider survey — key findings",
      desc:"A new, readable visual summary of the 2019 survey. The archived slide reports varied rider ages, common daytime travel, mixed impressions of BART, and safety, cleanliness, and smell as key concerns.",
      alt:"Reconstructed 2019 BART survey findings: safety, cleanliness and smell were reported concerns; respondents varied by age, often rode in the daytime, and described mixed overall experiences.",
      width:1600,height:930
     },
     {
      src:"/portfolio-media/bart-affinity-map.svg",
      original:"/portfolio-media/bart-archival-affinity.webp",
      title:"Affinity map — five rider themes",
      desc:"The team's original five categories—schedule, personal belongings, riding experience, clean BART, and BART safety—are recreated with selected rider observations paraphrased from the archived board.",
      alt:"Readable BART affinity map showing five grouped themes from 2019 rider feedback, with selected paraphrased notes on schedules, belongings, riding experience, hygiene and safety.",
      width:1810,height:1130
     }
    ].map(item=><figure key={item.src} className="overflow-hidden rounded-[22px] border border-[#DFE6EF] bg-white">
     <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${item.title} SVG`} className="block cursor-zoom-in bg-white">
      <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 767px) 92vw, 1200px" className="h-auto w-full" unoptimized/>
     </a>
     <figcaption className="flex flex-col gap-3 border-t border-[#E6EDF3] p-5 md:flex-row md:items-start md:justify-between md:gap-8 md:p-6">
      <div className="max-w-3xl">
       <p className="text-lg font-bold tracking-tight text-[#223748]">{item.title}</p>
       <p className="mt-2 text-sm leading-[1.75] text-[#536273]">{item.desc}</p>
       <p className="mt-2 text-sm leading-relaxed text-[#536273]">Redrawn from the archived 2019 project materials.</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm font-semibold text-[var(--portfolio-action-blue)]">
       <a href={item.src} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">Open full size ↗</a>
       <a href={item.original} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">Original source ↗</a>
      </div>
     </figcaption>
    </figure>)}
   </div>
   <p className="mt-5 text-sm leading-relaxed text-[#536273]">The visuals above reproduce only findings and themes supported by the archived 2019 project materials. Exact survey chart values were too blurry to verify, so no new counts or percentages have been introduced. These findings do not demonstrate actual fare-evasion reduction.</p>
  </section>

  <section id="bart-ideation" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="03 / Ideation" title="Explore alternatives before committing.">Sketches and dot voting helped the team compare approaches and make the direction more explicit before investing in higher-fidelity prototypes.</SectionHeading>
   <div className="mt-10 grid gap-5 md:grid-cols-[1.2fr_.8fr]">
    <div className="rounded-[24px] border border-[#DDE5ED] bg-[#F5F8FC] p-7 md:p-10">
     <div className="flex items-end justify-between gap-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--portfolio-action-blue)]">Explore</p><span className="text-xs font-medium text-[#536273]">Multiple directions</span></div>
     <figure className="mt-6 overflow-hidden rounded-[18px] border border-[#D8E4F0] bg-white">
      <a href="/portfolio-media/bart-ideation.webp" target="_blank" rel="noopener noreferrer" aria-label="Open original ideation image at full size" className="block cursor-zoom-in"><Image src="/portfolio-media/bart-ideation.webp" alt="Original team ideation sketches showing multiple hand-drawn fare-gate concepts and colorful voting dots" width={2048} height={1141} sizes="(max-width:767px) 90vw, 520px" className="h-auto w-full" unoptimized/></a>
      <figcaption className="px-4 py-3 text-sm leading-relaxed text-[#536273]">Original ideation photograph and concept voting from the project presentation. <a href="/portfolio-media/bart-ideation.webp" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--portfolio-action-blue)] hover:underline">View full size ↗</a></figcaption>
     </figure>
    </div>
    <div className="flex flex-col justify-center rounded-[24px] bg-[#172B41] p-8 md:p-10 text-[#FFFFFF]">
     <p className="text-xs font-bold uppercase tracking-[.2em] text-[#8DBEFF]">Selection method</p>
     <h3 className="mt-5 text-2xl md:text-3xl font-bold tracking-tight">Generate → compare → narrow.</h3>
     <p className="mt-5 text-base leading-[1.75] text-[#CDD8E2]">Dot voting and discussion helped identify which concepts were worth testing. The strongest idea was not treated as proven until the next round of feedback.</p>
    </div>
   </div>
  </section>

  <section id="bart-prototyping" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="04 / Prototype & learn" title="Test the experience before building the gate.">Storyboards, cardboard models, and later A/B concept comparisons each reduced a different kind of uncertainty.</SectionHeading>
   <div className="mt-10 grid gap-6 md:grid-cols-2">
    {[
      {number:"01",src:"/portfolio-media/bart-archival-storyboard.webp",title:"Storyboard: test the interaction",question:"Could riders understand the proposed entrance?",detail:"All 21 participants reported that the illustrated gate appeared easy to use. Most anticipated feeling safer. These were reactions to the storyboard, not observed station behavior.",wide:true},
      {number:"02",src:"/portfolio-media/bart-archival-prototype-first.webp",title:"First physical mockup: understand scale",question:"How would a taller barrier feel at human scale?",detail:"A cardboard model gave the team a way to discuss height, accessibility and the physical entry experience.",wide:false},
      {number:"03",src:"/portfolio-media/bart-archival-prototype-second.webp",title:"Second physical mockup: compare configurations",question:"Would a different configuration improve the concept?",detail:"An alternative physical layout made the single-versus-double gate tradeoff easier to communicate and test.",wide:false}
    ].map(item=><figure key={item.src} className={`overflow-hidden rounded-[22px] border border-[#DDE6F0] bg-white ${item.wide?"md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr] md:items-center":""}`}>
      <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open original 2019 archive: ${item.title}`} className="block cursor-zoom-in bg-[#F6F8FA]">
        <Image src={item.src} alt={item.title+" — original 2019 team project documentation"} width={1400} height={788} sizes="(max-width:767px) 92vw, 640px" className="h-auto w-full object-contain" unoptimized/>
      </a>
      <figcaption className={`border-t border-[#E4EBF1] p-6 md:p-7 ${item.wide?"md:border-t-0 md:border-l":""}`}>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--portfolio-action-blue)]">Stage {item.number} · 2019 archive</p>
        <h3 className="mt-3 text-xl font-bold tracking-[-.03em] text-[#1F3345]">{item.title}</h3>
        <p className="mt-3 text-base font-semibold leading-[1.5] text-[#334D60]">{item.question}</p>
        <p className="mt-2 text-sm leading-[1.75] text-[#536273]">{item.detail}</p>
        <a href={item.src} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs font-semibold text-[var(--portfolio-action-blue)] hover:underline">View original slide ↗</a>
      </figcaption>
    </figure>)}
   </div>
  </section>

  <section id="bart-results" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="05 / Concept testing" title="Four tests, four design decisions.">The team compared gate configuration, reader placement, barrier material and opening motion separately. The visuals below are recreations of the archived comparisons.</SectionHeading>
   <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#536273]"><strong className="text-[#243443]">My contribution:</strong> I helped develop the usability-test questions, conduct UX testing, and analyze participant preferences alongside my teammates to inform our design decisions.</p>
   <div className="mt-8 grid gap-6 md:grid-cols-2">
     {conceptTestGallery.map((item,i)=>{
       const result=decisionResults[i];
       return <figure key={item.src} className="overflow-hidden rounded-[22px] border border-[#DFE8F0] bg-white">
         <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the recreated ${item.title} comparison`} className="group block overflow-hidden bg-[#F7F9FC]">
           <Image src={item.src} alt={`${item.title}: recreated side-by-side concept comparison from the 2019 study`} width={1400} height={788} sizes="(max-width:767px) 92vw, 560px" className="h-auto w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.01]" unoptimized/>
         </a>
         <figcaption className="border-t border-[#E3EAF0] p-6 md:p-7">
           <div className="flex flex-wrap items-start justify-between gap-4">
             <div>
               <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--portfolio-action-blue)]">Design decision {String(i+1).padStart(2,"0")}</p>
               <h3 className="mt-2 text-xl font-bold tracking-[-.025em] text-[#1F3548]">{item.title}</h3>
             </div>
             <p className="text-3xl font-bold tabular-nums tracking-[-.045em] text-[#153954]"><MetricCountUp value={result.value}/></p>
           </div>
           <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DFEAF6]" aria-hidden="true"><div className="h-full rounded-full bg-[#0072FF]" style={{width:result.value}}/></div>
           <p className="mt-4 text-sm font-semibold text-[#344D61]">Preferred direction: {result.decision}</p>
           <p className="mt-2 text-sm leading-[1.75] text-[#536273]">{result.note}. {result.n}.</p>
           <p className="mt-3 border-t border-[#E3EAF0] pt-3 text-sm leading-[1.65] text-[#536273]"><strong className="text-[#344D61]">Design response:</strong> {result.application}</p>
           <p className="mt-3 text-xs leading-[1.65] text-[#536273]">Concept preference study · Recreated artwork based on archived comparison slides</p>
         </figcaption>
       </figure>;
     })}
   </div>
   <div className="mt-7 rounded-[20px] border-l-4 border-[#0072FF] bg-[#F3F8FD] p-6 md:p-8">
     <h3 className="text-lg font-bold text-[#1D384D]">What these results do—and don't—tell us</h3>
     <p className="mt-3 text-sm leading-[1.8] text-[#536A7B]">These are participants' preferences among proposed design options, not validated reductions in fare evasion, rider errors, or congestion. A 53.8% preference for sliding doors is directional rather than decisive. The archived summary does not establish sample sizes for the material and opening-motion tests.</p>
   </div>
  </section>

  <section id="bart-iteration" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="06 / Iteration" title="From feedback to design choices.">Feedback led us to explore a taller barrier. Mixed reactions to the initial configuration prompted a direct single-versus-double gate comparison.</SectionHeading>
   <div className="mt-7 rounded-[20px] border border-[#DCE7F3] bg-[#F6FAFF] p-6 md:p-8">
    <h3 className="text-lg font-bold text-[#1D384D]">How the decisions converged</h3>
    <p className="mt-3 max-w-4xl text-sm leading-[1.8] text-[#536273]">The team combined a single-gate layout, a clearly visible top-mounted Clipper reader, and a taller tempered-glass barrier with sliding doors into one proposed entrance. Reader placement and material had stronger preference evidence; sliding doors remained a narrower preference to validate further.</p>
   </div>
  </section>

  <section id="bart-final-concept" className="scroll-mt-32 mt-24 md:mt-28">
    <SectionHeading number="07 / Final concept · Bargate" title="A proposed entrance shaped by the evidence.">The team synthesized preferences from iterative concept testing into one proof of concept. The goal was a harder-to-bypass entrance that still presented a clear path for paying riders.</SectionHeading>
    <figure className="mt-10 overflow-hidden rounded-[24px] border border-[#DBE5EE] bg-white">
      <a href="/portfolio-media/bart-final-recreated.webp" target="_blank" rel="noopener noreferrer" className="group block overflow-hidden bg-[#F5F7FA]" aria-label="Open large visual recreation of the final Bargate design">
        <Image src="/portfolio-media/bart-final-recreated.webp" alt="Recreated final 2019 Bargate concept with labeled reader, glass barriers, reversible entry sign, fare display, and evasion sensor" width={1400} height={788} sizes="(max-width:767px) 94vw, 1180px" className="h-auto w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.01]" unoptimized/>
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF0] p-5 md:px-7">
        <p className="max-w-3xl text-sm leading-[1.7] text-[#536273]">Visual recreation of the team's 2019 Bargate proposal, not a manufactured or deployed BART entrance.</p>
        <a href="/portfolio-media/bart-final-recreated.webp" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[var(--portfolio-action-blue)] hover:underline underline-offset-4">View full-size design ↗</a>
      </figcaption>
    </figure>
    <div className="mt-7 flex flex-col gap-5 rounded-[18px] border border-[#E0E8EF] bg-[#F7F9FB] p-5 sm:flex-row sm:items-center md:p-6">
      <a href="/portfolio-media/bart-final-gate.webp" target="_blank" rel="noopener noreferrer" className="block shrink-0 overflow-hidden rounded-lg border border-[#DCE5ED] bg-white sm:w-48" aria-label="Open original 2019 Bargate rendering">
        <Image src="/portfolio-media/bart-final-gate.webp" alt="Original archived 2019 Bargate illustration" width={800} height={452} className="h-auto w-full object-contain" unoptimized/>
      </a>
      <div>
        <p className="text-xs font-bold uppercase tracking-[.13em] text-[var(--portfolio-action-blue)]">Original project source</p>
        <p className="mt-2 text-sm leading-[1.8] text-[#586D7E]">The original 2019 concept rendering is retained here alongside the larger visual reconstruction so the presentation remains grounded in the team's archival work.</p>
      </div>
    </div>
    <p className="mt-6 text-sm leading-[1.75] text-[#536273]">This is a design proposal. The project did not measure real-world fare-evasion prevention, station throughput, error rates, or accessibility performance.</p>
  </section>

  <section id="bart-features" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="08 / Concept interaction" title="Make the secure path easy to understand.">The proof-of-concept presentation expanded the gate beyond its physical form into the rider's interaction: where to tap, what feedback appears, how the gate opens, and how the passage is monitored.</SectionHeading>
   <div className="mt-10 rounded-[22px] border border-[#DFE8F2] bg-[#F5F9FF] p-6 md:p-8">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--portfolio-action-blue)]">Proposed rider flow</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {[["1","Tap","Use the top-mounted Clipper reader"],["2","Confirm","Fare and balance appear on the glass"],["3","Open","Barrier slides open; fare information disappears"],["4","Pass through","Enter through the clear passage"]].map(([i,title,detail])=><div key={i} className="relative rounded-xl border border-[#D4E3F5] bg-white px-5 py-5">
      <span className="text-xs font-bold text-[var(--portfolio-action-blue)]">{i.padStart(2,"0")}</span>
      <p className="mt-3 text-lg font-bold text-[#273C50]">{title}</p>
      <p className="mt-2 text-sm leading-[1.65] text-[#536273]">{detail}</p>
     </div>)}
    </div>
   </div>
   <div className="mt-7 grid gap-4 md:grid-cols-2">
    {conceptFeatures.map(feature=><article key={feature.index} className="rounded-[22px] border border-[#DCE5F0] bg-white p-7 md:p-8">
     <div className="flex items-center justify-start gap-4"><span className="text-xs font-semibold uppercase tracking-wide text-[#536273]">{feature.evidence}</span></div>
     <h3 className="mt-3 text-xl font-bold tracking-tight text-[#223747]">{feature.heading}</h3>
     <p className="mt-4 text-sm leading-[1.8] text-[#536273]">{feature.text}</p>
    </article>)}
   </div>
  </section>

  <section id="bart-real-world-parallel" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="09 / What happened afterward" title="From a research proposal to real-world context.">Our team submitted its rider research, testing results and 2019 gate proposal to BART. Based on my firsthand experience with the project, BART used our research data to inform fare-evasion prevention decisions.</SectionHeading>
   <div className="mt-8 grid gap-5 md:grid-cols-2">
    <div className="rounded-[20px] border border-[#DCE7F3] bg-[#F6FAFF] p-6 md:p-7">
     <h3 className="text-xl font-bold tracking-tight text-[#1F3548]">Our 2019 student proposal</h3>
     <p className="mt-3 text-sm leading-[1.75] text-[#536273]">The team delivered rider research, concept comparisons, physical prototypes and the Bargate proof of concept. The existing archive documents our design process, not BART's internal decision process.</p>
     <a href="#bart-final-concept" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--portfolio-action-blue)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072FF]">View the final concept and original rendering</a>
    </div>
    <div className="rounded-[20px] border border-[#DCE7F3] bg-white p-6 md:p-7">
     <h3 className="text-xl font-bold tracking-tight text-[#1F3548]">BART's separate implementation</h3>
     <p className="mt-3 text-sm leading-[1.75] text-[#536273]">BART reports completing installation of its new fare gates in August 2025. Its installed swing-barrier design differs from our proposed sliding-door concept.</p>
     <a href="https://www.bart.gov/about/projects/fare-gate" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--portfolio-action-blue)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072FF]">Read BART's official project page <span aria-hidden="true" className="ml-1">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
    </div>
   </div>
   <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#536273]">The official page is provided for industry context, not as independent verification that BART adopted our design or that our research caused the results of the installed fare gates.</p>
  </section>

  <section id="bart-reflection" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="10 / Reflection" title="Design is a series of decisions made with evidence.">Collaborating from research questions and interviews through ideation, concept testing and data analysis taught me how to use evidence to make a physical and digital interaction more understandable.</SectionHeading>
   <div className="mt-10 grid gap-5 md:grid-cols-3">
    {[["What worked","Research, sketches, and increasingly concrete prototypes prevented an early concept from becoming the automatic answer."],["What I would improve","Define behavioral success measures earlier and test accessibility, error states, and rider throughput in addition to preference."],["What comes next","Evaluate a functioning prototype in a real station, observe entry and exit, and measure actual behavior before claiming impact."]].map(([a,b])=><div key={a} className="border-t-2 border-[#0072FF] pt-5"><h3 className="text-lg font-bold text-[#223849]">{a}</h3><p className="mt-3 text-sm leading-[1.8] text-[#536273]">{b}</p></div>)}
   </div>
   <p className="mt-11 max-w-4xl text-lg md:text-xl font-semibold leading-[1.55] tracking-tight text-[#243B4B]">What I carry into product design today is the process: identify the real constraint, make alternatives visible, test assumptions, and use feedback to reduce uncertainty before implementation.</p>
   <p className="mt-7 text-sm leading-relaxed text-[#536273]">Team Pathfinders: Chris Cruz, Yuki Zhang, and Swathi Ayyagari · WNM 700: Human Centered Design, Fall 2019. Collaborative rider research, physical prototypes and a fare-gate proposal.</p>
  </section>

  <NextCaseStudy current="bart-fare-gates"/>
 </article>
}