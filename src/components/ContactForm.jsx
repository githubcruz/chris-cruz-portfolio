"use client";

import { useId, useRef, useState } from "react";
import { LuMail, LuSend, LuCheck } from "react-icons/lu";
import styles from "./ContactForm.module.css";

const FORM_ENDPOINT = "https://formspree.io/f/moewjkla";
const EMPTY = { name: "", email: "", message: "" };
const field = "w-full rounded-xl border border-[#7E8B99] bg-white px-4 py-3 text-[16px] text-[#17212B] placeholder:text-[#596575] transition-colors focus:border-[#0072FF] focus:outline-none focus:ring-2 focus:ring-[#0072FF]/20 disabled:opacity-70";

export default function ContactForm({ email, compact = false, headingLevel }) {
 const Heading = headingLevel || (compact ? "h3" : "h2");
 const id = useId();
 const busy = useRef(false);
 const [values, setValues] = useState(EMPTY);
 const [status, setStatus] = useState("idle");
 const [error, setError] = useState("");
 const set = (key) => (event) => {
  setValues(current => ({ ...current, [key]: event.target.value }));
  if (status === "sent" || status === "error") { setStatus("idle"); setError(""); }
 };
 const directEmail = "mailto:" + email + "?subject=" + encodeURIComponent("Portfolio inquiry" + (values.name.trim() ? " from " + values.name.trim() : "")) + "&body=" + encodeURIComponent(values.message + "\n\nFrom: " + values.name + "\nEmail: " + values.email);

 async function submit(event) {
  event.preventDefault();
  if (busy.current) return;
  if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
   setError("Please complete all fields before sending.");
   setStatus("error");
   return;
  }
  busy.current = true;
  setStatus("sending");
  setError("");
  try {
   const data = new FormData();
   data.set("name", values.name.trim());
   data.set("email", values.email.trim());
   data.set("message", values.message.trim());
   const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: data,
   });
   if (!response.ok) {
    setError(response.status === 429 ? "The message limit has been reached. Please try again later or email me directly." : "Your message could not be sent. Please try again or open your email app.");
    setStatus("error");
    return;
   }
   setValues(EMPTY);
   setStatus("sent");
  } catch {
   setError("Your message could not be sent. Please try again or open your email app.");
   setStatus("error");
  } finally {
   busy.current = false;
  }
 }

 const sending = status === "sending";
 return (
  <form action={FORM_ENDPOINT} method="POST" aria-labelledby={id+"-title"} aria-busy={sending} onSubmit={submit} className={`portfolio-enter-item w-full min-w-0 border border-[#E1E7EE] ${compact ? "rounded-2xl bg-white p-5 sm:p-6" : "rounded-[24px] bg-[#FAFCFE] p-5 sm:p-7 lg:p-8"}`} style={{"--enter-delay":"220ms"}}>
   <div className="mb-6 flex items-center gap-3">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F2FF] text-[#005FCC]"><LuMail size={19} aria-hidden="true"/></span>
    <div>
     <Heading id={id+"-title"} className="text-xl font-bold tracking-tight text-[#111]">Send me a message.</Heading>
     {!compact && <p className="mt-1 text-sm text-[#596575]">Tell me a little about your opportunity.</p>}
    </div>
   </div>
   <div className="grid gap-4">
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
     <div className="min-w-0">
      <label htmlFor={id+"-name"} className="mb-2 block text-sm font-semibold text-[#303B48]">Your name</label>
      <input id={id+"-name"} name="name" autoComplete="name" type="text" className={field} placeholder="Jane Smith" required maxLength={120} value={values.name} onChange={set("name")} disabled={sending}/>
     </div>
     <div className="min-w-0">
      <label htmlFor={id+"-email"} className="mb-2 block text-sm font-semibold text-[#303B48]">{compact ? "Your email" : "From (email)"}</label>
      <input id={id+"-email"} name="email" autoComplete="email" type="email" className={field} placeholder="you@example.com" required maxLength={254} value={values.email} onChange={set("email")} disabled={sending}/>
     </div>
    </div>
    <div>
     <label htmlFor={id+"-message"} className="mb-2 block text-sm font-semibold text-[#303B48]">Message</label>
     <textarea id={id+"-message"} name="message" rows={compact ? 4 : 5} className={field+" min-h-[140px] resize-y"} placeholder="Hi Chris, I'd love to connect about..." required maxLength={4000} value={values.message} onChange={set("message")} disabled={sending}/>
    </div>
   </div>
   <div className={`mt-5 flex flex-wrap items-center justify-between gap-4 ${styles.actions}`}>
    <span className="text-xs text-[#596575]">All fields are required.</span>
    <button type="submit" disabled={sending} className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#005FCC] px-6 py-3 text-sm font-bold text-[#fff] transition-colors hover:bg-[#004DAA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072FF] ${styles.sendButton}`} data-state={status} aria-busy={sending}>
     <span>{sending ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}</span>
     <span className={styles.iconSlot} aria-hidden="true">
      {sending ? <span className={styles.spinner}/> : status === "sent" ? <LuCheck size={16} className={styles.check}/> : <LuSend size={16} className={styles.plane}/>}
     </span>
    </button>
   </div>
   {status === "sent" && <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-[#167044]"><LuCheck size={17} aria-hidden="true"/>Message sent. Thank you for reaching out!</p>}
   {status === "error" && <div role="alert" className="mt-4 text-sm text-[#9B2C2C]"><p>{error}</p><a href={directEmail} className="mt-2 inline-block font-semibold text-[#005FCC] underline underline-offset-4">Open email app with your message ↗</a></div>}
  </form>
 );
}
