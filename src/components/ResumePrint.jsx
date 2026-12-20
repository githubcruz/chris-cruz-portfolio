"use client";

export default function ResumePrint() {
 return <button type="button" onClick={()=>window.print()} className="resume-print-control mt-5 min-h-11 rounded-md border border-[#B7C9DC] px-4 font-semibold text-[var(--portfolio-action-blue)] hover:bg-[#EDF5FF]">Print or save as PDF</button>;
}
