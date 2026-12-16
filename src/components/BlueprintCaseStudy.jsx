import MotionHeadline from "@/components/MotionHeadline";
import BlueprintMetaMark from "./BlueprintMetaMark";
import Image from "next/image";
import Link from "next/link";
import styles from "./BlueprintCaseStudy.module.css";
import CaseStudyScrollExpand from "./CaseStudyScrollExpand";
import MetricCountUp from "./MetricCountUp";
import ProjectCardVideo from "./ProjectCardVideo";
import { ProjectMotionProvider, ProjectPreviewAction } from "./ProjectMotionControls";

const media = "/portfolio-media";
const heroVideo = `${media}/meta-blueprint-card.mp4?v=16bfc8f`;
const heroPoster = `${media}/meta-blueprint-mobile-poster.webp?v=e231252`;
const chapters = [
 { id:"system", aliases:["blueprint-design-guidelines","blueprint-guidelines-heading"], n:"03 / Design system", title:"Build once. Adapt across courses.",
   body:"I used Meta’s existing design guidelines and Figma library as the foundation for reusable learning components. I developed layouts and templates around recurring content needs, so the structure could stay consistent while product imagery, instructional copy and examples changed from course to course.",
   file:"blueprint-design-component-modules.webp", alt:"Blueprint component reference sheet showing a product-platform carousel and iOS and Android interface dimensions", caption:"Component reference: a product-platform carousel and device-specific visual specifications." },
 { id:"implementation", aliases:["cms-course-heading","blueprint-web-experiences","blueprint-web-heading"], n:"04 / Web implementation", title:"From Figma to production.",
   body:"A design system is only valuable if it works in the final experience. For How to create and plan for engaging Instagram posts, I designed instructional visuals and translated the Figma assets into a working CMS course using HTML and CSS. I adapted reusable patterns to the platform and organized content for responsive learning experiences.",
   file:"blueprint-cms-figma-to-cms.webp", alt:"Meta Blueprint Instagram lesson design paired with its CMS implementation", caption:"Actual Figma source assets, CMS markup and rendered course preview — evidence of the design-to-production workflow.", extra:"blueprint-cms-full-course.webp", extraLabel:"Explore the complete published course screenshot" },
 { id:"ai-learning", aliases:["lms-course-heading","blueprint-lms-figma-explorations"], n:"05 / Interactive learning", title:"Making AI advertising easier to follow",
   body:"For Advertising solutions and AI, I designed layouts and visuals for three lessons in Evolve. Diagrams broke down campaign structure and ad delivery. Interactive tabs let learners explore related ideas, and knowledge checks gave them a chance to apply what they learned.",
   file:"blueprint-lms-three-lessons.webp", alt:"Screens from the three Meta Blueprint Evolve lessons on advertising and AI", caption:"Three lessons from the Evolve course.", extra:"blueprint-lms-figma-campaign-structure.webp", extraLabel:"See the campaign structure diagram" },
];

function Figure({file,alt,caption,lead=false,portrait=false,wide=false}) {
 return <figure className={`${styles.figure}${portrait ? ` ${styles.systemFigure}` : ""}`}>
  {lead ? <CaseStudyScrollExpand className={`${styles.image}${wide ? ` ${styles.wideImage}` : ""}`}>
   <Image src={`${media}/${file}`} alt={alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"/>
  </CaseStudyScrollExpand> : <div className={`${styles.image}${portrait ? ` ${styles.portraitImage}` : ""}${wide ? ` ${styles.wideImage}` : ""}`}>
   <Image src={`${media}/${file}`} alt={alt} fill sizes={portrait ? "(max-width: 849px) 90vw, 520px" : "(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"}/>
  </div>}
  <figcaption>{caption}</figcaption>
 </figure>;
}

export default function BlueprintCaseStudy() {
 return <article className={styles.case}>
  <Link href="/projects" className={styles.link}>← All case studies</Link>
  <header className={styles.header}>
   <p className={styles.kicker}>Meta / Published work</p>
   <h1 className={`portfolio-page-title font-semibold ${styles.brandHeading}`}>
    <BlueprintMetaMark className={styles.brandLogo}/>
    <MotionHeadline text="Meta" accent="Blueprint." variant="caseStudy"/>
   </h1>
   <p className={styles.deck}>Designing a scalable learning system for global advertiser education</p>
   <p className={styles.body}>As Meta’s advertising products evolved, its global course library needed clearer, more consistent learning experiences. I built reusable Figma components, translated them into responsive web lessons using HTML/CSS and Evolve, and designed localization-ready visuals. These patterns helped teams reuse layouts, simplify complex concepts and streamline production.</p>
  </header>
  <dl className={styles.facts}>
   <div><dt>My role</dt><dd>Creative Designer · Visual design, design systems and front-end implementation</dd></div>
   <div><dt>Challenge</dt><dd>Make complex advertising concepts easier to learn while keeping a growing course library consistent and easy to update.</dd></div>
   <div><dt>Impact</dt><dd>Reusable course patterns, less repeated production work and published learning experiences for global audiences.</dd></div>
  </dl>
  <dl className={styles.heroMetrics} aria-label="Project scale and reach">
   <div><dt>Courses created across my Meta Blueprint work</dt><dd><MetricCountUp value="60+"/></dd></div>
   <div><dt>Course redesigns supported in the focused redesign initiative</dt><dd><MetricCountUp value="16"/></dd></div>
   <div><dt>Languages supported by localized learning content</dt><dd><MetricCountUp value="20+"/></dd></div>
  </dl>
  <ProjectMotionProvider>
   <figure className={styles.heroShowcase}>
    <div className={styles.heroMedia} data-project-preview="">
     <Image src={heroPoster} alt="Meta Blueprint motion showcase with advertising examples, product interfaces and visual teaching assets" fill unoptimized sizes="(max-width: 767px) 90vw, (max-width: 1300px) 86vw, 1140px"/>
     <ProjectCardVideo src={heroVideo} poster={heroPoster} className={styles.heroVideo}/>
    </div>
    <figcaption className={styles.heroCaption}>
     <div><strong>Selected work across the Blueprint course library.</strong><p>Motion showcase of instructional visuals and product concepts. Any figures shown inside the artwork are illustrative, not measured project outcomes.</p></div>
     <ProjectPreviewAction src={heroVideo} name="Meta Blueprint" className={styles.heroPlayback}/>
    </figcaption>
   </figure>
  </ProjectMotionProvider>
  <nav className={styles.jumps} aria-label="On this page">
   <strong>On this page</strong>
   <a href="#blueprint-challenge" className={styles.link}>The challenge</a>
   <a href="#blueprint-rebrand" className={styles.link}>The rebrand</a>
   {chapters.map((c,i)=><a key={c.id} href={`#${c.id}`} className={styles.link}>{["Figma system","Web implementation","AI learning"][i]}</a>)}
   <a href="#outcome" className={styles.link}>What changed</a>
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
    <p className={styles.body}>The rebrand was more than a visual refresh for our learning content. It was an opportunity to establish a consistent design language across an evolving family of products. My contribution was translating Meta’s brand guidelines into practical, reusable course layouts, instructional visuals and production assets.</p>
   </div>
   <ol className={styles.brandProcess} aria-label="My approach to the rebrand">
    {[
     ["01","Interpret the guidelines","Apply the updated visual direction to educational content, using the existing Meta design standards."],
     ["02","Translate into patterns","Create repeatable templates, product visuals and layouts instead of designing each asset in isolation."],
     ["03","Bring consistency into production","Work with instructional design, brand and legal partners to review and adapt the assets for publication."]
    ].map(([number,title,body])=><li key={number}><span className={styles.kicker} aria-hidden="true">{number}</span><h3>{title}</h3><p>{body}</p></li>)}
   </ol>
   <Figure file="meta-blueprint-gallery.webp" alt="Gallery of Meta Blueprint instructional illustrations and product visuals with consistent color, composition and imagery across multiple topics" caption="Selected Blueprint visuals demonstrate a consistent visual language across different advertising and business-product topics."/>
   <a className={styles.link} href={`${media}/meta-blueprint-gallery.webp`}>View the visual collection at full size ↗</a>
   <div className={styles.designResponse}>
    <p className={styles.kicker}>The design decision</p>
    <p>Keep the visual structure familiar while letting the product story change. Reusable patterns gave the team a common foundation for new courses and future updates.</p>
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
   {c.id === "system" ? <div className={styles.systemLayout}>
    <div className={styles.systemNotes}>
     {[
      ["Reusable learning layouts","Repeatable modules such as the product-platform carousel organize related information while letting the content change."],
      ["Device-specific visual standards","Defined iOS and Android reference dimensions help keep product illustrations consistent across learning materials."],
      ["Built for updates and localization","Editable source files and flexible layouts give teams room to adapt imagery and longer translations without starting from scratch."]
     ].map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}
     <a className={styles.link} href={`${media}/${c.file}`}>View component reference at full size ↗</a>
    </div>
    <Figure file={c.file} alt={c.alt} caption={c.caption} portrait/>
   </div> : <Figure file={c.file} alt={c.alt} caption={c.caption} wide={c.id === "implementation"}/>}
   {c.id === "system" && <div className={styles.designResponse}>
    <p className={styles.kicker}>What this enabled</p>
    <p>A shared starting point for designers and production partners, less repetitive layout work, and a more consistent learning experience across the course library.</p>
   </div>}
   {c.id === "implementation" && <>
    <a className={styles.link} href={`${media}/${c.file}`}>View Figma and CMS evidence at full size ↗</a>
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
     <p className={styles.kicker}>What this enabled</p>
     <p>Design patterns became published experiences rather than remaining static mockups. Reusable assets and implementation patterns gave the team a more consistent foundation for future lessons and updates.</p>
    </div>
   </>}
   {c.extra && <a className={styles.link} href={`${media}/${c.extra}`}>{c.extraLabel}</a>}
  </section>)}
  <section aria-labelledby="outcome" className={styles.outcome}>
   <span id="blueprint-contributions" aria-hidden="true" className={styles.anchor}/>
   <p className={styles.kicker}>06 / Outcome</p>
   <h2 id="outcome" className="portfolio-section-heading font-semibold"><MotionHeadline text={"What changed"} variant="section" onScroll/></h2>
   <p className={styles.body}>The team had reusable starting points instead of recreating common layouts and graphics.</p>
   <dl className={styles.metrics}>
    <div><dt>Course redesigns contributed to</dt><dd><MetricCountUp value="16"/></dd></div>
    <div><dt>Languages supported by localized instructional content</dt><dd><MetricCountUp value="20+"/></dd></div>
   </dl>
  </section>
  <div className={styles.next}>
    <a className={styles.link} href={`${media}/meta-blueprint-gallery.webp`}>See more Blueprint design work</a>
    <Link className={styles.link} href="/creative/raices-real-estate">Next case study: Raíces Real Estate →</Link>
  </div>
 </article>;
}
