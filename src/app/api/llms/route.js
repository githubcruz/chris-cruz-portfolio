import { NextResponse } from "next/server";

export async function GET() {
 const website = "https://www.chriscruz.tech";
 return NextResponse.json({
  name: "Chris Cruz",
  title: "Senior Product & Visual Designer",
  website,
  email: "chrissscruz@gmail.com",
  location: "San Francisco Bay Area, California",
  work_preferences: ["Remote", "Bay Area hybrid"],
  summary: "Product and visual designer working with Meta Blueprint as a contractor since March 2020, combining visual systems, motion, responsive experiences and creative technology.",
  experience: [
   { organization: "Meta Blueprint", relationship: "Contractor", role: "Creative Designer", period: "March 2024–Present" },
   { organization: "Meta Blueprint", relationship: "Contractor", role: "Content Developer", period: "March 2022–March 2024" },
   { organization: "Meta Blueprint", relationship: "Contractor", role: "Production Assistant", period: "March 2020–March 2022" },
   { organization: "United States Air Force", role: "Aircrew Flight Equipment", period: "June 2012–June 2018" },
   { organization: "California Air National Guard", role: "Aircrew Flight Equipment", period: "June 2018–June 2021" },
  ],
  education: [{ institution: "Academy of Art University", degree: "MA, Web Design & New Media", year: 2019 }],
  stats: { blueprint_courses_contributed_to: "60+", team_refresh_courses: 16, languages_supported: "20+" },
  pages: { home: website + "/", about: website + "/about", work: website + "/projects", resume: website + "/resume", visual_design: website + "/visual-design", product_design: website + "/product-design", creative: website + "/creative", lab: website + "/lab", contact: website + "/contact" },
  links: { linkedin: "https://www.linkedin.com/in/cruzchris/", github: "https://github.com/githubcruz" },
  llms_txt: website + "/llms.txt",
  llms_full_txt: website + "/llms-full.txt",
 }, { headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" } });
}
