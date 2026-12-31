import { FALLBACK_PROJECTS } from "../app/work/content.js";
import { creativeProjects } from "./creativeProjects.js";
import { labExperiments } from "./labExperiments.js";

// All public destinations, with project records as the source of truth.
export const portfolioSearchGroups = ["Pages", "Case studies", "Creative projects", "Lab experiments"];
export const portfolioSearchEntries = [
  {title:"Overview",href:"/",group:"Pages",keywords:"home chris cruz"},
  {title:"Selected work",href:"/projects",group:"Pages",keywords:"work projects case studies product design visual brand design"},
  {title:"Visual design portfolio",href:"/visual-design",group:"Pages",keywords:"visual designer brand design art direction motion resume"},
  {title:"Product design portfolio",href:"/product-design",group:"Pages",keywords:"product designer UX interaction systems resume"},
  {title:"Creative work",href:"/creative",group:"Pages",keywords:"branding visual artwork"},
  {title:"Lab",href:"/lab",group:"Pages",keywords:"experiments motion creative coding"},
  {title:"About me",href:"/about",group:"Pages",keywords:"experience bio"},
  {title:"Get in touch",href:"/contact",group:"Pages",keywords:"email contact"},
  {title:"Résumé",href:"/resume",group:"Pages",keywords:"resume cv career"},
  ...FALLBACK_PROJECTS.map(p=>({title:p.title,href:"/projects/"+p.id,group:"Case studies",keywords:p.category+" "+p.description+" "+(p.id==="meta-image-privacy"?"SafeShare":p.id==="bart-fare-gates"?"Bargate":"")})),
  ...creativeProjects.map(p=>({title:p.title,href:"/creative/"+p.slug,group:"Creative projects",keywords:[p.slug,p.category,p.intro,...p.tags].join(" ")})),
  ...labExperiments.map(p=>({title:p.title,href:"/lab/"+p.slug,group:"Lab experiments",keywords:p.category+" "+p.description})),
];

const normalize = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export function searchPortfolio(query) {
  const terms=normalize(query.trim()).split(/\s+/).filter(Boolean);
  return portfolioSearchEntries.filter(item=>terms.every(term=>normalize(item.title+" "+item.keywords+" "+item.group).includes(term)));
}
