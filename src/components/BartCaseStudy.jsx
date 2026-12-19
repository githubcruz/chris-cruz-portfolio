import MotionHeadline from "@/components/MotionHeadline";
import Link from "next/link";
import Image from "next/image";
import CaseStudyScrollExpand from "./CaseStudyScrollExpand";
import MetricCountUp from "./MetricCountUp";

const decisionResults = [
  {name:"Gate configuration",value:"63.6%",decision:"Single gate",n:"22 participants",note:"Preferred the single-gate concept"},
  {name:"Clipper sensor",value:"96.2%",decision:"Top-mounted",n:"26 participants",note:"Preferred the sensor on top"},
  {name:"Barrier material",value:"92.3%",decision:"Tempered glass",n:"A/B concept test",note:"Favored the glass option"},
  {name:"Opening behavior",value:"53.8%",decision:"Sliding doors",n:"A/B concept test",note:"A narrow preference, not a decisive win"}
];

const researchThemes=[
  {heading:"Rider concerns",body:"The original survey summary surfaced safety, cleanliness, and smell as recurring concerns."},
  {heading:"Synthesis",body:"Affinity mapping organized comments about safety, schedules, belongings, and the overall riding experience."},
  {heading:"Design opportunity",body:"Explore security without making the everyday entrance confusing or intimidating for riders."}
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

const prototypes=[
 {number:"01",heading:"Storyboard",question:"Does the proposed entrance interaction make sense before anything is built?",detail:"The storyboard was reviewed with 21 participants. The archived presentation reports favorable impressions of ease of use and perceived safety."},
 {number:"02",heading:"Physical mockup",question:"How does a taller barrier feel in a real human-scale interaction?",detail:"An early cardboard prototype made size and physical form easier to respond to."},
 {number:"03",heading:"Configuration comparison",question:"Is a single- or double-gate approach clearer and more appealing?",detail:"A subsequent prototype compared different configurations before A/B preference testing."},
 {number:"04",heading:"Focused preference tests",question:"Which details make a specific direction easier to choose?",detail:"The team compared sensor position, barrier material, and opening motion."}
];

const revisions=[
 {id:"01",title:"Height & security",decision:"Explored a taller barrier after feedback on the initial concept."},
 {id:"02",title:"Configuration",decision:"Mixed reactions led to a direct single-versus-double comparison."},
 {id:"03",title:"Sensor placement",decision:"A strong preference test pointed toward a top-mounted Clipper sensor."},
 {id:"04",title:"Material & motion",decision:"Tempered glass gained strong support; sliding doors had a smaller preference margin."}
];

function Eyebrow({children}){return <p className="text-[#0072FF] text-xs font-bold uppercase tracking-[.22em]">{children}</p>}
function SectionHeading({number,title,children}){return <div className="max-w-4xl"><Eyebrow>{number}</Eyebrow><h2 className="portfolio-section-heading mt-4 font-bold text-[#111]"><MotionHeadline text={title} variant="section" onScroll/></h2>{children && <p className="mt-5 text-base md:text-lg leading-[1.75] text-[#60707D]">{children}</p>}</div>}

export default function BartCaseStudy(){
 return <article className="mx-auto max-w-[1340px] px-7 md:px-20 pb-24 pt-10 lg:pt-40">
  <Link href="/projects" className="inline-flex text-xs font-semibold uppercase tracking-[.2em] text-[#0072FF] hover:underline underline-offset-4">← All projects</Link>
  <header className="mt-6 lg:mt-12 max-w-5xl">
   <Eyebrow>03 / HUMAN-CENTERED PRODUCT DESIGN · 2019 TEAM PROJECT</Eyebrow>
   <h1 className="portfolio-page-title mt-5 font-bold text-[#111]"><MotionHeadline text="BART" accent="fare gates." variant="caseStudy"/></h1>
   <p className="portfolio-page-lead mt-7 max-w-4xl font-semibold text-[#263443]">What makes a fare gate intuitive for riders?</p>
   <p className="mt-6 max-w-3xl text-base md:text-lg leading-[1.75] text-[#61707C]">As part of a Fall 2019 human-centered design course, our three-person team conducted rider research for BART and explored how to discourage fare evasion while keeping station entry intuitive. We collaborated across research, ideation, physical prototyping, and concept testing, then submitted our findings and gate proposal to BART, which used the team’s work.</p>
  </header>

  <div className="mt-12 grid grid-cols-2 gap-5 border-y border-[#E1E5EA] py-7 text-sm lg:grid-cols-4">
    {[["Project type","School research for BART · Fall 2019"],["My role","Collaborative end-to-end design"],["Methods","Research · Prototyping · A/B tests"],["Team","Chris Cruz · Yuki Zhang · Swathi Ayyagari"]].map(([k,v])=><div key={k}><p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#0072FF]">{k}</p><p className="leading-relaxed text-[#2B3540]">{v}</p></div>)}
  </div>
  <figure className="mt-12">
   <CaseStudyScrollExpand className="overflow-hidden rounded-[28px] border border-[#DFE6EE] bg-[#F3F5F7]">
    <div className="relative aspect-[16/9] w-full overflow-hidden">
     <Image src="/portfolio-media/bart-final-recreated.webp" alt="Recreated presentation image of the Bargate fare-gate concept, with a BART logo and labels identifying the Clipper reader, glass doors, evasion sensor, fare display, and reversible entry sign" fill sizes="(max-width: 767px) 94vw, 1180px" className="object-cover object-center" priority unoptimized/>
    </div>
   </CaseStudyScrollExpand>
   <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#71808E]"><span>Visual recreation of the team’s 2019 Bargate concept, using the original presentation as reference.</span><span>Student proposal shared with BART · Not the installed gate design.</span></figcaption>
  </figure>

  <section aria-labelledby="bart-at-a-glance" className="mt-12 border-y border-[#E0E8F0] py-10 md:py-12">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>Project at a glance</Eyebrow>
        <h2 id="bart-at-a-glance" className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-tight tracking-[-.045em] text-[#152A3D]"><MotionHeadline text={"From rider concerns to a testable gate concept."} variant="section" onScroll/></h2>
      </div>
      <a href="#bart-results" className="text-sm font-semibold text-[#0072FF] hover:underline underline-offset-4">Explore the testing ↗</a>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {[
        {number:"01",label:"Challenge",heading:"Security without confusion",body:"Explore a more secure fare-gate entrance without making everyday station access harder to understand."},
        {number:"02",label:"Approach",heading:"Research → prototype → test",body:"A three-person team synthesized rider concerns, sketched alternatives, built physical mockups, and compared key design choices."},
        {number:"03",label:"Outcome",heading:"Bargate proof of concept",body:"The team submitted its research and fare-gate proposal to BART, which used the work. The specific gate design was not validated in service."}
      ].map(item=><div key={item.number} className="rounded-[18px] border border-[#E0E8F0] bg-white p-6 md:p-7">
        <div className="flex items-center gap-3"><span className="text-xs font-bold text-[#0072FF]">{item.number}</span><span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#82909E]">{item.label}</span></div>
        <h3 className="mt-4 text-lg font-bold tracking-tight text-[#233647]">{item.heading}</h3>
        <p className="mt-3 text-sm leading-[1.8] text-[#617381]">{item.body}</p>
      </div>)}
    </div>
    <div className="mt-6 grid gap-6 overflow-hidden rounded-[18px] border border-[#D9E5F1] bg-[#F6FAFF] p-6 md:grid-cols-[1fr_1.1fr] md:items-center md:p-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#0072FF]">Decision evidence</p>
        <p className="mt-3 text-2xl font-bold leading-tight tracking-[-.04em] text-[#1D3348]">The evidence shaped the details.</p>
        <p className="mt-3 text-sm leading-[1.8] text-[#637685]">The strongest reported preferences favored a top-mounted Clipper reader and tempered-glass barrier. Other choices, especially opening motion, were less decisive.</p>
        <p className="mt-3 text-xs leading-relaxed text-[#7A8A98]">Preferences from a 2019 student concept exercise; not measured station performance.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[{value:"96.2%",label:"Top-mounted reader"},{value:"92.3%",label:"Tempered glass"}].map(item=><div key={item.label} className="rounded-xl border border-[#DDE8F4] bg-white p-5">
          <p className="text-3xl font-bold tabular-nums tracking-[-.045em] text-[#18364F]"><MetricCountUp value={item.value}/></p>
          <p className="mt-2 text-xs leading-relaxed text-[#667988]">{item.label} · participant preference</p>
        </div>)}
      </div>
    </div>
  </section>

  <nav aria-label="Case study sections" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-[#E5EAF0] pb-6 text-sm font-semibold text-[#0072FF]">
   <a className="hover:underline underline-offset-4" href="#bart-challenge">Challenge ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-research">Research ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-prototyping">Prototyping ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-results">Testing ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-final-concept">Final concept ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-features">Interaction ↗</a>
   <a className="hover:underline underline-offset-4" href="#bart-reflection">Reflection ↗</a>
  </nav>

  <section id="bart-challenge" className="scroll-mt-32 mt-20 md:mt-28 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
   <SectionHeading number="01 / The challenge" title="The problem was bigger than a gate."/>
   <div className="space-y-6 text-base md:text-lg leading-[1.8] text-[#53606D]">
    <p>Our research started with the wider experience of riding BART, then narrowed to fare evasion and the point where riders enter a station.</p>
    <p>The design challenge brought competing needs into focus: <strong className="text-[#1F2A35]">entrance security, rider confidence, clarity, and busy-station flow.</strong> A barrier is only useful if paying passengers can understand and use it.</p>
    <blockquote className="border-l-[3px] border-[#0072FF] pl-6 text-xl md:text-2xl font-semibold leading-snug tracking-tight text-[#1B2B3A]">How might we prevent fare evasion by improving entrance-gate security without making the experience harder to navigate?</blockquote>
   </div>
  </section>

  <section id="bart-research" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="02 / Discovery & synthesis" title="Understand behavior before designing a solution.">The team used survey research and affinity mapping to organize rider concerns and narrow a broad transit experience challenge into a testable design direction.</SectionHeading>
   <div className="mt-9 grid gap-4 md:grid-cols-3">
    {researchThemes.map((x,i)=><div key={x.heading} className="rounded-[20px] border border-[#E0E7EE] bg-[#F7FAFD] p-6 md:p-7"><p className="text-xs font-bold text-[#0072FF]">{String(i+1).padStart(2,"0")}</p><h3 className="mt-5 text-xl font-bold tracking-tight text-[#1F2D39]">{x.heading}</h3><p className="mt-3 text-sm leading-[1.75] text-[#61717E]">{x.body}</p></div>)}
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
       <p className="mt-2 text-sm leading-[1.75] text-[#627585]">{item.desc}</p>
       <p className="mt-2 text-xs leading-relaxed text-[#8593A0]">Redrawn for clarity from the 2019 project materials. This is not an original screenshot or new rider research.</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm font-semibold text-[#0072FF]">
       <a href={item.src} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">Open full size ↗</a>
       <a href={item.original} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">Original source ↗</a>
      </div>
     </figcaption>
    </figure>)}
   </div>
   <p className="mt-5 text-sm leading-relaxed text-[#71808B]">The visuals above reproduce only findings and themes supported by the archived 2019 project materials. Exact survey chart values were too blurry to verify, so no new counts or percentages have been introduced. These findings do not demonstrate actual fare-evasion reduction.</p>
  </section>

  <section className="mt-24 md:mt-28">
   <SectionHeading number="03 / Ideation" title="Explore alternatives before committing.">Sketches and dot voting helped the team compare approaches and make the direction more explicit before investing in higher-fidelity prototypes.</SectionHeading>
   <div className="mt-10 grid gap-5 md:grid-cols-[1.2fr_.8fr]">
    <div className="rounded-[24px] border border-[#DDE5ED] bg-[#F5F8FC] p-7 md:p-10">
     <div className="flex items-end justify-between gap-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#0072FF]">Explore</p><span className="text-xs font-medium text-[#8A99A7]">Multiple directions</span></div>
     <figure className="mt-6 overflow-hidden rounded-[18px] border border-[#D8E4F0] bg-white">
      <Image src="/portfolio-media/bart-ideation.webp" alt="Original team ideation sketches showing multiple hand-drawn fare-gate concepts and colorful voting dots" width={400} height={225} sizes="(max-width:767px) 90vw, 520px" className="h-auto w-full object-cover" unoptimized/>
      <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#647587]">Original ideation photograph and concept voting from the project presentation.</figcaption>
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
   <SectionHeading number="04 / Prototype & learn" title="Increase fidelity only when the question demands it.">Storyboards, cardboard models, and later A/B concept comparisons each reduced a different kind of uncertainty.</SectionHeading>
   <div className="mt-10 grid gap-6 md:grid-cols-2">
    {[
      {number:"01",src:"/portfolio-media/bart-archival-storyboard.webp",title:"Storyboard: test the interaction",question:"Could riders understand the proposed entrance?",detail:"The 2019 storyboard was reviewed with 21 participants. The archived presentation described generally favorable impressions of ease of use and perceived safety.",wide:true},
      {number:"02",src:"/portfolio-media/bart-archival-prototype-first.webp",title:"Prototype 01: understand scale",question:"How would a taller barrier feel at human scale?",detail:"A cardboard model gave the team a way to discuss height, accessibility and the physical entry experience.",wide:false},
      {number:"03",src:"/portfolio-media/bart-archival-prototype-second.webp",title:"Prototype 02: compare configurations",question:"Would a different configuration improve the concept?",detail:"An alternative physical layout made the single-versus-double gate tradeoff easier to communicate and test.",wide:false}
    ].map(item=><figure key={item.src} className={`overflow-hidden rounded-[22px] border border-[#DDE6F0] bg-white ${item.wide?"md:col-span-2":""}`}>
      <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open original 2019 archive: ${item.title}`} className="group block bg-[#F6F8FA]">
        <Image src={item.src} alt={item.title+" — original 2019 team project documentation"} width={1400} height={788} sizes={item.wide?"(max-width:767px) 92vw, 1100px":"(max-width:767px) 92vw, 560px"} className="h-auto w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.01]" unoptimized/>
      </a>
      <figcaption className="border-t border-[#E4EBF1] p-6 md:p-7">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#0072FF]">Stage {item.number} · Original project artifact</p>
        <h3 className="mt-3 text-xl font-bold tracking-[-.03em] text-[#1F3345]">{item.title}</h3>
        <p className="mt-3 text-base font-semibold leading-[1.5] text-[#334D60]">{item.question}</p>
        <p className="mt-2 text-sm leading-[1.75] text-[#647887]">{item.detail}</p>
      </figcaption>
    </figure>)}
   </div>
   <div className="mt-6 rounded-[20px] border border-[#D8E5F2] bg-[#F6FAFF] p-6 md:p-8">
     <p className="text-xs font-bold uppercase tracking-[.15em] text-[#0072FF]">How the team moved forward</p>
     <p className="mt-3 max-w-4xl text-base leading-[1.8] text-[#4D6375]">Storyboards tested the intended experience; cardboard prototypes explored scale and physical configuration. The next step was to isolate choices—gate count, reader placement, material and opening motion—in focused preference comparisons.</p>
   </div>
  </section>

  <section id="bart-results" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="05 / Concept testing" title="Turn preference into decisions—not inflated outcomes.">Later tests isolated design choices instead of relying on one broad vote for a finished gate.</SectionHeading>
   <div className="mt-10 grid gap-6 md:grid-cols-2">
     {conceptTestGallery.map((item,i)=>{
       const result=decisionResults[i];
       return <figure key={item.src} className="overflow-hidden rounded-[22px] border border-[#DFE8F0] bg-white">
         <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the recreated ${item.title} comparison`} className="group block overflow-hidden bg-[#F7F9FC]">
           <Image src={item.src} alt={`${item.title}: recreated side-by-side concept comparison from the 2019 study`} width={1400} height={788} sizes="(max-width:767px) 92vw, 560px" className="h-auto w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.01]" unoptimized/>
         </a>
         <figcaption className="border-t border-[#E3EAF0] p-6 md:p-7">
           <div className="flex flex-wrap items-start justify-between gap-4">
             <div>
               <p className="text-xs font-bold uppercase tracking-[.14em] text-[#0072FF]">Design decision {String(i+1).padStart(2,"0")}</p>
               <h3 className="mt-2 text-xl font-bold tracking-[-.025em] text-[#1F3548]">{item.title}</h3>
             </div>
             <p className="text-3xl font-bold tabular-nums tracking-[-.045em] text-[#153954]"><MetricCountUp value={result.value}/></p>
           </div>
           <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#DFEAF6]" aria-hidden="true"><div className="h-full rounded-full bg-[#0072FF]" style={{width:result.value}}/></div>
           <p className="mt-4 text-sm font-semibold text-[#344D61]">Preferred direction: {result.decision}</p>
           <p className="mt-2 text-sm leading-[1.75] text-[#657787]">{result.note}. {result.n}.</p>
           <p className="mt-3 text-xs leading-[1.65] text-[#8493A0]">Concept preference study · Recreated artwork based on archived comparison slides</p>
         </figcaption>
       </figure>;
     })}
   </div>
   <div className="mt-7 rounded-[20px] border-l-4 border-[#0072FF] bg-[#F3F8FD] p-6 md:p-8">
     <h3 className="text-lg font-bold text-[#1D384D]">What these results do—and don't—tell us</h3>
     <p className="mt-3 text-sm leading-[1.8] text-[#536A7B]">These are participants' preferences among proposed design options, not validated reductions in fare evasion, rider errors, or congestion. A 53.8% preference for sliding doors is directional rather than decisive. The archived summary does not establish sample sizes for the material and opening-motion tests.</p>
   </div>
  </section>

  <section className="mt-24 md:mt-28">
   <SectionHeading number="06 / Iteration" title="Every test changed the next decision.">Rather than polishing a single early idea, the project progressed through specific questions.</SectionHeading>
   <div className="mt-10 overflow-hidden rounded-[24px] border border-[#E1E6EB]">
    {revisions.map((x,i)=><div key={x.id} className={`grid gap-4 px-6 py-7 md:grid-cols-[65px_230px_1fr] md:items-center md:gap-8 md:px-9 ${i!==revisions.length-1?"border-b border-[#E2E8EE]":""}`}><span className="text-xs font-bold tracking-widest text-[#0072FF]">V{x.id}</span><h3 className="text-lg font-semibold text-[#1D2E3D]">{x.title}</h3><p className="text-sm leading-[1.7] text-[#687988]">{x.decision}</p></div>)}
   </div>
  </section>

  <section id="bart-final-concept" className="scroll-mt-32 mt-24 md:mt-28">
    <SectionHeading number="07 / Final concept · Bargate" title="A proposed entrance shaped by the evidence.">The team synthesized preferences from iterative concept testing into one proof of concept. The goal was a harder-to-bypass entrance that still presented a clear path for paying riders.</SectionHeading>
    <figure className="mt-10 overflow-hidden rounded-[24px] border border-[#DBE5EE] bg-white">
      <a href="/portfolio-media/bart-final-recreated.webp" target="_blank" rel="noopener noreferrer" className="group block overflow-hidden bg-[#F5F7FA]" aria-label="Open large visual recreation of the final Bargate design">
        <Image src="/portfolio-media/bart-final-recreated.webp" alt="Recreated final 2019 Bargate concept with labeled reader, glass barriers, reversible entry sign, fare display, and evasion sensor" width={1600} height={900} sizes="(max-width:767px) 94vw, 1180px" className="h-auto w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.01]" unoptimized/>
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF0] p-5 md:px-7">
        <p className="max-w-3xl text-xs leading-[1.7] text-[#708391]">Visual recreation of the team's 2019 Bargate proposal, not a manufactured or deployed BART entrance.</p>
        <a href="/portfolio-media/bart-final-recreated.webp" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#0072FF] hover:underline underline-offset-4">View full-size design ↗</a>
      </figcaption>
    </figure>
    <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {[
        {n:"01",title:"Readable tap point",detail:"Top-mounted Clipper reader, favored in the preference comparison."},
        {n:"02",title:"Transparent barrier",detail:"Taller glass doors aim to add resistance while keeping sightlines open."},
        {n:"03",title:"Clear feedback",detail:"A proposed fare-and-balance display on the gate gives visual confirmation."},
        {n:"04",title:"Monitored passage",detail:"A proposed anti-tailgating sensor and reversible direction expand the concept."},
      ].map(item=><div key={item.n} className="rounded-[18px] border border-[#DDE7F0] bg-white p-6">
        <span className="text-xs font-bold tracking-[.15em] text-[#0072FF]">{item.n}</span>
        <h3 className="mt-3 text-base font-bold tracking-[-.02em] text-[#253C50]">{item.title}</h3>
        <p className="mt-2 text-sm leading-[1.75] text-[#637787]">{item.detail}</p>
      </div>)}
    </div>
    <div className="mt-7 flex flex-col gap-5 rounded-[18px] border border-[#E0E8EF] bg-[#F7F9FB] p-5 sm:flex-row sm:items-center md:p-6">
      <a href="/portfolio-media/bart-final-gate.webp" target="_blank" rel="noopener noreferrer" className="block shrink-0 overflow-hidden rounded-lg border border-[#DCE5ED] bg-white sm:w-48" aria-label="Open original 2019 Bargate rendering">
        <Image src="/portfolio-media/bart-final-gate.webp" alt="Original archived 2019 Bargate illustration" width={760} height={428} className="h-auto w-full object-contain" unoptimized/>
      </a>
      <div>
        <p className="text-xs font-bold uppercase tracking-[.13em] text-[#0072FF]">Original project source</p>
        <p className="mt-2 text-sm leading-[1.8] text-[#586D7E]">The original 2019 concept rendering is retained here alongside the larger visual reconstruction so the presentation remains grounded in the team's archival work.</p>
      </div>
    </div>
    <p className="mt-6 text-sm leading-[1.75] text-[#768794]">This is a design proposal. The project did not measure real-world fare-evasion prevention, station throughput, error rates, or accessibility performance.</p>
  </section>

  <section id="bart-features" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="08 / Concept interaction" title="Make the secure path easy to understand.">The proof-of-concept presentation expanded the gate beyond its physical form into the rider's interaction: where to tap, what feedback appears, how the gate opens, and how the passage is monitored.</SectionHeading>
   <div className="mt-10 grid gap-4 md:grid-cols-2">
    {conceptFeatures.map(feature=><article key={feature.index} className="rounded-[22px] border border-[#DCE5F0] bg-white p-7 md:p-8">
     <div className="flex items-center justify-between gap-4"><span className="text-sm font-bold text-[#0072FF]">{feature.index}</span><span className="text-[10px] font-semibold uppercase tracking-wide text-[#758899]">{feature.evidence}</span></div>
     <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#223747]">{feature.heading}</h3>
     <p className="mt-4 text-sm leading-[1.8] text-[#627484]">{feature.text}</p>
    </article>)}
   </div>
   <div className="mt-7 rounded-[22px] border border-[#DFE8F2] bg-[#F5F9FF] p-6 md:p-8">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[#0072FF]">Proposed rider flow · concept, not a verified live interaction</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-4">
     {[["1","Tap","Use the top-mounted Clipper reader"],["2","Confirm","Fare and balance appear on the glass"],["3","Enter","Sliding barrier opens for passage"],["4","Protect","Fare information disappears as the gate opens"]].map(([i,title,detail])=><div key={i} className="relative rounded-xl border border-[#D4E3F5] bg-white px-5 py-5">
      <span className="text-xs font-bold text-[#0072FF]">{i.padStart(2,"0")}</span>
      <p className="mt-3 text-lg font-bold text-[#273C50]">{title}</p>
      <p className="mt-2 text-xs leading-[1.65] text-[#6D8091]">{detail}</p>
     </div>)}
    </div>
   </div>
  </section>

  <section id="bart-real-world-parallel" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="09 / What happened afterward" title="A concept with parallels in BART's next-generation gates.">Our team proposed taller transparent barriers, clear payment interaction, and monitored passage in 2019. Years later, BART deployed a new generation of fare gates addressing some of those same challenges.</SectionHeading>
   <div className="mt-8 grid gap-4 md:grid-cols-2">
    <div className="rounded-[20px] border border-[#DCE5EF] p-6 md:p-8">
     <p className="text-xs font-bold uppercase tracking-[.15em] text-[#0072FF]">Our 2019 academic concept</p>
     <h3 className="mt-3 text-xl font-bold text-[#243C4D]">Bargate proposal</h3>
     <p className="mt-3 text-sm leading-[1.8] text-[#607385]">Taller tempered-glass sliding barriers, a top-mounted Clipper reader, fare feedback, and proposed anti-tailgating detection.</p>
    </div>
    <div className="rounded-[20px] border border-[#DCE5EF] p-6 md:p-8">
     <p className="text-xs font-bold uppercase tracking-[.15em] text-[#0072FF]">BART's publicly documented rollout</p>
     <h3 className="mt-3 text-xl font-bold text-[#243C4D]">Next-generation fare gates · 2025</h3>
     <p className="mt-3 text-sm leading-[1.8] text-[#607385]">Taller transparent swing barriers, mechanical locks, sensor-assisted passage, and modern Clipper-compatible payment. BART reports systemwide installation completed in August 2025.</p>
    </div>
   </div>
   <p className="mt-6 max-w-5xl text-sm leading-[1.85] text-[#627484]">Our team submitted the 2019 research findings and fare-gate proposal to BART, and BART used that school-project work. Years later, BART installed gates addressing some of the same problems. However, the installed system is not our exact design: it uses swing doors and polycarbonate-based barriers rather than our proposed sliding tempered-glass doors. Submission and use of our research do not establish that BART directly implemented our concept; we do not attribute the agency’s operational performance to it.</p>
   <a href="https://www.bart.gov/about/projects/fare-gate" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex text-sm font-semibold text-[#0072FF] underline-offset-4 hover:underline">Source: BART's Next Generation Fare Gates project ↗</a>
  </section>

  <section id="bart-reflection" className="scroll-mt-32 mt-24 md:mt-28">
   <SectionHeading number="10 / Reflection" title="Design is a series of decisions made with evidence.">Working through every phase collaboratively reinforced how research becomes useful when each round informs a more precise design decision.</SectionHeading>
   <div className="mt-10 grid gap-5 md:grid-cols-3">
    {[["What worked","Research, sketches, and increasingly concrete prototypes prevented an early concept from becoming the automatic answer."],["What I would improve","Define behavioral success measures earlier and test accessibility, error states, and rider throughput in addition to preference."],["What comes next","Evaluate a functioning prototype in a real station, observe entry and exit, and measure actual behavior before claiming impact."]].map(([a,b])=><div key={a} className="border-t-2 border-[#0072FF] pt-5"><h3 className="text-lg font-bold text-[#223849]">{a}</h3><p className="mt-3 text-sm leading-[1.8] text-[#667887]">{b}</p></div>)}
   </div>
   <p className="mt-11 max-w-4xl text-lg md:text-xl font-semibold leading-[1.55] tracking-tight text-[#243B4B]">What I carry into product design today is the process: identify the real constraint, make alternatives visible, test assumptions, and use feedback to reduce uncertainty before implementation.</p>
   <p className="mt-7 text-xs leading-relaxed text-[#82909A]">Team Pathfinders: Chris Cruz, Yuki Zhang, and Swathi Ayyagari · WNM 700: Human Centered Design, Fall 2019. The research, ideation, physical prototypes, tests, and final proposal were collaborative school work conducted for and submitted to BART. BART used the team’s work; the prototype was not a verified deployed system.</p>
  </section>

  <div className="mt-20 flex flex-col gap-6 border-t border-[#DCE3EA] pt-10 sm:flex-row sm:items-center sm:justify-between">
   <Link href="/projects" className="text-sm font-semibold text-[#0072FF] hover:underline">← All projects</Link>
   <Link href="/projects/meta-blueprint" className="group text-left sm:text-right"><span className="block text-xs uppercase tracking-[.18em] text-[#8695A2]">Next project</span><span className="mt-2 block text-2xl font-bold text-[#172A3A] transition-colors group-hover:text-[#0072FF]">Meta Blueprint ↗</span></Link>
  </div>
 </article>
}