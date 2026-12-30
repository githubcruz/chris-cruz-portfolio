import Link from "next/link";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
export const metadata = { title: "Page Not Found", robots: { index: false, follow: false } };
export default function NotFound() {
 return <main className="portfolio-cursor portfolio-light relative min-h-screen overflow-hidden bg-white text-[#111111]">
  <Cursor light />
  <Navbar />
  <section id="portfolio-content-start" tabIndex={-1} className="relative min-h-screen px-7 md:px-20 pt-40 pb-24 flex flex-col justify-center">
   <div aria-hidden="true" className="absolute pointer-events-none right-[-14%] top-[20%] w-[min(70vw,720px)] h-[min(70vw,720px)] rounded-full blur-[100px] bg-[#0072FF]/[.06]" />
   <div className="relative z-10 max-w-5xl">
    <p className="text-xs uppercase font-semibold text-[var(--portfolio-action-blue)] tracking-[.35em] mb-7">404 · Page not found</p>
    <h1 className="font-black tracking-[-.075em] leading-[.95] text-[clamp(3.3rem,8.6vw,7.6rem)] text-[#111111] mb-9">Lost your<br/><span className="text-[#0072FF]">way?</span></h1>
    <p className="max-w-xl text-base md:text-xl text-[#575757] leading-snug">Looks like this page doesn&apos;t exist. Let&apos;s get you back to something worth exploring.</p>
    <div className="mt-12 flex flex-wrap gap-4">
     <Link href="/" className="inline-flex items-center rounded-full bg-[var(--portfolio-action-blue)] text-white px-7 py-3 text-sm font-bold transition-colors hover:bg-[#005acd]">← Back to home</Link>
     <Link href="/projects" className="inline-flex items-center rounded-full border border-[var(--portfolio-action-blue)] text-[var(--portfolio-action-blue)] px-7 py-3 text-sm font-bold transition-colors hover:bg-[#0072FF]/10">Explore work ↗</Link>
    </div>
   </div>
  </section>
 </main>
}