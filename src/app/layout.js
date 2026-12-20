import { Playfair_Display, Sora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import PortfolioPageTransition from "@/components/PortfolioPageTransition";
import SectionIndicator from "@/components/SectionIndicator";
import PortfolioCommandPalette from "@/components/PortfolioCommandPalette";
import OverscrollReveal from "@/components/OverscrollReveal";
import PortfolioImageLightbox from "@/components/PortfolioImageLightbox";

const geist = localFont({ src: "../components/hero-fonts/Geist-Variable.woff2", weight: "100 900", variable: "--font-geist-sans", display: "swap" });
// Google Sans Flex Latin weight-variable subset, Fontsource v5.3.5 (OFL-1.1).
const displayFont = localFont({ src: "../components/hero-fonts/GoogleSansFlex-Latin-Variable.woff2", weight: "1 1000", variable: "--font-display", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: "700", variable: "--font-sora-wordmark", display: "swap" });
const title = "Chris Cruz — Senior Product & Visual Designer";
const description = "Selected work by Chris Cruz, a Bay Area senior product and visual designer focused on web experiences, design systems, UI, and motion.";

export const viewport = { themeColor: "#FFFFFF" };
export const metadata = {
 metadataBase: new URL("https://www.chriscruz.tech"),
 title: { default: title, template: "%s | Chris Cruz" },
 description,
 authors: [{ name: "Chris Cruz" }],
 creator: "Chris Cruz",
 keywords: ["Chris Cruz", "Visual Designer", "Creative Technologist", "Meta Blueprint", "Motion Design", "Product Design", "Design Systems"],
 icons: {
  icon: [
   { url: "/favicon.ico?v=cc-transparent-3", type: "image/x-icon", sizes: "any" },
   { url: "/icon.svg?v=cc-transparent-3", type: "image/svg+xml" },
  ],
  shortcut: "/favicon.ico?v=cc-transparent-3",
  apple: "/icon.svg?v=cc-transparent-3",
 },
 openGraph: {
  type: "website", locale: "en_US", siteName: "Chris Cruz — Design Portfolio",
  url: "/", title, description,
  images: [{ url: "/portfolio-media/meta-blueprint-featured.webp", width: 2048, height: 1152, alt: "Selected Meta Blueprint web and visual design work from Chris Cruz's portfolio" }],
 },
 twitter: {
  card: "summary_large_image", title, description,
  images: ["/portfolio-media/meta-blueprint-featured.webp"],
 },
 robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
 return <html lang="en" className={`${geist.variable} ${displayFont.variable} ${playfair.variable} ${sora.variable}`}><body>{children}<PortfolioImageLightbox/><PortfolioPageTransition/><SectionIndicator/><OverscrollReveal/><PortfolioCommandPalette/><Analytics/></body></html>;
}
