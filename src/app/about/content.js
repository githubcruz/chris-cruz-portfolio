import { SiFigma, SiHtml5, SiCss, SiGithub, SiSketch, SiFramer } from "react-icons/si";
import { LuPaintbrush } from "react-icons/lu";
import { TbBrandAdobeAfterEffect, TbBrandAdobePremier, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from "react-icons/tb";

export const SECTION = { label: "About Me" };
export const HEADING = { line1: "Designing", line2: "what", line3: "matters." };
export const BIO = [
  "My path into design wasn’t exactly traditional. I served in the U.S. Air Force and California Air National Guard from 2012 to 2021, where precision, teamwork and technical problem-solving became part of everyday life. I earned my master's in Web Design & New Media in 2019.",
  "Since joining Meta Blueprint as a contractor in March 2020, I’ve grown from production support to content development and creative design. I bring reusable Figma components into responsive web lessons, create visual systems and motion, and collaborate on learning content for global audiences.",
  "Today I’m exploring how product design, visual storytelling and emerging technology can work together to create more meaningful experiences.",
  "When I’m not designing, I’m usually running, spending time with my family or experimenting with something new."
];
export const RESUME_URL = "/resume";
export const TECH = [
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "GitHub", icon: SiGithub },
];
export const CREATIVE = [
  { name: "Figma", icon: SiFigma },
  { name: "Framer", icon: SiFramer },
  { name: "Sketch", icon: SiSketch },
  { name: "After Effects", icon: TbBrandAdobeAfterEffect },
  { name: "Premiere Pro", icon: TbBrandAdobePremier },
  { name: "Photoshop", icon: TbBrandAdobePhotoshop },
  { name: "Illustrator", icon: TbBrandAdobeIllustrator },
  { name: "Procreate", icon: LuPaintbrush },
];
export const EXPERIENCE = [
  { role: "Creative Designer — Meta Blueprint", title: "Creative Designer", period: "March 2024 – Present", scope: "Visual direction, reusable design systems, and published digital learning experiences." },
  { role: "Content Developer — Meta Blueprint", title: "Content Developer", period: "March 2022 – March 2024", scope: "Responsive course development and content production." },
  { role: "Production Assistant — Meta Blueprint", title: "Production Assistant", period: "March 2020 – March 2022", scope: "Supported the production and delivery of digital content." },
];
