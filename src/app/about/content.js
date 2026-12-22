import { SiFigma, SiHtml5, SiCss, SiGithub, SiSketch, SiFramer } from "react-icons/si";
import { LuPaintbrush } from "react-icons/lu";
import { TbBrandAdobeAfterEffect, TbBrandAdobePremier, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from "react-icons/tb";

export const SECTION = { label: "About Me" };
export const HEADING = { line1: "Designing", line2: "what", line3: "matters." };
export const BIO = [
  "I’m a Bay Area designer with 6+ years of experience at Meta, where I made complex advertising tools easier to learn. On Blueprint, I brought reusable Figma components into published web lessons using responsive HTML/CSS, worked with teams on multilingual content, and used motion where it could explain an idea better than a static screen.",
  "Before becoming a designer, I served in the U.S. Air Force, where I developed an appreciation for precision, teamwork, and solving complex problems. I bring that same approach to brand and product work: clarify what people need to understand, then build a visual system that still works when the context changes.",
  "Outside work, I’m usually running or exploring somewhere new with my family."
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
  { role: "Creative Designer — Meta Blueprint", title: "Creative Designer", period: "Current", scope: "Visual direction, reusable design systems, and published digital learning experiences." },
  { role: "Content Developer — Meta Blueprint", title: "Content Developer", period: "Previous", scope: "Responsive course development and content production." },
  { role: "Production Assistant — Meta Blueprint", title: "Production Assistant", period: "Previous", scope: "Supported the production and delivery of digital content." },
];
