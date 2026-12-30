import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionHeadline from "@/components/MotionHeadline";
import LabDemo from "@/components/lab/LabDemo";
import DibsCaseStudy from "@/components/lab/DibsCaseStudy";
import styles from "@/components/lab/Lab.module.css";
import { getLabExperiment, labExperiments } from "@/data/labExperiments";

export function generateStaticParams() {
  return labExperiments.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}) {
  const {slug} = await params;
  const experiment = getLabExperiment(slug);
  if (!experiment) return { title: "Page Not Found", description: "This portfolio page does not exist.", robots: { index: false, follow: false }, openGraph: null, twitter: null };
  const title = experiment.title + " | Lab";
  const url = "/lab/" + slug;
  const cover = experiment.media.cover;
  const socialImage = cover ? {url:cover.src,alt:cover.alt || experiment.title} : {url:"/photo/chris-headshot-large.png",width:1254,height:1254,alt:"Portrait of Chris Cruz"};
  return {
    title, description: experiment.description, alternates: {canonical: url},
    openGraph: { title: title + " | Chris Cruz", description: experiment.description, url, images:[socialImage] },
    twitter: { card: cover ? "summary_large_image" : "summary", title: title + " | Chris Cruz", description: experiment.description, images:[socialImage.url] },
  };
}

// The same detail template accepts a working demo, an image or a video.
function ExperimentMedia({experiment}) {
  const media = experiment.media;
  if (media.type === "demo") return <LabDemo demo={media.key}/>;
  if (media.type === "image") return <figure className={styles.mediaFrame}>
    <a href={media.src} aria-label={"Enlarge " + media.alt}><Image src={media.src} alt={media.alt} width={media.width} height={media.height}/></a>
    {media.caption && <figcaption className={styles.mediaCaption}>{media.caption}</figcaption>}
  </figure>;
  if (media.type === "video") return <figure className={styles.mediaFrame}>
    <video controls playsInline preload="metadata" poster={media.poster} aria-label={media.alt || experiment.title}>
      <source src={media.src} type={media.mime || "video/mp4"}/>
      {media.captions && <track src={media.captions} kind="captions" srcLang="en" label="English" default/>}
      Your browser cannot play this video. <a href={media.src}>Open the video</a>.
    </video>
    {media.caption && <figcaption className={styles.mediaCaption}>{media.caption}</figcaption>}
  </figure>;
  return null;
}

export default async function LabExperimentPage({params}) {
  const {slug} = await params;
  const experiment = getLabExperiment(slug);
  if (!experiment) notFound();
  const isDibs = experiment.slug === "dibs-marketplace";
  const index = labExperiments.findIndex(item => item.slug === slug);
  const next = labExperiments.length > 1 ? labExperiments[(index + 1) % labExperiments.length] : null;
  return (
    <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
      <Cursor light/><Navbar/>
      <article id="portfolio-content-start" tabIndex={-1} className={styles.page}>
        <header className={styles.header}>
          <Link href="/lab" className={styles.backLink}><LuArrowLeft aria-hidden="true" size={16}/>Back to Lab</Link>
          <p className={styles.eyebrow}>{experiment.category} / {isDibs ? "Independent prototype · December 2026" : experiment.media.type === "demo" ? "Interactive study" : experiment.media.type === "video" ? "Video study" : "Visual study"}</p>
          <h1 className="portfolio-page-title"><MotionHeadline text={experiment.title}/></h1>
          <p className={styles.intro}>{experiment.description}</p>
          <ul className={styles.detailMeta} aria-label="Key technologies">{experiment.tools.slice(0,2).map(tool => <li key={tool}>{tool}</li>)}</ul>
        </header>
        {isDibs ? <DibsCaseStudy demoUrl={experiment.demoUrl}/> : <>
        <section className={styles.detailSection} aria-labelledby="lab-demo">
          <h2 className="portfolio-section-heading" id="lab-demo">{experiment.media.type === "demo" ? "Try the experiment" : "The experiment"}</h2>
          <ExperimentMedia experiment={experiment}/>
          {experiment.media.transcript && <p>{experiment.media.transcript}</p>}
        </section>
        <section className={styles.detailSection} aria-labelledby="lab-exploration">
          <h2 className="portfolio-section-heading" id="lab-exploration">What I explored &amp; why</h2>
          <p>{experiment.exploration}</p>
        </section>
        <div className={styles.notesGrid}>
          <section className={styles.detailSection} aria-labelledby="lab-approach"><h2 className="portfolio-section-heading" id="lab-approach">How it works</h2><ol>{experiment.approach.map(item => <li key={item}>{item}</li>)}</ol></section>
          <section className={styles.detailSection} aria-labelledby="lab-tools">
            <h2 className="portfolio-section-heading" id="lab-tools">Tools &amp; constraints</h2>
            <ul aria-label="Tools used" className={styles.detailTools}>{experiment.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            {experiment.constraints?.length > 0 && <ul>{experiment.constraints.map(item => <li key={item}>{item}</li>)}</ul>}
          </section>
        </div>
        <section className={styles.detailSection} aria-labelledby="lab-takeaways"><h2 className="portfolio-section-heading" id="lab-takeaways">What I learned</h2><ul>{experiment.takeaways.map(item => <li key={item}>{item}</li>)}</ul>{experiment.application && <p data-practical-application><strong>In practice:</strong> {experiment.application}</p>}</section>
        {experiment.links?.length > 0 && <section className={styles.detailSection}><h2 className="portfolio-section-heading">Explore further</h2><ul>{experiment.links.map(link => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a></li>)}</ul></section>}
        </>}
        <nav className={styles.related} aria-label="More experiments">
          <Link href="/lab"><LuArrowLeft aria-hidden="true" size={16}/>Back to Lab</Link>
          {next && <Link href={"/lab/" + next.slug}>Next: {next.title}<LuArrowRight aria-hidden="true" size={16}/></Link>}
        </nav>
      </article>
      <Footer/>
    </main>
  );
}

