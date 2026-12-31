// Public, verified identity data shared by the homepage and About page.
export const siteUrl = "https://www.chriscruz.tech";
export const portfolioTitle = "Chris Cruz — Senior Product, Visual & Brand Designer";
export const portfolioDescription = "Chris Cruz is a Bay Area senior product and visual designer working with Meta Blueprint. Explore design systems, UI/UX, brand identity, motion and web design.";
export const portfolioImage = {url:"/portfolio-media/meta-blueprint-featured.webp",width:2048,height:1152,alt:"Selected Meta Blueprint web and visual design work from Chris Cruz's portfolio"};

export const portraitImage = {url:"/photo/chris-headshot-social-v1.jpg",width:800,height:800,alt:"Portrait of Chris Cruz"};

const person = {
  "@type":"Person",
  "@id":siteUrl+"/#chris-cruz",
  name:"Chris Cruz",
  url:siteUrl+"/about",
  image:siteUrl+portraitImage.url,
  description:"Bay Area product and visual designer focused on design systems, responsive digital experiences, brand identity and motion.",
  sameAs:["https://www.linkedin.com/in/cruzchris/","https://github.com/githubcruz"],
  knowsAbout:["Product design","Visual design","Design systems","User interface design","Responsive web design","Motion design","Brand identity"]
};

export const homeStructuredData = {
  "@context":"https://schema.org",
  "@graph":[
    person,
    {"@type":"WebSite","@id":siteUrl+"/#website",url:siteUrl+"/",name:"Chris Cruz",description:portfolioDescription,publisher:{"@id":person["@id"]},inLanguage:"en-US"}
  ]
};
export const aboutStructuredData = {
  "@context":"https://schema.org",
  "@type":"ProfilePage",
  "@id":siteUrl+"/about#profile",
  url:siteUrl+"/about",
  name:"About Chris Cruz",
  mainEntity:person,
  isPartOf:{"@id":siteUrl+"/#website"}
};

// Prevent user-controlled text from terminating the JSON-LD script.
export const serializeJsonLd = value => JSON.stringify(value).replace(/</g,"\\u003c");
