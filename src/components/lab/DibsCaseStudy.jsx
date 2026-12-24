import Image from "next/image";
import styles from "./DibsCaseStudy.module.css";

const media = "/portfolio-media/dibs/";
const screenshots = {
  desktop: ["explore-desktop.webp", 753, 608, "Refined desktop Dibs marketplace grid with search, local categories, prices and listing photos"],
  mobile: ["explore-mobile.webp", 201, 757, "Refined mobile Dibs marketplace with two-column item cards and five navigation destinations"],
  before: ["cards-before.webp", 479, 174, "Initial cards with condition badges placed over listing photographs"],
  after: ["cards-after.webp", 479, 173, "Refined cards with condition badges removed from photos and clear prices below"],
  detail: ["listing-detail.webp", 406, 522, "Desktop chair listing concept with photo gallery, price, seller details and message and offer actions"],
  offers: ["offers-desktop.webp", 408, 328, "Desktop inbox concept with the same chair listing, sample message thread and an eighty-dollar counteroffer"],
  sell: ["smart-sell-desktop.webp", 707, 370, "Early selling concept where the empty upload area incorrectly shows a chair and eighty-five-dollar price in the preview"],
};
const tokens = [
  ["Electric lime", "#D4F542"], ["Forest ink", "#17251C"], ["Canvas", "#F7F8F2"], ["Surface", "#FFFFFF"], ["Border", "#E5E8DF"],
];
function Screen({name, label, caption, className = ""}) {
  const [file,width,height,alt] = screenshots[name];
  return (
    <figure className={`${styles.screen} ${className}`}>
      <a className={styles.imageLink} href={media + file} aria-label={"View full-size image: " + alt}>
        <Image src={media + file} alt={alt} width={width} height={height} unoptimized/>
      </a>
      <figcaption><strong>{label}</strong>{caption && <span>{caption}</span>}</figcaption>
    </figure>
  );
}
function Section({id, number, title, children}) {
  return <section className={styles.section} aria-labelledby={id}><p className={styles.kicker}>{number}</p><h2 id={id}>{title}</h2>{children}</section>;
}

export default function DibsCaseStudy() {
  return (
    <div className={styles.caseStudy}>
      <div className={styles.summary}>
        <div><span>Role</span><strong>Independent design exploration</strong></div>
        <div><span>Tools</span><strong>ChatGPT &amp; Google Stitch</strong></div>
        <div><span>Status</span><strong>AI-assisted concept · not launched</strong></div>
      </div>
      <div className={styles.hero}>
        <div className={styles.heroTitle}><span aria-hidden="true" className={styles.mark}>dibs.</span><div><p>Good finds go fast.</p><span>Local marketplace concept</span></div></div>
        <div className={styles.heroScreens}>
          <Screen name="desktop" label="Desktop Explore" caption="Refined early concept"/>
          <Screen name="mobile" label="Mobile Explore" caption="Refined early concept" className={styles.phone}/>
        </div>
      </div>
      <p className={styles.sourceNote}>Cropped from my original Google Stitch iteration captures. All listings, names, prices and conversations shown are sample content.</p>

      <Section id="dibs-brief" number="01 / The brief" title="Make local discovery feel simpler.">
        <p>I started Dibs to explore how familiar marketplace patterns could feel less cluttered. Instead of adding a social feed or complex checkout, I scoped the experience around finding, saving, selling and arranging a pickup. The hypothesis: fewer competing choices and clearer item details could make each task more approachable.</p>
        <div className={styles.principles}>
          <div><strong>Browse first</strong><p>Keep search, filters and nearby items available before sign-in.</p></div>
          <div><strong>Keep it local</strong><p>Show approximate distance and location without exposing a home address.</p></div>
          <div><strong>Make selling obvious</strong><p>Give Sell its own place alongside Explore, Saved, Inbox and Profile.</p></div>
        </div>
      </Section>

      <Section id="dibs-system" number="02 / Visual system" title="A little more personality, less noise.">
        <p>I chose the short, conversational name Dibs and an electric-lime direction over the initial blue idea. I refined the palette and type pairing into a v1.0 specification: a friendly headline face, practical UI type and subtle neutral surfaces. Lime is reserved for actions and selection rather than every card.</p>
        <div className={styles.system}>
          <div className={styles.swatches} aria-label="Dibs v1.0 color palette">
            {tokens.map(([name,hex]) => <div key={hex} className={styles.swatch}><span style={{backgroundColor:hex}} aria-hidden="true"/><strong>{name}</strong><code>{hex}</code></div>)}
          </div>
          <div className={styles.typography}><div><span>Headlines</span><strong>Plus Jakarta Sans</strong></div><div><span>Interface &amp; body</span><strong>Geist</strong></div></div>
        </div>
        <p className={styles.sourceNote}>Current design specification. The first Explore captures above predate these final token choices.</p>
      </Section>

      <Section id="dibs-iteration" number="03 / Iteration" title="Let the photography do the talking.">
        <p>In the first generation, condition badges competed with the item photography. I directed a refinement pass that removed floating condition pills, strengthened the price hierarchy and kept the save control in a consistent corner. The comparison shows one small decision carried across the responsive grid.</p>
        <div className={styles.twoUp}>
          <Screen name="before" label="Before · first generation" caption="Condition labels sit directly on the photographs."/>
          <Screen name="after" label="After · refinement" caption="Cleaner photographs and a more consistent reading order."/>
        </div>
      </Section>

      <Section id="dibs-buyer" number="04 / Buyer journey" title="From a good find to a conversation.">
        <p>To keep one coherent example across screens, I carried the sample oak chair from the marketplace into listing detail and messaging. The detail concept focuses on item photos, the asking price and seller context; structured offers make the next decision more explicit without treating acceptance as a completed sale.</p>
        <div className={styles.journey} aria-label="Proposed buyer journey"><span>Explore</span><span aria-hidden="true">→</span><span>Listing detail</span><span aria-hidden="true">→</span><span>Message or offer</span></div>
        <div className={styles.twoUp}>
          <Screen name="detail" label="Listing detail" caption="The item, price and primary next action stay visible."/>
          <Screen name="offers" label="Messaging &amp; offers" caption="A structured counteroffer keeps the item and conversation in context."/>
        </div>
      </Section>

      <Section id="dibs-seller" number="05 / Seller journey" title="AI should assist, not decide.">
        <p>Smart Sell explores three steps: photos, editable item details, and review before publishing. AI suggestions are optional; manual entry remains available, and the seller retains control of condition and price. An early generated screen exposed a real design issue: the listing preview showed a chair and a price before any photo had been selected.</p>
        <div className={styles.seller}>
          <Screen name="sell" label="Early Smart Sell concept" caption="Empty upload and prefilled preview contradict each other."/>
          <div className={styles.callout}><span>Review finding</span><h3>Don’t make up a listing.</h3><p>I specified an honest empty preview, AI suggestions only after a photo is selected, and a manual path. The later Stitch pass reported these corrections; I still need to verify them in the prototype.</p></div>
        </div>
      </Section>

      <Section id="dibs-reflection" number="06 / Reflection & next steps" title="A concept is a starting point, not a result.">
        <p>Stitch accelerated the screen exploration. My design work was in setting the brief, selecting the identity, directing iterations and identifying UX gaps. I froze the feature scope so the next step is verification, not generating more screens.</p>
        <div className={styles.principles}>
          <div><strong>Buyer walkthrough</strong><p>Use sample data to find a nearby item, save it and initiate an offer.</p></div>
          <div><strong>Seller walkthrough</strong><p>Compare manual and AI-assisted listing paths, drafts and error recovery.</p></div>
          <div><strong>Accessibility checks</strong><p>Check mobile layouts, keyboard focus, dialogs and contrast before export.</p></div>
        </div>
        <p className={styles.status}>Independent exploration, December 2026. The prototype uses simulated interactions; no real marketplace, backend, user testing or measured business outcomes are claimed.</p>
      </Section>
    </div>
  );
}
