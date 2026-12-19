import React from "react";

// Compact custom illustrations. Shared 80x80 frame, lightweight 1.6px outlines,
// brand blue #0072FF, and minimal detail for clarity at small sizes.
const base = { viewBox:"0 0 80 80", fill:"none", xmlns:"http://www.w3.org/2000/svg", "aria-hidden":true };
const ink="#172235",blue="#0072FF",light="#DBEAFE",gray="#E7EBF0";

function ProductIcon(props){
 return <svg {...base} {...props}>
  <ellipse cx="40" cy="70" rx="29" ry="4" fill="#EFF1F4"/>
  <rect x="13" y="13" width="54" height="42" rx="6" fill={blue} stroke={ink} strokeWidth="1.7"/>
  <path d="M13 20Q13 13 20 13H60Q67 13 67 20V24H13Z" fill="#308BFF"/>
  <path d="M47 25a13 13 0 1 0 0 18" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
  <path d="M13 54H67L73 64C74 66 72 68 69 68H11C8 68 6 66 7 64L13 54Z" fill="#F4F6F8" stroke={ink} strokeWidth="1.7" strokeLinejoin="round"/>
  <path d="M34 61h12" stroke="#637084" strokeWidth="2" strokeLinecap="round"/>
 </svg>;
}
function SystemIcon(props){
 return <svg {...base} {...props}>
  <ellipse cx="41" cy="70" rx="30" ry="4" fill="#EFF1F4"/>
  <rect x="13" y="40" width="28" height="27" rx="4" fill="#F7F9FC" stroke={ink} strokeWidth="1.7"/>
  <text x="27" y="58" fontSize="14" fill="#7C8592" fontFamily="Arial,sans-serif" fontWeight="700" textAnchor="middle">Aa</text>
  <rect x="42" y="40" width="28" height="27" rx="4" fill={blue} stroke={ink} strokeWidth="1.7"/>
  <g fill="white"><circle cx="52" cy="50" r="3"/><circle cx="61" cy="50" r="3"/><circle cx="52" cy="59" r="3"/><circle cx="61" cy="59" r="3"/></g>
  <path d="M26 16L41 8L56 16V37L41 45L26 37Z" fill={blue} stroke={ink} strokeWidth="1.7" strokeLinejoin="round"/>
  <path d="M26 16L41 24L56 16L41 8Z" fill="#9CC9FF"/>
  <path d="M32 28l9 5 9-5M32 33l9 5 9-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
 </svg>;
}
function DevelopmentIcon(props){
 return <svg {...base} {...props}>
  <ellipse cx="40" cy="70" rx="27" ry="4" fill="#EFF1F4"/>
  <rect x="14" y="10" width="52" height="57" rx="5.5" fill="#fff" stroke={ink} strokeWidth="1.7"/>
  <path d="M14 16.5Q14 10 20 10H60Q66 10 66 16.5V24H14Z" fill={blue}/>
  <path d="M14 24H66" stroke={ink} strokeWidth="1.5"/>
  <g fill="white"><circle cx="23" cy="17" r="2.5"/><circle cx="31" cy="17" r="2.5"/><circle cx="39" cy="17" r="2.5"/></g>
  <path d="M31 37L22 45L31 53M49 37L58 45L49 53M44 34L37 56" stroke={blue} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
 </svg>;
}
function MotionIcon(props){
 return <svg {...base} {...props}>
  <ellipse cx="40" cy="71" rx="28" ry="4" fill="#EFF1F4"/>
  <rect x="15" y="30" width="51" height="37" rx="4" fill={blue} stroke={ink} strokeWidth="1.7"/>
  <path d="M15 31H66V41H15Z" fill="#F4F6F8" stroke={ink} strokeWidth="1.5"/>
  <path d="M22 31l-6 10M37 31l-7 10M52 31l-7 10M64 31l-7 10" stroke="#394252" strokeWidth="5"/>
  <path d="M14 19L60 9Q63 8 64 11L67 22L17 34L14 19Z" fill="#F4F6F8" stroke={ink} strokeWidth="1.7" strokeLinejoin="round"/>
  <path d="M25 17l-4 12M39 14l-4 12M53 11l-4 12" stroke="#394252" strokeWidth="5"/>
  <path d="M35 48L35 60L48 54Z" fill="#fff" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/>
 </svg>;
}
export const capabilityIcons = [ProductIcon,SystemIcon,DevelopmentIcon,MotionIcon];
