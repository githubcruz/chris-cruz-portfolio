import CaseStudyFacts from "./CaseStudyFacts";
import MotionHeadline from "@/components/MotionHeadline";
import BlueprintMetaMark from "./BlueprintMetaMark";
import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { LuArrowDown } from "react-icons/lu";
import NextCaseStudy from "./NextCaseStudy";
import styles from "./BlueprintCaseStudy.module.css";
import CaseStudyScrollExpand from "./CaseStudyScrollExpand";
import MetricCountUp from "./MetricCountUp";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectPreviewAction } from "./ProjectMotionControls";

const media = "/portfolio-media";
const rebrandArtwork = [
 {file:"blueprint-rebrand-before.webp",label:"Before / Facebook Blueprint",alt:"Original Facebook Blueprint learning design before the rebrand"},
 {file:"blueprint-rebrand-after.webp",label:"After / Meta Blueprint",alt:"Meta Blueprint learning design after the rebrand"}
];
const hasRebrandArtwork = () => rebrandArtwork.every(({file}) => existsSync(join(process.cwd(),"public","portfolio-media",file)));
const systemArtwork = [
 {file:"blueprint-design-system.webp",label:"Design foundations",alt:"Meta Blueprint primary and secondary palettes, typography, button colors, photography and digital asset specifications",caption:"Established Meta color, typography and asset standards used as the foundation for Blueprint learning content."},
 {file:"blueprint-evolve-components.webp",label:"Reusable learning components",alt:"Evolve component references for product overviews, grids, cards, tables, accordions, carousels and text alongside product UI",caption:"Reusable Evolve patterns for presenting concepts, comparing information and revealing details. Template copy and imagery demonstrate component flexibility."},
 {file:"blueprint-sizing-web.webp",label:"Responsive course grids",alt:"Course layout references with desktop and mobile column grids, breakpoints, gutters, margins and spacing scales",caption:"Responsive course layout standards: common column grids, spacing and breakpoints for desktop and mobile learning experiences."},
 {file:"blueprint-fictional-brand-library.webp",label:"Fictional brand library",alt:"Twenty fictional brands from diverse industries, pictured with photography and brand marks",caption:"A library of fictional business identities, photography and campaign scenarios helped turn abstract advertising workflows into recognizable examples."}
];
const supportingSystemArtwork = [
 {file:"blueprint-cover-art.webp",label:"Course and lesson cover art",alt:"Cover and brand imagery adapted across LMS course covers, desktop and mobile hero crops, Evolve lessons and CMS navigation",caption:"One visual direction adapted to different cover, hero and navigation formats across the LMS, CMS and Evolve."},
 {file:"blueprint-hero-images.webp",label:"Hero layout templates",alt:"Wireframe hero layouts with image placement variations, gradient treatments and completed example visuals",caption:"Hero layout patterns showing placeholder structures alongside populated visual examples."},
 {file:"blueprint-data-visuals.webp",label:"Data visualization templates",alt:"Illustrative bar, line, pie, donut, bubble and map chart templates",caption:"Reusable chart and map styles for instructional content. All sample data and values are illustrative, not measured project results."},
 {file:"blueprint-sizing-assets.webp",label:"Product asset sizing",alt:"Reference formats for video and image ratios, product interface sizing, and iOS and Android visual specifications",caption:"Production references for image crops, video aspect ratios and device-specific product visuals."}
];
const heroVideo = `${media}/meta-blueprint-card.mp4?v=16bfc8f`;
const heroPoster = `${media}/meta-blueprint-gallery.webp?v=5cee8c7`;
const chapters = [
 { id:"system", aliases:["blueprint-design-guidelines","blueprint-guidelines-heading"], n:"03 / Design system", title:"Build once. Adapt across courses.",
   body:"I used Meta’s existing design guidelines and Figma library as the foundation for reusable learning components. I developed layouts and templates around recurring content needs, so the structure could stay consistent while product imagery, instructional copy and examples changed from course to course."
 },
 { id:"implementation", aliases:["cms-course-heading","blueprint-web-experiences","blueprint-web-heading"], n:"04 / Web implementation", title:"From Figma to production.",
   body:"A design system is only valuable if it works in the final experience. For How to create and plan for engaging Instagram posts, I designed instructional visuals and translated the Figma assets into a working CMS course using HTML and CSS. I adapted reusable patterns to the platform and organized content for responsive learning experiences.",
   extra:"blueprint-cms-full-course.webp", extraLabel:"Explore the complete published course screenshot" },
 { id:"ai-learning", aliases:["lms-course-heading","blueprint-lms-figma-explorations"], n:"05 / Interactive learning", title:"Making AI advertising easier to understand.",
   body:"For Advertising solutions and AI, I designed instructional visuals and interactive layouts across three Evolve lessons. I connected AI and automation to the campaign decisions advertisers already make, using diagrams and familiar product examples to explain complex concepts.",
   file:"blueprint-lms-three-lessons.webp", alt:"Screens from the three Meta Blueprint Evolve lessons on advertising and AI", caption:"Three Evolve lessons covering AI-based advertising, campaign strategies and machine learning." },
];

function Figure({file,alt,caption,lead=false,portrait=false,wide=false,unoptimized=false}) {
 const frameClass = `${styles.image}${portrait ? ` ${styles.portraitImage}` : ""}${wide ? ` ${styles.wideImage}` : ""}`;
 const artwork = <Image src={`${media}/${file}`} alt={alt} fill unoptimized={unoptimized} sizes={portrait ? "(max-width: 849px) 90vw, 520px" : "(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"}/>;
 const label = `Enlarge image: ${alt}`;
 return <figure className={`${styles.figure}${portrait ? ` ${styles.systemFigure}` : ""}`}>
  {lead ? <CaseStudyScrollExpand className={frameClass}>
   <a href={`${media}/${file}`} aria-label={label} aria-haspopup="dialog" className="absolute inset-0 block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#0072FF]">{artwork}</a>
  </CaseStudyScrollExpand> : <a href={`${media}/${file}`} aria-label={label} aria-haspopup="dialog" className={`${frameClass} block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF]`}>{artwork}</a>}
  <figcaption>{caption}</figcaption>
 </figure>;
}

const publishedCourses = [
 {title:"How to create and plan for engaging Instagram posts",href:"https://www.facebook.com/business/learn/lessons/make-ig-posts",contribution:"I designed the instructional visuals and translated Figma assets into a responsive CMS course using HTML and CSS."},
 {title:"Advertising solutions and AI",href:"https://www.facebookblueprint.com/student/path/253144-ai-course",contribution:"I designed instructional visuals and interactive Evolve layouts across three lessons, explaining AI-powered advertising through diagrams and product examples."}
];

const implementationScreens = [
 {file:"blueprint-cms-figma-original.png",title:"Figma source assets",description:"Reusable Instagram interface assets, visual variants and organized source layers for the course.",alt:"Original Figma workspace with the asset layer list and a continuous canvas of Instagram instructional visuals"},
 {file:"blueprint-cms-editor-original.png",title:"CMS implementation",description:"The original CMS editor showing course markup alongside its rendered course preview.",alt:"Original CMS editor with markup on the left and the published Instagram course preview on the right"}
];

function ImplementationEvidence() {
 return <div className={styles.implementationEvidence}>
  {implementationScreens.map(({file,title,description,alt})=><figure className={styles.implementationScreenshot} key={file}>
   <figcaption>
    <div><h3>{title}</h3><p>{description}</p></div>
    <a href={`${media}/${file}`} className={styles.systemArtworkLink} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} screenshot at full size`}>Full size <span aria-hidden="true">↗</span></a>
   </figcaption>
   <a className={styles.implementationImage} href={`${media}/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${title} screenshot`}>
    <Image src={`${media}/${file}`} alt={alt} width={2048} height={1138} sizes="(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px" unoptimized/>
   </a>
  </figure>)}
 </div>;
}

function SystemArtworkFigure({file,label,alt,caption}) {
 return <figure className={styles.systemArtworkFigure}>
  <a href={`${media}/${file}`} className={styles.rebrandImage} aria-label={`View ${label.toLowerCase()} at full size`}>
   <Image src={`${media}/${file}`} alt={alt} fill unoptimized sizes="(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"/>
  </a>
  <figcaption><strong>{label}</strong><span>{caption}</span><a href={`${media}/${file}`} className={styles.systemArtworkLink} aria-label={`Open ${label.toLowerCase()} at full size`}>Full size <span aria-hidden="true">↗</span></a></figcaption>
 </figure>;
}

export default function BlueprintCaseStudy() {
 return <article id="portfolio-content-start" tabIndex={-1} className={styles.case}>
  <Link href="/projects" className={styles.backPill}><span className={styles.backArrow} aria-hidden="true">←</span><span>All case studies</span></Link>
  <div className={styles.opening}>
   <header className={styles.header}>
    <p className={`${styles.kicker} ${styles.heroKicker}`}>Meta / Published work</p>
    <h1 className={`portfolio-page-title font-semibold ${styles.brandHeading}`}>
     <BlueprintMetaMark className={styles.brandLogo}/>
     <MotionHeadline text="Meta" accent="Blueprint." variant="caseStudy"/>
    </h1>
    <p className={styles.deck}>Visual systems for global advertiser education</p>
    <p className={styles.body}>Across a 16-course team refresh, I helped translate Meta’s visual standards into reusable layouts, typography, product illustrations and motion for published responsive learning experiences.</p>
    <p className={styles.openingRole}>Creative Designer <span aria-hidden="true">·</span> Figma <span aria-hidden="true">·</span> HTML/CSS <span aria-hidden="true">·</span> Evolve</p>
   </header>
   <figure className={styles.openingArtwork} data-blueprint-opening-artwork="">
    <div className={styles.openingPair}>
     {[
      ["carousel1.webp", "Markt — advertising creative", "Fictional Markt business with photography, storefront and Instagram advertising visuals", 936],
      ["carousel2.webp", "Lucky Shrub — Instagram shopping", "Fictional Lucky Shrub business with product imagery and Instagram shopping visuals", 943]
     ].map(([file,label,alt,width],index)=><a key={file} href={`${media}/${file}`} aria-label={`Expand ${label}`} aria-haspopup="dialog" className={styles.openingArtLink}>
      <Image src={`${media}/${file}`} alt={alt} width={width} height={1200} priority={index===0} unoptimized sizes="(max-width: 639px) 40vw, (max-width: 1199px) 35vw, 250px"/>
     </a>)}
    </div>
    <figcaption><strong>Selected Blueprint course visuals.</strong> Fictional businesses used to teach advertising and shopping concepts. Select an image to view it at full size.</figcaption>
   </figure>
  </div>
  <dl className={styles.heroMetrics} aria-label="Project scale and reach">
   <div><dt>Courses contributed to across my Meta Blueprint work</dt><dd><MetricCountUp value="60+"/></dd></div>
   <div><dt>Courses redesigned in the team refresh</dt><dd><MetricCountUp value="16"/></dd></div>
   <div><dt>Languages supported by localized learning content</dt><dd><MetricCountUp value="20+"/></dd></div>
  </dl>
  <CaseStudyFacts facts={[
    ["My role","Creative Designer. I owned the visual design, Figma components and assets for the Instagram ad-testing lesson, and contributed to the broader visual system."],
    ["Team","I partnered with instructional design, brand and legal on the lesson and contributed to the broader course refresh."],
    ["What shipped","Responsive CMS lessons, interactive Evolve courses and reusable layouts for localized learning content. Other team members adopted my course hero templates, UI callout components and asset-export workflow."]
  ]}/>
  <a href="#outcome" className={styles.resultsJump}>Results &amp; impact <LuArrowDown aria-hidden="true" size={17}/></a>
  <section className={styles.ownedDecision} aria-labelledby="blueprint-owned-decision">
   <div>
    <p className={styles.kicker}>One design decision</p>
    <h2 id="blueprint-owned-decision" className="portfolio-section-heading font-semibold">Give advertisers one thing to test.</h2>
    <p className={styles.body}>An advertiser can change several things about an Instagram ad at once and still not know what made the difference. In the published ad-testing lesson, I owned the layouts, components and art that made each decision visible.</p>
   </div>
   <figure className={styles.decisionSequence}>
    <ol aria-label="Illustrative ad-testing sequence">
     {["Choose a goal","Change one variable","Read the result"].map((label,index)=><li key={label}><span aria-hidden="true">{index+1}</span>{label}</li>)}
    </ol>
    <figcaption>Illustrative summary of the ad-testing lesson’s learning sequence.</figcaption>
   </figure>
  </section>
  <section className={styles.publishedWork} aria-labelledby="blueprint-published-work">
   <h2 id="blueprint-published-work" className="portfolio-section-heading font-semibold">Published work</h2>
   <p className={styles.body}>Explore two courses I helped bring into production on Meta’s learning platforms.</p>
   <ul className={styles.publishedCourses}>
    {publishedCourses.map(({title,href,contribution})=><li key={href}>
     <h3>{title}</h3>
     <p>{contribution}</p>
     <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on Meta (opens in a new tab)`}>View published course <span aria-hidden="true"> ↗</span></a>
    </li>)}
   </ul>
  </section>
  <ProjectMotionProvider initialPaused>
   <figure id="blueprint-motion-showcase" className={styles.heroShowcase}>
    <div className={styles.heroMedia} data-project-preview="">
     <Image src={heroPoster} alt="Meta Blueprint motion showcase with advertising examples, product interfaces and visual teaching assets" fill unoptimized sizes="(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"/>
     <ProjectCardVideo src={heroVideo} poster={heroPoster} className={styles.heroVideo}/>
     <a href="#blueprint-challenge" className={styles.heroViewLink} aria-label="View Meta Blueprint case study details"><span className={styles.srOnly}>View Meta Blueprint case study details</span></a>
    </div>
    <figcaption className={styles.heroCaption}>
     <div><strong>Selected work across the Blueprint course library.</strong><p>Motion showcase of instructional visuals and product concepts. Any figures shown inside the artwork are illustrative, not measured project outcomes.</p></div>
     <ProjectPreviewAction src={heroVideo} name="Meta Blueprint" className={styles.heroPlayback}/>
    </figcaption>
   </figure>
  </ProjectMotionProvider>
  <nav data-case-study-chapters="" className={styles.chapterNav} aria-label="Jump to a section of this case study">
   <div className={styles.chapterNavHeading}>
    <div><span className={styles.chapterNavEyebrow}>Explore the story</span><strong>On this page<span className={styles.chapterNavDot} aria-hidden="true">.</span></strong></div>
    <span className={styles.chapterNavHint}>Select a chapter to jump ahead <span aria-hidden="true">↓</span></span>
   </div>
   <ol className={styles.chapterNavList}>
    {[
     ["blueprint-challenge","The challenge"],
     ["blueprint-rebrand","The rebrand"],
     ["system","Figma system"],
     ["implementation","Web implementation"],
     ["ai-learning","AI learning"],
     ["blueprint-motion","Motion design"],
     ["blueprint-localization","Localization"],
     ["blueprint-collaboration","Collaboration"],
     ["outcome","Results & impact"],
     ["blueprint-reflection","Reflection"]
    ].map(([id,label],index)=><li key={id}><a data-chapter-label={label} href={`#${id}`} className={styles.chapterNavLink}><span className={styles.chapterNavNumber}>{String(index+1).padStart(2,"0")}</span><span>{label}</span><span className={styles.chapterNavArrow} aria-hidden="true">↓</span></a></li>)}
   </ol>
  </nav>
  <section className={styles.chapter} aria-labelledby="blueprint-challenge">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>01 / The challenge</p><h2 id="blueprint-challenge" className="portfolio-section-heading font-semibold"><MotionHeadline text="Make complexity easier to learn." variant="section" onScroll/></h2></div>
    <p className={styles.body}>Meta Blueprint needed to explain evolving advertising products to businesses with different levels of experience. As the course library grew and the brand evolved, the challenge was to make each lesson clear and consistent without rebuilding the same design elements every time.</p>
   </div>
   <div className={styles.challengeGrid}>
    {[
     ["01","Complex product information","Turn advertising workflows and AI concepts into clear visual examples, step-by-step lessons and purposeful interactions."],
     ["02","Consistency at scale","Translate brand guidelines into reusable components that work across different courses, web layouts and learning platforms."],
     ["03","Global production","Design flexible layouts and editable assets for localization, product updates and cross-functional reviews."]
    ].map(([number,title,body])=><div key={number} className={styles.challengeItem}>
     <span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p>
    </div>)}
   </div>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>My design approach</p>
    <p>Build reusable patterns for recurring learning needs, then adapt the content to each product. This connected visual design, responsive implementation and localization instead of treating them as separate deliverables.</p>
   </div>
  </section>
  <section className={styles.chapter} aria-labelledby="blueprint-rebrand">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>02 / Brand evolution</p><h2 id="blueprint-rebrand" className="portfolio-section-heading font-semibold"><MotionHeadline text="From Facebook to Meta Blueprint." variant="section" onScroll/></h2></div>
    <p className={styles.body}>The team needed a consistent learning experience across a growing course library. I translated existing brand guidelines into reusable course layouts, instructional visuals and production assets, contributing to a 16-course team refresh.</p>
   </div>
   <ol className={styles.brandProcess} aria-label="My approach to the rebrand">
    {[
     ["01","Interpret the guidelines","Apply the updated visual direction to educational content, using the existing Meta design standards."],
     ["02","Translate into patterns","Create repeatable templates, product visuals and layouts instead of designing each asset in isolation."],
     ["03","Bring consistency into production","Work with instructional design, brand and legal partners to review and adapt the assets for publication."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
   {hasRebrandArtwork() && <div className={styles.rebrandComparison}>
    <p className={styles.kicker}>Visual comparison</p>
    <div className={styles.rebrandGrid}>
     {rebrandArtwork.map(({file,label,alt})=><figure key={file} className={styles.rebrandFrame}>
      <figcaption>{label}</figcaption>
      <a href={`${media}/${file}`} className={styles.rebrandImage} aria-label={`View ${label} artwork at full size`}>
       <Image src={`${media}/${file}`} alt={alt} fill sizes="(max-width: 699px) 90vw, (max-width: 1300px) 43vw, 560px"/>
      </a>
     </figure>)}
    </div>
    <p className={styles.rebrandCaption}>Selected original learning-design examples from the brand transition. Select either image to inspect the full-size artwork.</p>
   </div>}
   <Figure wide unoptimized file="meta-blueprint-gallery.webp?v=5cee8c7" alt="Gallery of Meta Blueprint instructional illustrations and product visuals with consistent color, composition and imagery across multiple topics" caption="Selected Blueprint visuals demonstrate a consistent visual language across different advertising and business-product topics."/>
   <a className={styles.link} href={`${media}/meta-blueprint-gallery.webp?v=5cee8c7`}>View the visual collection at full size ↗</a>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>Decisions I helped establish</p>
    <p>Keep the visual structure familiar while letting the product story change. I helped resolve choices around background colors and gradients, icon colors, cutout imagery, UI callouts and hero images. For hero imagery, I helped implement background removal and visual treatments. I helped establish conventions for icon size, color and usage across courses, explored infographic sizing and colors, and refined UI callouts. I worked on component and asset sizing to target faster loading without sacrificing visual quality. Other team members adopted Figma design resources I introduced: course hero templates, UI callout components and the asset-export workflow.</p>
   </div>
  </section>
  {chapters.map(c=><section className={styles.chapter} key={c.id} aria-labelledby={c.id}>
   {c.aliases.map(id=><span key={id} id={id} aria-hidden="true" className={styles.anchor}/>)}
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>{c.n}</p><h2 id={c.id} className="portfolio-section-heading font-semibold"><MotionHeadline text={c.title} variant="section" onScroll/></h2></div>
    <p className={styles.body}>{c.body}</p>
   </div>
   {c.id === "implementation" && <ol className={styles.productionFlow} aria-label="My design-to-production workflow">
    {[
     ["01","Structure the lesson","Collaborate with instructional designers to organize learning goals, content hierarchy and product examples."],
     ["02","Design in Figma","Develop reusable layouts, instructional visuals and editable product UI assets."],
     ["03","Implement in the CMS","Translate layouts into working web lessons using HTML/CSS and platform-supported components."],
     ["04","Review and publish","Refine responsive layouts, visual consistency and content with cross-functional partners before publication."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>}
   {c.id === "system" ? <>
    <div className={styles.systemArtworkCollection}>
     {systemArtwork.map(artwork=><SystemArtworkFigure key={artwork.file} {...artwork}/>)}
    </div>
    <div className="mt-8">
     <h3 className="text-xl font-semibold tracking-tight">Brand storytelling in practice</h3>
     <p className={styles.body}>Fictional brands gave instructional content recognizable visual contexts: Markt for advertising creative, Lucky Shrub for Instagram shopping, and Little Lemon for WhatsApp Business. These examples show how product UI, photography, layout and typography work together across different business stories.</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-3">
      {[
       ["carousel1.webp","Markt — advertising creative"],
       ["carousel2.webp","Lucky Shrub — Instagram shopping"],
       ["carousel5.webp","Little Lemon — WhatsApp Business"]
      ].map(([file,label])=><figure key={file} className="min-w-0">
       <a href={`${media}/${file}`} className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-[#DFE5EB] bg-white" aria-label={`View ${label} at full size`}>
        <Image src={`${media}/${file}`} alt={label+" instructional artwork"} fill unoptimized sizes="(max-width: 639px) 90vw, 30vw" className="object-contain"/>
       </a>
       <figcaption className="mt-2 text-sm font-semibold text-[#536273]">{label}</figcaption>
      </figure>)}
     </div>
    </div>
    <details className={styles.systemArtworkDetails}>
     <summary><span><strong>More visual &amp; production templates</strong><span className={styles.systemArtworkHint}>Cover art, hero layouts, data visualizations and asset sizing</span></span><span className={styles.systemArtworkToggle} aria-hidden="true"></span></summary>
     <div className={styles.systemArtworkCollection}>
      {supportingSystemArtwork.map(artwork=><SystemArtworkFigure key={artwork.file} {...artwork}/>)}
     </div>
    </details>
   </> : c.id === "implementation" ? <ImplementationEvidence/> : null}
   {c.id === "system" && <div className={styles.designResponse}>
    <p className={styles.kicker}>Team adoption</p>
    <p>The reusable resources gave designers and production partners a common starting point. The goal was to reduce repeated layout work while keeping lessons consistent.</p>
   </div>}
   {c.id === "implementation" && <>
    <div className={styles.productionDecisions}>
     <p className={styles.kicker}>Design decisions in practice</p>
     <h3>Make long lessons easier to navigate.</h3>
     <dl className={styles.decisionList}>
      <div><dt>Content hierarchy</dt><dd>Course overview, learning goals and a table of contents establish a clear path through the lesson.</dd></div>
      <div><dt>Modular interactions</dt><dd>Cards, carousels and expandable sections organize related concepts and reveal detail when needed.</dd></div>
      <div><dt>Visual teaching</dt><dd>Product UI examples illustrate the steps learners need to recognize and apply in the real product.</dd></div>
     </dl>
    </div>
    <Figure lead wide file="blueprint-cms-course-spotlight.webp" alt="Published course screens showing the Instagram lesson introduction, instructional visuals, modules, and course recap" caption="Published Instagram course: entry and navigation, modular interactions, instructional visuals, and recap with FAQs."/>
    <div className={styles.designResponse}>
     <p className={styles.kicker}>Published implementation</p>
     <p>Design patterns became published experiences rather than remaining static mockups. Reusable assets and implementation patterns gave the team a more consistent foundation for future lessons and updates.</p>
    </div>
   </>}
   {c.id === "ai-learning" && <>
    <figure className={styles.campaignMap}>
     <figcaption className={styles.campaignHeader}>
      <h3>Campaign structure in Meta Ads Manager</h3>
      <p>Three levels of decisions, from the campaign objective to the ad creative.</p>
     </figcaption>
     <ol className={styles.campaignLevels} aria-label="Campaign hierarchy">
      {[
       {level:"Campaign",decisions:["Buying type","Objective"],description:"Define the campaign goal and choose a manual or automated setup where available."},
       {level:"Ad set",decisions:["Budget","Audience","Placements"],description:"Set the delivery parameters, with opportunities to use automation."},
       {level:"Ad",decisions:["Format","Creative","Copy"],description:"Build the ad and choose creative options, including Advantage+ creative where available."}
      ].map(({level,decisions,description})=><li key={level} className={styles.campaignLevel}>
       <h4>{level}</h4>
       <ul className={styles.campaignDecisions} aria-label={level+" settings"}>{decisions.map(decision=><li key={decision}>{decision}</li>)}</ul>
       <p>{description}</p>
      </li>)}
     </ol>
     <p className={styles.campaignSourceNote}>Responsive presentation adapted from the published instructional diagram below.</p>
    </figure>
    <details className={styles.systemArtworkDetails}>
     <summary><span><strong>View original published diagram</strong><span className={styles.systemArtworkHint}>Original Evolve course artwork</span></span><span className={styles.systemArtworkToggle} aria-hidden="true"></span></summary>
     <figure className={styles.evolveDiagram}>
      <a href={`${media}/blueprint-evolve-campaign-diagram.webp`} target="_blank" rel="noopener noreferrer" aria-label="Open the published campaign diagram at full size">
       <Image src={`${media}/blueprint-evolve-campaign-diagram.webp`} alt="Original Evolve diagram linking campaign, ad set, and ad levels to Ads Manager settings" width={812} height={464} unoptimized/>
      </a>
      <figcaption><a className={styles.link} href={`${media}/blueprint-evolve-campaign-diagram.webp`} target="_blank" rel="noopener noreferrer">Open original artwork at full size ↗</a></figcaption>
     </figure>
    </details>
    <details className={styles.systemArtworkDetails}>
     <summary><span><strong>View all three lessons</strong><span className={styles.systemArtworkHint}>Full Evolve screens from the course</span></span><span className={styles.systemArtworkToggle} aria-hidden="true"></span></summary>
     <ol className={styles.brandProcess} aria-label="Three-part AI learning journey">
    {[
     ["01","AI-based advertising","Introduce AI and machine learning through familiar advertising examples and Meta Advantage+ automation."],
     ["02","Campaign strategies","Connect the concepts to campaign objectives, budgets, audiences, placements and creative decisions."],
     ["03","Machine learning","Explain how the ad delivery system uses machine learning, with diagrams that make abstract processes visible."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
     <Figure file={c.file} alt={c.alt} caption={c.caption} wide/>
     <a className={`${styles.link} ${styles.evolveArchiveLink}`} href={`${media}/${c.file}`}>Open the lesson screenshots at full size ↗</a>
    </details>
   </>}
   {c.extra && <a className={styles.link} href={`${media}/${c.extra}`}>{c.extraLabel}</a>}
  </section>)}
  <section className={styles.chapter} aria-labelledby="blueprint-motion">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>06 / Motion and visual storytelling</p><h2 id="blueprint-motion" className="portfolio-section-heading font-semibold"><MotionHeadline text="Show how it works." variant="section" onScroll/></h2></div>
    <p className={styles.body}>Some advertising workflows are easier to explain through movement than through a static screenshot. I produced motion graphics and instructional video assets to illustrate product interactions and technical concepts, connecting visual storytelling with the learning experience.</p>
   </div>
   <ol className={styles.brandProcess} aria-label="My approach to instructional motion">
    {[
     ["01","Define the story","Identify the action or concept the learner needs to understand, then organize the explanation into a clear visual sequence."],
     ["02","Animate with purpose","Use timing, transitions and visual emphasis to guide attention through product interfaces and processes."],
     ["03","Prepare for production","Keep assets editable and adaptable for product updates, instructional review and localization."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
   <div className={styles.productionDecisions}>
    <p className={styles.kicker}>Design decisions in practice</p>
    <h3>Use motion when it adds meaning.</h3>
    <dl className={styles.decisionList}>
     <div><dt>Product walkthroughs</dt><dd>Show the order of actions and where to focus when explaining a workflow.</dd></div>
     <div><dt>Abstract concepts</dt><dd>Reveal relationships over time when a single diagram would be too dense.</dd></div>
     <div><dt>Static alternatives</dt><dd>Keep diagrams and illustrations when learners need time to inspect details at their own pace.</dd></div>
    </dl>
   </div>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>Motion for learning</p>
    <p>Instructional teams could communicate product behavior through a combination of still visuals and video, with assets designed to support adaptation across languages.</p>
   </div>
   <a className={styles.link} href="#blueprint-motion-showcase">Revisit the portfolio motion showcase ↑</a>
  </section>
  <section className={styles.chapter} aria-labelledby="blueprint-localization">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>07 / Global localization</p><h2 id="blueprint-localization" className="portfolio-section-heading font-semibold"><MotionHeadline text="Design for a global audience." variant="section" onScroll/></h2></div>
    <p className={styles.body}>A learning experience needs to work beyond its original language. At Meta Blueprint, I designed instructional visuals and motion assets supporting localization into 20+ languages. I accounted for text expansion, editable source files and consistent visual hierarchy early in the design process, rather than treating translation as a final layout change.</p>
   </div>
   <ol className={styles.brandProcess} aria-label="My localization design approach">
    {[
     ["01","Design for flexibility","Allow layouts and text containers to accommodate different copy lengths while preserving readability and hierarchy."],
     ["02","Make assets adaptable","Maintain organized, editable design and motion files so localized copy and product visuals can be updated without rebuilding the asset."],
     ["03","Review with localization partners","Collaborate with localization and instructional teams to preserve the meaning, visual consistency and accuracy of the learning content."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
   <div className={styles.productionDecisions}>
    <p className={styles.kicker}>Design decisions in practice</p>
    <h3>One system, room for different languages.</h3>
    <dl className={styles.decisionList}>
     <div><dt>Text expansion</dt><dd>Use flexible spacing and wrapping so longer translations do not require a separate design for every language.</dd></div>
     <div><dt>Visual storytelling</dt><dd>Use product examples, diagrams and motion to communicate concepts alongside written explanations.</dd></div>
     <div><dt>Reusable source assets</dt><dd>Keep common visual elements consistent while allowing language-specific content to change.</dd></div>
    </dl>
   </div>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>Localization at scale</p>
    <p>Localization partners could adapt instructional assets for international audiences using a shared visual foundation. The 20+ languages reflect the reach of the localized content I supported, rather than a claim that I personally translated it.</p>
   </div>
  </section>
  <section className={styles.chapter} aria-labelledby="blueprint-collaboration">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>08 / Cross-functional collaboration</p><h2 id="blueprint-collaboration" className="portfolio-section-heading font-semibold"><MotionHeadline text="Connecting teams, from concept to launch." variant="section" onScroll/></h2></div>
    <p className={styles.body}>My role connected product knowledge, instructional design, visual systems and production. I worked with stakeholders throughout the course development process to keep technical information accurate, learning experiences clear and published assets aligned with Meta’s brand.</p>
   </div>
   <ol className={styles.productionFlow} aria-label="Cross-functional production workflow">
    {[
     ["01","Product and technical teams","Clarify evolving features, product behavior and accurate UI examples."],
     ["02","Instructional designers","Align visual explanations with learning objectives, storyboards and lesson structure."],
     ["03","Brand and legal","Review visual consistency, product representation and required approvals."],
     ["04","Localization and production","Prepare adaptable assets, implement course patterns and address feedback before publication."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
   <div className={styles.productionDecisions}>
    <p className={styles.kicker}>Collaboration in practice</p>
    <h3>Explaining evolving WhatsApp Business features.</h3>
    <p className={styles.body}>When WhatsApp Business introduced or updated features for small businesses, I worked with product and technical partners to clarify how the features operated and which interface states needed to be represented. I translated that information into clear product visuals and learning flows, coordinating with instructional designers so the published material reflected the intended workflow.</p>
   </div>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>Review and publication</p>
    <p>We checked product behavior, visual standards and approval requirements before publication.</p>
   </div>
  </section>
  <section aria-labelledby="outcome" className={styles.outcome}>
   <span id="blueprint-contributions" aria-hidden="true" className={styles.anchor}/>
   <p className={styles.kicker}>09 / Results and impact</p>
   <h2 id="outcome" tabIndex={-1} className={`portfolio-section-heading font-semibold ${styles.outcomeHeading}`}><MotionHeadline text="A stronger foundation for" accent="learning at scale." variant="section" onScroll/></h2>
   <p className={styles.body}>My work connected reusable design patterns with production-ready learning experiences. Instead of recreating common layouts and graphics for every lesson, teams had a shared foundation they could adapt across products, platforms and languages.</p>
   <div className={styles.impactHighlight}>
    <p className={styles.kicker}>A pattern that shipped</p>
    <h3>Teach the workflow with the product on screen.</h3>
    <p>In the separate Instagram content-planning course, I carried Figma assets into the published CMS lesson. The lesson used product UI examples alongside step-by-step instruction, with responsive HTML/CSS layouts for different screen sizes.</p>
   </div>
   <div className={styles.productionDecisions}>
    <p className={styles.kicker}>What changed</p>
    <dl className={styles.decisionList}>
     <div><dt>Consistent design</dt><dd>Common visual patterns gave new and updated courses a recognizable design language.</dd></div>
     <div><dt>Production-ready experiences</dt><dd>Figma components and instructional visuals carried through to published CMS and Evolve lessons.</dd></div>
     <div><dt>Global adaptability</dt><dd>Flexible layouts and editable source assets supported localization and ongoing product updates.</dd></div>
    </dl>
   </div>
   <p className={styles.kicker}>Production scope</p>
   <dl className={styles.metrics}>
    <div><dt>Courses contributed to across my Blueprint work</dt><dd><MetricCountUp value="60+"/></dd></div>
    <div><dt>Courses redesigned in the team refresh</dt><dd><MetricCountUp value="16"/></dd></div>
    <div><dt>Languages supported by localized instructional content</dt><dd><MetricCountUp value="20+"/></dd></div>
   </dl>
   <p className={styles.scopeNote}>These figures describe the scale of my contributions, the team’s redesign and localization support. They are not measured changes in learner engagement, course completion or publishing speed.</p>
  </section>
  <section className={styles.chapter} aria-labelledby="blueprint-reflection">
   <div className={styles.chapterIntro}>
    <div><p className={styles.kicker}>10 / Reflection</p><h2 id="blueprint-reflection" className="portfolio-section-heading font-semibold"><MotionHeadline text="Design beyond the" accent="individual screen." variant="section" onScroll/></h2></div>
    <p className={styles.body}>My experience at Meta Blueprint reinforced that good design must work for the people using it and the teams responsible for maintaining it. I learned to balance clarity, consistency and technical constraints while carrying ideas from concept into production.</p>
   </div>
   <dl className={styles.decisionList}>
    <div><dt>Start with understanding</dt><dd>Clarify what people need to learn before deciding how an interface, diagram or interaction should look.</dd></div>
    <div><dt>Design for change</dt><dd>Build flexible patterns that can evolve with products, languages and team needs.</dd></div>
    <div><dt>Close the production loop</dt><dd>Consider implementation and review early so the intended design survives the journey into a published experience.</dd></div>
   </dl>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>Looking ahead</p>
    <p>For future projects, I would connect design-system improvements more directly to learner feedback and production benchmarks, making it easier to evaluate both the user experience and the efficiency of the system.</p>
   </div>
  </section>
  <p className="mt-10"><a className={styles.link} href={`${media}/meta-blueprint-gallery.webp?v=5cee8c7`}>See more Blueprint design work ↗</a></p>
  <NextCaseStudy current="meta-blueprint"/>
 </article>;
}
