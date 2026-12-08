import { SiFigma, SiHtml5, SiCss, SiGithub, SiSketch, SiFramer } from "react-icons/si";
import { LuPaintbrush } from "react-icons/lu";
import { TbBrandAdobeAfterEffect, TbBrandAdobePremier, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from "react-icons/tb";

export const SECTION = { label: "About Me" };
export const HEADING = { line1: "Designing", line2: "what", line3: "matters." };
export const BIO = [
  "I’m a Bay Area designer with 6+ years of experience at Meta, where I made complex advertising tools easier to learn. On Blueprint, I brought reusable Figma components into published web lessons, worked with teams on multilingual content, and used motion where it could explain an idea better than a static screen.",
  "I bring that same approach to brand and product work: clarify what people need to understand, then build a visual system that still works when the context changes.",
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
  { role: "Creative Designer — Meta Blueprint", period: "Current" },
  { role: "Content Developer — Meta Blueprint", period: "Previous" },
  { role: "Production Assistant — Meta Blueprint", period: "Previous" },
];
