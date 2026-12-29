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
  conversation_mobile: ["high-fidelity/conversation_mobile.webp",390,884,"Mobile conversation showing an eighty-dollar counteroffer for the sample oak chair"],
  create_listing_desktop: ["high-fidelity/create_listing_desktop.webp",1280,1024,"Desktop add-photos step with an empty listing preview and disabled AI action"],
  create_listing_mobile: ["high-fidelity/create_listing_mobile.webp",390,884,"Mobile add-photos step with an empty upload area and disabled AI details button"],
  create_listing_tablet: ["high-fidelity/create_listing_tablet.webp",768,1024,"Tablet add-photos workflow with an empty preview and manual entry"],
  explore_marketplace_desktop: ["high-fidelity/explore_marketplace_desktop.webp",1440,1164,"Desktop Explore with four-column photo-led grid, local filters and save controls"],
  explore_marketplace_mobile: ["high-fidelity/explore_marketplace_mobile.webp",390,1443,"Mobile Explore with two-column grid and fixed navigation in a long capture"],
  explore_marketplace_tablet: ["high-fidelity/explore_marketplace_tablet.webp",768,1024,"Tablet Explore with three-column marketplace grid and compact toolbar"],
  inbox_mobile: ["high-fidelity/inbox_mobile.webp",390,935,"Mobile inbox showing pending, accepted, sold and expired offer summaries"],
  listing_detail_desktop: ["high-fidelity/listing_detail_desktop.webp",1280,1645,"Desktop chair detail with image gallery, price, seller summary and separate message and offer actions"],
  listing_detail_mobile: ["high-fidelity/listing_detail_mobile.webp",390,1412,"Mobile chair detail with gallery and sticky message and offer actions, state preview controls visible"],
  listing_detail_tablet: ["high-fidelity/listing_detail_tablet.webp",768,1201,"Tablet chair detail with two-column photo and seller information"],
  messaging_offers_desktop: ["high-fidelity/messaging_offers_desktop.webp",1280,1024,"Desktop inbox and message thread with structured counteroffer"],
  messaging_offers_tablet: ["high-fidelity/messaging_offers_tablet.webp",768,1024,"Tablet split-view inbox and structured counteroffer"],
  my_listings_desktop: ["high-fidelity/my_listings_desktop.webp",1280,1024,"Desktop seller listing management with lifecycle status and actions"],
  my_listings_mobile: ["high-fidelity/my_listings_mobile.webp",390,884,"Mobile listing management with condensed actions and status tabs"],
  my_listings_tablet: ["high-fidelity/my_listings_tablet.webp",768,1024,"Tablet listing management with compact action rows"],
  my_profile_desktop: ["high-fidelity/my_profile_desktop.webp",1280,1024,"Desktop account and privacy preferences"],
  my_profile_mobile: ["high-fidelity/my_profile_mobile.webp",390,999,"Mobile account and privacy preferences with fixed navigation"],
  my_profile_tablet: ["high-fidelity/my_profile_tablet.webp",768,1024,"Tablet account and notification preferences"],
  public_seller_profile_desktop: ["high-fidelity/public_seller_profile_desktop.webp",1280,1024,"Desktop public seller profile with sample reviews and verification states"],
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
        <div><span>Role</span><strong>Independent product design · AI-assisted direction</strong></div>
        <div><span>Tools</span><strong>ChatGPT &amp; Google Stitch</strong></div>
        <div><span>Status</span><strong>AI-assisted concept · not launched</strong></div>
      </div>
      <nav className={styles.evidenceLinks} aria-label="Dibs design evidence">
        {[["Before & after","dibs-iteration"],["Buyer journey","dibs-buyer"],["Seller journey","dibs-seller"],["Review & validation","dibs-reflection"]].map(([label,id])=><a key={id} href={"#"+id}>{label}<span aria-hidden="true"> ↓</span></a>)}
      </nav>
      <div className={styles.hero}>
        <div className={styles.heroTitle}><span aria-hidden="true" className={styles.mark}>dibs.</span><div><p>Good finds go fast.</p><span>Local marketplace concept</span></div></div>
        <Screen name="explore_marketplace_desktop" label="Desktop Explore" caption="High-fidelity concept · 1440px layout"/>
      </div>
      <p className={styles.sourceNote}>High-fidelity screen exports and earlier Google Stitch iteration captures. All listings, names, photos, prices, ratings, verification labels and conversations are illustrative sample content, not real marketplace activity.</p>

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
        <p className={styles.sourceNote}>Current design specification. The screen exports illustrate the direction; token fidelity and accessibility remain to be verified in the working prototype.</p>
        <h3 className={styles.subheading}>One identity, three layouts</h3>
        <p>The Explore concepts move from four columns on desktop to three on tablet and two on mobile. Search and nearby discovery remain prominent, while the small-screen layout introduces a bottom navigation with a central Sell action.</p>
        <div className={styles.responsiveComparison}>
          <Screen name="explore_marketplace_tablet" label="Tablet · 768px" caption="A compact toolbar and three-column grid."/>
          <Screen name="explore_marketplace_mobile" label="Mobile · 390px" caption="Two-column grid and fixed navigation; the long capture exposes a dock-positioning issue to verify." className={styles.mobileEvidence}/>
        </div>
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
        <div className={styles.evidenceStack}>
          <Screen name="listing_detail_desktop" label="Listing detail · desktop" caption="A photo gallery, clear price, optional offer and seller context. The state switcher is a prototype preview control, not intended for customers."/>
          <Screen name="messaging_offers_desktop" label="Messaging &amp; offers · desktop" caption="A structured $80 counteroffer stays connected to the original $85 item."/>
        </div>
        <div className={styles.mobilePair}>
          <Screen name="inbox_mobile" label="Inbox · mobile" caption="Text labels distinguish pending, accepted, countered, sold and expired states." className={styles.mobileEvidence}/>
          <Screen name="conversation_mobile" label="Conversation · mobile" caption="Accept, counter and decline remain visible in the offer card." className={styles.mobileEvidence}/>
        </div>
        <h3 className={styles.subheading}>Trust before the meetup</h3>
        <p>The public seller concept separates verification types, ratings and available items, while offering report and block actions. These are interface proposals with sample profiles and reviews, not implemented identity or safety systems.</p>
        <div className={styles.evidenceStack}><Screen name="public_seller_profile_desktop" label="Public seller profile" caption="Proposed trust cues and seller context."/></div>
      </Section>

      <Section id="dibs-seller" number="05 / Seller journey" title="AI should assist, not decide.">
        <p>Smart Sell explores three steps: photos, editable item details, and review before publishing. AI suggestions are optional; manual entry remains available, and the seller retains control of condition and price. An early generated screen exposed a real design issue: the listing preview showed a chair and a price before any photo had been selected.</p>
        <div className={styles.twoUp}>
          <Screen name="sell" label="Before · early Smart Sell" caption="Empty upload and prefilled preview contradict each other."/>
          <Screen name="create_listing_desktop" label="After · high-fidelity empty state" caption="Empty image, price and description placeholders; AI entry is visibly disabled."/>
        </div>
        <div className={styles.callout}><span>Design decision</span><h3>Don’t make up a listing.</h3><p>I specified an honest empty preview, AI suggestions only after a photo is selected, and a manual path. The new desktop and mobile exports visibly reflect this direction. Whether the button actually unlocks after upload, and whether generated details can be reviewed or corrected, still needs a manual walkthrough.</p></div>
        <div className={styles.mobilePair}>
          <Screen name="create_listing_mobile" label="Create listing · mobile" caption="Capture or choose photos, save a draft, or enter information manually." className={styles.mobileEvidence}/>
          <Screen name="my_listings_mobile" label="Manage listings · mobile" caption="Lifecycle tabs and prioritized actions; secondary controls move into an overflow menu." className={styles.mobileEvidence}/>
        </div>
      </Section>

      <Section id="dibs-reflection" number="06 / Reflection & next steps" title="A concept is a starting point, not a result.">
        <p>I set the product scope, selected the original visual direction, and directed the screen iterations. Stitch generated responsive explorations; my review focused on information hierarchy, consistent item context and honest interface states. I froze the feature scope so the next step is verification, not generating more screens.</p>
        <div className={styles.reviewLog}>
          <h3>What the high-fidelity exports surfaced</h3>
          <dl>
            <div><dt>Responsive layout</dt><dd>The long mobile Explore capture places the dock midway through content, and the listing action bar obscures part of seller context. Verify scroll behavior and safe bottom spacing in the prototype.</dd></div>
            <div><dt>Shared sample data</dt><dd>Reconcile sample listing prices and active-listing counts across Explore, seller and account views. Distinguish asking price from accepted offer.</dd></div>
            <div><dt>Seller actions</dt><dd>Bring the mobile action hierarchy to wider listing-management layouts; show editable AI suggestions, review and recovery before claiming an end-to-end selling flow.</dd></div>
          </dl>
        </div>
        <details className={styles.archive}>
          <summary>Additional high-fidelity screen exports (9)</summary>
          <p>Full-size original exports for comparing device-specific layouts and reviewing remaining issues.</p>
          <ul>{["create_listing_tablet","listing_detail_mobile","listing_detail_tablet","messaging_offers_tablet","my_listings_desktop","my_listings_tablet","my_profile_desktop","my_profile_mobile","my_profile_tablet"].map(name=><li key={name}><a href={media+screenshots[name][0]}>{name.replaceAll("_"," ")} (full size)</a></li>)}</ul>
        </details>
        <div className={styles.reviewLog}>
          <h3>What the prototype review surfaced</h3>
          <dl>
            <div><dt>Cross-screen state</dt><dd>Stitch reported refinements to keep saved items, location and listing drafts consistent across screens. These fixes still need a manual walkthrough.</dd></div>
            <div><dt>Interaction quality</dt><dd>The reported review flagged keyboard focus and dialog dismissal. I directed a targeted refinement pass rather than expanding the feature set; keyboard behavior is not yet verified.</dd></div>
            <div><dt>Simulation boundaries</dt><dd>Authentication, location and AI-generated details are simulated in the prototype. No real credentials, backend or deployed AI service are required for the design study.</dd></div>
          </dl>
        </div>
        <div className={styles.principles}>
          <div><strong>Buyer walkthrough</strong><p>Find the sample chair, save it, return to Explore, and initiate an offer. Check whether item identity, price and saved state stay consistent.</p></div>
          <div><strong>Seller walkthrough</strong><p>Compare manual and AI-assisted entry using sample photos. Check the empty preview, editable details, draft recovery and review before publishing.</p></div>
          <div><strong>Accessibility checks</strong><p>Review 390, 768 and 1440px layouts. Check keyboard focus, modal dismissal and restoration, contrast and overflow. Record pass, fail or blocked with evidence.</p></div>
        </div>
        <p className={styles.status}>Independent exploration, December 2026. The prototype uses simulated interactions; no real marketplace, backend, user testing or measured business outcomes are claimed.</p>
      </Section>
    </div>
  );
}
