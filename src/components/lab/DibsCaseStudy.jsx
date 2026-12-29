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
  public_seller_profile_mobile: ["high-fidelity/public_seller_profile_mobile.webp",390,1341,"Mobile seller profile with separate phone, email and ID verification statuses, available listings and sample reviews"],
  public_seller_profile_tablet: ["high-fidelity/public_seller_profile_tablet.webp",768,1024,"Tablet seller profile with verification summary, three listings and two sample reviews"],
  saved_desktop: ["high-fidelity/saved_desktop.webp",1280,1024,"Desktop saved items with price-drop indicators and a dimmed sold listing"],
  saved_mobile: ["high-fidelity/saved_mobile.webp",390,884,"Mobile saved items with two-column grid, price-drop and sold labels"],
  saved_tablet: ["high-fidelity/saved_tablet.webp",768,1024,"Tablet saved items in a three-column grid with a sold item on the next row"],
  sign_in_create_account_desktop: ["high-fidelity/sign_in_create_account_desktop.webp",1280,1024,"Desktop sign-in concept with email, password, social sign-in and guest browsing option"],
  sign_in_create_account_mobile: ["high-fidelity/sign_in_create_account_mobile.webp",390,884,"Mobile sign-in concept with authentication options and guest browsing link"],
  sign_in_create_account_tablet: ["high-fidelity/sign_in_create_account_tablet.webp",768,1024,"Tablet sign-in concept with centered form, privacy note and guest option"],
  welcome_onboarding_desktop: ["high-fidelity/welcome_onboarding_desktop.webp",1280,1024,"Desktop welcome concept with guest-first marketplace entry and a four-image product gallery"],
  welcome_onboarding_mobile: ["high-fidelity/welcome_onboarding_mobile.webp",390,884,"Mobile welcome concept with product photos, Explore Nearby and optional sign-in"],
  welcome_onboarding_tablet: ["high-fidelity/welcome_onboarding_tablet.webp",768,1024,"Tablet welcome concept with product gallery above browse and sign-in actions"],
  pickup_coordination_mobile_v1: ["high-fidelity/pickup_coordination_mobile_v1.webp",390,1047,"Earlier mobile pickup plan showing an unqualified verified safe label and a $75 agreed price"],
  ai_assisted_create_listing_mobile_v1: ["high-fidelity/ai_assisted_create_listing_mobile_v1.webp",390,971,"Earlier mobile AI listing draft with a direct publish action"],
  edge_cases_states_mobile_v1: ["high-fidelity/edge_cases_states_mobile_v1.webp",390,884,"Earlier mobile empty-search preview with developer state tabs"],
  location_filters_mobile: ["high-fidelity/location_filters_mobile.webp",390,1224,"Mobile location and radius controls, approximate map and category, price and condition filters"],
  make_an_offer_mobile_v1: ["high-fidelity/make_an_offer_mobile_v1.webp",390,884,"Earlier mobile offer entry with suggested amounts and note"],
  ai_assisted_create_listing_tablet_v1: ["high-fidelity/ai_assisted_create_listing_tablet_v1.webp",768,1168,"Earlier tablet Smart Sell draft with unconfirmed condition and prominent publish action"],
  ai_assisted_create_listing_desktop_v1: ["high-fidelity/ai_assisted_create_listing_desktop_v1.webp",1280,1274,"Earlier desktop Smart Sell draft with unconfirmed condition and prominent publish button"],
  pickup_coordination_mobile: ["high-fidelity/pickup_coordination_mobile.webp",390,1129,"Revised mobile pickup plan with agreed price, suggested public meetup spots and payment preference"],
  make_an_offer_tablet: ["high-fidelity/make_an_offer_tablet.webp",768,1024,"Tablet offer entry with illustrative quick picks and item context"],
  edge_cases_states_desktop: ["high-fidelity/edge_cases_states_desktop.webp",1280,1024,"Desktop design reference showing six empty, sold, offline, loading and error states"],
  edge_cases_states_tablet: ["high-fidelity/edge_cases_states_tablet.webp",768,1079,"Tablet reference grid showing six marketplace states and recovery actions"],
  make_an_offer_desktop: ["high-fidelity/make_an_offer_desktop.webp",1280,1024,"Desktop offer entry with illustrative amounts, item preview and optional note"],
  ai_assisted_create_listing_desktop: ["high-fidelity/ai_assisted_create_listing_desktop.webp",1280,1215,"Revised desktop AI draft with editable fields, illustrative price and disabled continue to review until condition confirmed"],
  ai_assisted_create_listing_mobile: ["high-fidelity/ai_assisted_create_listing_mobile.webp",390,1569,"Revised mobile Smart Sell draft with six-photo limit, condition confirmation and disabled review action"],
  pickup_coordination_tablet: ["high-fidelity/pickup_coordination_tablet.webp",768,1024,"Tablet pickup plan with public meetup suggestions, agreed price and time selection"],
  ai_assisted_create_listing_tablet: ["high-fidelity/ai_assisted_create_listing_tablet.webp",768,1145,"Revised tablet AI draft with condition confirmation and disabled continue to review"],
  edge_cases_states_mobile: ["high-fidelity/edge_cases_states_mobile.webp",326,1600,"Mobile reference sheet showing six marketplace states stacked vertically"],
  make_an_offer_mobile: ["high-fidelity/make_an_offer_mobile.webp",390,844,"Revised mobile offer form showing $75 against an $85 asking price and illustrative quick picks"],
  pickup_coordination_desktop: ["high-fidelity/pickup_coordination_desktop.webp",1280,1024,"Desktop pickup plan with $80 agreed price, public meetup suggestions and payment preference"],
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

export default function DibsCaseStudy({demoUrl}) {
  return (
    <div className={styles.caseStudy}>
      <div className={styles.summary}>
        <div><span>Role</span><strong>Independent product design · AI-assisted direction</strong></div>
        <div><span>Tools</span><strong>ChatGPT, Google Stitch, Figma &amp; Next.js</strong></div>
        <div><span>Status</span><strong>Interactive prototype · not launched</strong></div>
      </div>
      <aside className={styles.demoPanel} aria-label="Interactive Dibs prototype">
        <div>
          <strong className={styles.demoTitle}>Try the interactive prototype</strong>
          <p>Browse and save fictional listings, explore a simulated offer and pickup, or create a sample listing with Smart Sell. No real accounts, payments, or AI service.</p>
        </div>
        <a className={styles.demoButton} href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Dibs demo (opens in a new tab)">Open Dibs demo <span aria-hidden="true">↗</span></a>
      </aside>
      <nav className={styles.evidenceLinks} aria-label="Dibs design evidence">
        {[["Before & after","dibs-iteration"],["Buyer journey","dibs-buyer"],["Seller journey","dibs-seller"],["Review & validation","dibs-reflection"]].map(([label,id])=><a key={id} href={"#"+id}>{label}<span aria-hidden="true"> ↓</span></a>)}
      </nav>
      <div className={styles.hero}>
        <div className={styles.heroTitle}><span aria-hidden="true" className={styles.mark}>dibs.</span><div><p>Good finds go fast.</p><span>Local marketplace concept</span></div></div>
        <Screen name="explore_marketplace_desktop" label="Desktop Explore" caption="High-fidelity concept · 1440px layout"/>
      </div>
      <p className={styles.sourceNote}>The original high-fidelity screen exports and earlier Google Stitch iteration captures document design decisions; the interactive prototype is a separate implementation and may differ from these images. All listings, names, photos, prices, ratings, verification labels and conversations are illustrative sample content, not real marketplace activity.</p>

      <Section id="dibs-brief" number="01 / The brief" title="Make local discovery feel simpler.">
        <p>I enjoy browsing Facebook Marketplace and Craigslist, but I wish common tasks felt simpler. Think of an older adult who finds posting a listing difficult, or a buyer trying to arrange a pickup when all they have is a phone number. I scoped Dibs around discovery, saving, selling and pickup coordination instead of a social feed or complex checkout. My hypothesis is that fewer competing choices and clearer item details could make those tasks more approachable.</p>
        <div className={styles.principles}>
          <div><strong>Browse first</strong><p>Keep search, filters and nearby items available before sign-in.</p></div>
          <div><strong>Keep it local</strong><p>Show approximate distance and location without exposing a home address.</p></div>
          <div><strong>Make selling obvious</strong><p>Give Sell its own place alongside Explore, Saved, Inbox and Profile.</p></div>
        </div>
        <h3 className={styles.subheading}>Let people look around first</h3>
        <p>The welcome concept prioritizes browsing nearby finds, with account creation as a secondary path. The sign-in screen preserves a guest option rather than forcing registration before discovery. Sign-in, social authentication and privacy protections are proposed behaviors, not implemented services.</p>
        <div className={styles.evidenceStack}>
          <Screen name="welcome_onboarding_desktop" label="Welcome · desktop" caption="A product-led introduction with a clear Explore Nearby action."/>
        </div>
        <div className={styles.mobilePair}>
          <Screen name="welcome_onboarding_mobile" label="Welcome · mobile" caption="The product gallery stacks above the primary and secondary actions." className={styles.mobileEvidence}/>
          <Screen name="sign_in_create_account_mobile" label="Sign in · mobile" caption="Optional account entry; the guest link needs more prominence." className={styles.mobileEvidence}/>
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
        <h3 className={styles.subheading}>From discovery to an offer</h3>
        <p>The filter screen makes radius and approximate pickup zones visible before committing to a search. The offer form keeps the original asking price in view and provides illustrative quick picks, rather than claiming a predicted acceptance rate.</p>
        <div className={styles.mobilePair}>
          <Screen name="location_filters_mobile" label="Location and filters · mobile" caption="Approximate map, distance, price and condition. The fixed result button overlaps the form in this capture and needs a scroll check." className={styles.mobileEvidence}/>
          <Screen name="make_an_offer_mobile" label="Make an offer · mobile" caption="The $75 example is distinct from the $85 asking price; the suggested amounts are illustrative." className={styles.mobileEvidence}/>
        </div>
        <h3 className={styles.subheading}>Come back to a good find</h3>
        <p>Saved items are an optional branch of the buyer journey. The concept keeps watched listings visible when their price changes or they sell, using text labels and a dimmed sold card instead of silently removing the item.</p>
        <h3 className={styles.subheading}>Trust before the meetup</h3>
        <p>The public seller concept separates verification types, ratings and available items, while offering report and block actions. These are interface proposals with sample profiles and reviews, not implemented identity or safety systems.</p>
        <div className={styles.evidenceStack}><Screen name="public_seller_profile_desktop" label="Public seller profile · desktop" caption="Proposed trust cues and seller context."/></div>
        <div className={styles.mobilePair}>
          <Screen name="saved_mobile" label="Saved items · mobile" caption="Price drops and sold status stay visible; the save control still needs a clearer selected state." className={styles.mobileEvidence}/>
          <Screen name="public_seller_profile_mobile" label="Public seller profile · mobile" caption="Verification is separated by type. The desktop message action is missing here and needs to carry across." className={styles.mobileEvidence}/>
        </div>
        <h3 className={styles.subheading}>Coordinate after an agreement</h3>
        <p>The revised pickup concept shows an $80 agreed price following the sample counteroffer, then lets participants propose a time window and public meetup location. I replaced the earlier “Verified safe” label with suggestions and a clear reminder to use judgment. The proposal is not yet a confirmed appointment or payment.</p>
        <div className={styles.evidenceStack}>
          <Screen name="pickup_coordination_desktop" label="Revised pickup coordination · desktop" caption="A proposed time, public place and payment preference; no real booking or payment is performed."/>
        </div>
      </Section>

      <Section id="dibs-seller" number="05 / Seller journey" title="AI should assist, not decide.">
        <p>Smart Sell explores three steps: photos, editable item details, and review before publishing. AI suggestions are optional; manual entry remains available, and the seller retains control of condition and price. An early generated screen exposed a real design issue: the listing preview showed a chair and a price before any photo had been selected.</p>
        <div className={styles.twoUp}>
          <Screen name="sell" label="Before · early Smart Sell" caption="Empty upload and prefilled preview contradict each other."/>
          <Screen name="create_listing_desktop" label="After · high-fidelity empty state" caption="Empty image, price and description placeholders; AI entry is visibly disabled."/>
        </div>
        <div className={styles.callout}><span>Design decision</span><h3>Don’t make up a listing.</h3><p>I specified an honest empty preview, AI suggestions only after a photo is selected, and a manual path. The desktop and mobile exports reflect this direction. The interactive demo uses local sample photos and simulated editable suggestions; the full seller journey still needs independent walkthrough and accessibility testing.</p></div>
        <div className={styles.mobilePair}>
          <Screen name="create_listing_mobile" label="Create listing · mobile" caption="Capture or choose photos, save a draft, or enter information manually." className={styles.mobileEvidence}/>
          <Screen name="my_listings_mobile" label="Manage listings · mobile" caption="Lifecycle tabs and prioritized actions; secondary controls move into an overflow menu." className={styles.mobileEvidence}/>
        </div>
        <h3 className={styles.subheading}>Refining human control over the AI draft</h3>
        <p>The first populated draft showed an active Publish button even while condition was unconfirmed. I directed a second pass: six consistent photo slots, a required condition choice, an illustrative rather than verified price estimate, preserved manual edits and a separate review step. The screenshots show the specified disabled state; the interactive prototype now includes a simulated draft, condition choice, review and local publication. Validation and edit preservation still need independent testing.</p>
        <div className={styles.twoUp}>
          <Screen name="ai_assisted_create_listing_desktop_v1" label="Before · AI draft" caption="Publish appears available while condition is unconfirmed; the photo limit differs from the original flow."/>
          <Screen name="ai_assisted_create_listing_desktop" label="After · revised AI draft" caption="Continue to review is visibly disabled until condition is confirmed; pricing is presented as simulated guidance."/>
        </div>
      </Section>

      <Section id="dibs-reflection" number="06 / Reflection & next steps" title="A concept is a starting point, not a result.">
        <p>I set the product scope, selected the original visual direction, and directed the screen iterations. Stitch generated responsive explorations; my review focused on information hierarchy, consistent item context and honest interface states. After freezing the design scope, I used Next.js and React to bring the key journeys into a separate interactive prototype. The next step is verification and usability feedback, not generating more screens.</p>
        <h3 className={styles.subheading}>Designing beyond the happy path</h3>
        <p>The revised reference sheet covers six states: no search matches, no saved items, a sold listing, offline, loading and a recoverable listing error. Each state provides guidance or a recovery action where appropriate. This is a design reference, not a single customer-facing screen; local persistence and recovery behavior still need verification.</p>
        <div className={styles.evidenceStack}><Screen name="edge_cases_states_desktop" label="Marketplace state reference · desktop" caption="Six distinct proposed states, including actionable recovery paths."/></div>
        <div className={styles.reviewLog}>
          <h3>What the high-fidelity exports surfaced</h3>
          <dl>
            <div><dt>Responsive layout</dt><dd>The long mobile Explore capture places the dock midway through content, and the listing action bar obscures part of seller context. Verify scroll behavior and safe bottom spacing in the prototype.</dd></div>
            <div><dt>Shared sample data</dt><dd>Reconcile sample listing prices, distances and active-listing counts across Explore, Saved, seller and account views. For example, the espresso machine is $290 in Explore and $340 in Saved. Distinguish asking price from accepted offer.</dd></div>
            <div><dt>Guest-first entry</dt><dd>Make the guest link easier to reach on mobile and tablet sign-in. Verify contextual sign-in, return to the original task, and registration, error and loading states.</dd></div>
            <div><dt>Saved states</dt><dd>Make the selected heart unmistakable, define removal and empty states, and verify what happens when a saved listing sells.</dd></div>
            <div><dt>Seller trust</dt><dd>Carry the desktop Message action to mobile and tablet; keep verification types explicit at every breakpoint. Verify that report and block flows are understandable.</dd></div>
            <div><dt>Seller actions</dt><dd>Bring the mobile action hierarchy to wider listing-management layouts. The revised AI draft depicts condition gating. The working demo includes review and local publication; test the complete flow and recovery states independently.</dd></div>
            <div><dt>Transaction lifecycle</dt><dd>Check the $85 asking price, $75 initial offer and $80 counteroffer through explicit acceptance, pending pickup, confirmed pickup and completion. The revised screen illustrates the intended agreement; no transaction has occurred.</dd></div>
          </dl>
        </div>
        <details className={styles.archive}>
          <summary>Additional high-fidelity screen exports (28)</summary>
          <p>Full-size original exports for comparing device-specific layouts and reviewing remaining issues. Files marked v1 are superseded design explorations.</p>
          <ul>{["create_listing_tablet","listing_detail_mobile","listing_detail_tablet","messaging_offers_tablet","my_listings_desktop","my_listings_tablet","my_profile_desktop","my_profile_mobile","my_profile_tablet","public_seller_profile_tablet","saved_desktop","saved_tablet","sign_in_create_account_desktop","sign_in_create_account_tablet","welcome_onboarding_tablet","pickup_coordination_mobile_v1","ai_assisted_create_listing_mobile_v1","edge_cases_states_mobile_v1","make_an_offer_mobile_v1","ai_assisted_create_listing_tablet_v1","pickup_coordination_mobile","make_an_offer_tablet","edge_cases_states_tablet","make_an_offer_desktop","ai_assisted_create_listing_mobile","pickup_coordination_tablet","ai_assisted_create_listing_tablet","edge_cases_states_mobile"].map(name=><li key={name}><a href={media+screenshots[name][0]}>{name.replaceAll("_"," ")} (full size)</a></li>)}</ul>
        </details>
        <div className={styles.reviewLog}>
          <h3>What the prototype review surfaced</h3>
          <dl>
            <div><dt>Cross-screen state</dt><dd>The design review flagged state consistency. The interactive demo uses shared sample items and browser-local state for saved items and drafts; these fixes still need a manual walkthrough.</dd></div>
            <div><dt>Interaction quality</dt><dd>The reported review flagged keyboard focus and dialog dismissal. I directed a targeted refinement pass rather than expanding the feature set; keyboard behavior is not yet verified.</dd></div>
            <div><dt>Simulation boundaries</dt><dd>The demo is guest-first, uses fictional locations, sample photos and simulated AI assistance, and stores changes locally in the browser. No real credentials, backend or AI service are used.</dd></div>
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
