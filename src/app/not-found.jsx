import Link from "next/link";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export const metadata = { title: "Page Not Found", robots: { index: false, follow: false } };

export default function NotFound() {
 return <main className="portfolio-cursor portfolio-light min-h-screen bg-white text-[#111]">
  <Cursor light/><Navbar/>
  <section id="portfolio-content-start" tabIndex={-1} aria-labelledby="not-found-heading" className="mx-auto flex min-h-svh w-full max-w-[1300px] flex-col justify-center px-6 pt-12 pb-32 sm:px-7 md:px-12 lg:px-20 lg:py-24">
   <div className="max-w-[850px]">
    <p className="portfolio-eyebrow mb-4 text-[var(--portfolio-action-blue)]">404 · Page not found</p>
    <h1 id="not-found-heading" className="portfolio-page-title font-semibold text-[var(--portfolio-ink)]">Lost your <span className="portfolio-display-accent">way?</span></h1>
    <p className="mt-5 max-w-[54ch] text-base leading-[1.75] text-[var(--portfolio-text-secondary)] md:text-lg">Looks like this page doesn&apos;t exist. Let&apos;s get you back to something worth exploring.</p>
    <div className="mt-7 flex flex-wrap items-center gap-3">
     <Link href="/" className="portfolio-action portfolio-action--primary"><LuArrowLeft aria-hidden="true" size={16} strokeWidth={1.5}/>Back to home</Link>
     <Link href="/projects" className="portfolio-action portfolio-action--secondary">Explore work <LuArrowRight aria-hidden="true" size={16} strokeWidth={1.5}/></Link>
    </div>
   </div>
  </section>
 </main>
}
