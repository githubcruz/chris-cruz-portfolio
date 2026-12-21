"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { LuSend, LuCheck } from "react-icons/lu";
import styles from "./ContactForm.module.css";

import { FORM_ENDPOINT, EMPTY_CONTACT, CONTACT_FIELDS, validateContactField, validateContact, sendContactMessage } from "@/lib/contactForm.mjs";

const field = "w-full min-w-0 rounded-xl border bg-[#F8FAFC] px-4 py-3 text-[16px] text-[#17212B] placeholder:text-[#596575] transition-colors focus:border-[var(--portfolio-action-blue)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--portfolio-action-blue)] disabled:opacity-70";
const fieldBorder = error => error ? " border-[#B91C1C]" : " border-[#718096]";

function FieldError({id,error}) {
 return error ? <p id={id} className="mt-2 text-sm font-medium leading-snug text-[#9B2C2C]">{error}</p> : null;
}

export default function ContactForm({ email, compact = false, headingLevel }) {
 const Heading = headingLevel || (compact ? "h3" : "h2");
 const id = useId();
 const busy = useRef(false);
 const [values, setValues] = useState(EMPTY_CONTACT);
 const [status, setStatus] = useState("idle");
 const [error, setError] = useState("");
 const [fieldErrors, setFieldErrors] = useState({});
 const updateError = (key, value) => {
  const message = validateContactField(key,value);
  setFieldErrors(current => {
   if ((current[key] || "") === message) return current;
   const next = { ...current };
   if (message) next[key] = message;
   else delete next[key];
   return next;
  });
 };
 const set = (key) => (event) => {
  const value = event.target.value;
  setValues(current => ({ ...current, [key]: value }));
  if (fieldErrors[key]) updateError(key,value);
  if (status === "sent" || status === "error") { setStatus("idle"); setError(""); }
 };
 const onBlur = key => event => {
  if (event.target.value.trim() || fieldErrors[key]) updateError(key,event.target.value);
 };
 const directEmail = "mailto:" + email + "?subject=" + encodeURIComponent("Portfolio inquiry" + (values.name.trim() ? " from " + values.name.trim() : "")) + "&body=" + encodeURIComponent(values.message + "\n\nFrom: " + values.name + "\nEmail: " + values.email);

 async function submit(event) {
  event.preventDefault();
  if (busy.current || status === "sent") return;
  const form = event.currentTarget;
  const nextErrors = validateContact(values);
  setFieldErrors(nextErrors);
  const firstInvalid = CONTACT_FIELDS.find(key => nextErrors[key]);
  if (firstInvalid) {
   setStatus("idle");
   setError("");
   // Wait for the inline error and aria-describedby to render before focusing.
   requestAnimationFrame(() => { if (form.isConnected) form.elements.namedItem(firstInvalid)?.focus(); });
   return;
  }
  busy.current = true;
  setStatus("sending");
  setError("");
  try {
   const result = await sendContactMessage(values);
   if (!result.ok) {
    setError(result.error);
    setStatus("error");
    return;
   }
   setValues(EMPTY_CONTACT);
   setStatus("sent");
  } finally {
   busy.current = false;
  }
 }

 const sending = status === "sending";
 return (
  <form action={FORM_ENDPOINT} method="POST" aria-labelledby={id+"-title"} aria-describedby={id+"-required"} noValidate onSubmit={submit} className={`portfolio-enter-item w-full min-w-0 border border-[var(--portfolio-border)] ${compact ? "rounded-2xl bg-white p-5 sm:p-6" : "rounded-[24px] bg-[var(--portfolio-surface)] p-5 sm:p-7 lg:p-8"}`} style={{"--enter-delay":"220ms"}}>
   <div className="mb-6 flex items-center gap-3">
    <Image src="/icons/icon-email.svg" width={48} height={48} alt="" aria-hidden="true" className="h-12 w-12 shrink-0 object-contain"/>
    <div>
     <Heading id={id+"-title"} className="text-xl font-bold tracking-tight text-[#111]">Send me a message.</Heading>
     {!compact && <p className="mt-1 text-sm text-[#596575]">Tell me a little about your opportunity.</p>}
    </div>
   </div>
   <div className="grid gap-4">
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
     <div className="min-w-0">
      <label htmlFor={id+"-name"} className="mb-2 block text-sm font-semibold text-[#303B48]">Your name</label>
      <input id={id+"-name"} name="name" autoComplete="name" type="text" className={field+fieldBorder(fieldErrors.name)} placeholder="Jane Smith" required maxLength={120} value={values.name} onChange={set("name")} onBlur={onBlur("name")} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? id+"-name-error" : undefined} disabled={sending}/>
      <FieldError id={id+"-name-error"} error={fieldErrors.name}/>
     </div>
     <div className="min-w-0">
      <label htmlFor={id+"-email"} className="mb-2 block text-sm font-semibold text-[#303B48]">{compact ? "Your email" : "From (email)"}</label>
      <input id={id+"-email"} name="email" autoComplete="email" type="email" className={field+fieldBorder(fieldErrors.email)} placeholder="you@example.com" required maxLength={254} value={values.email} onChange={set("email")} onBlur={onBlur("email")} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? id+"-email-error" : undefined} disabled={sending}/>
      <FieldError id={id+"-email-error"} error={fieldErrors.email}/>
     </div>
    </div>
    <div>
     <label htmlFor={id+"-message"} className="mb-2 block text-sm font-semibold text-[#303B48]">Message</label>
     <textarea id={id+"-message"} name="message" rows={compact ? 4 : 5} className={field+fieldBorder(fieldErrors.message)+" min-h-[140px] resize-y"} placeholder="Hi Chris, I'd love to connect about..." required maxLength={4000} value={values.message} onChange={set("message")} onBlur={onBlur("message")} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? id+"-message-error" : undefined} disabled={sending}/>
      <FieldError id={id+"-message-error"} error={fieldErrors.message}/>
    </div>
   </div>
   <div className={`mt-5 flex flex-wrap items-center justify-between gap-4 ${styles.actions}`}>
    <span id={id+"-required"} className="text-sm text-[#536273]">All fields are required.</span>
    <button type="submit" disabled={sending || status === "sent"} className={`portfolio-action portfolio-action--primary ${styles.sendButton}`} data-state={status} aria-busy={sending}>
     <span>{sending ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}</span>
     <span className={styles.iconSlot} aria-hidden="true">
      {sending ? <span className={styles.spinner}/> : status === "sent" ? <LuCheck size={16} className={styles.check}/> : <LuSend size={16} className={styles.plane}/>}
     </span>
    </button>
   </div>
   <div role="status" aria-live="polite" aria-atomic="true" className={status === "sent" ? "mt-4 flex items-start gap-3 rounded-xl border border-[#BBDCCE] bg-[#F1FAF5] p-4 text-sm text-[#166534]" : "sr-only"}>
    {status === "sent" ? <><LuCheck size={20} className="mt-0.5 shrink-0" aria-hidden="true"/><div><p className="font-semibold">Message sent!</p><p className="mt-1 leading-relaxed">Thank you for reaching out. I look forward to connecting.</p></div></> : sending ? "Sending your message." : Object.keys(fieldErrors).length ? "Please check the highlighted fields." : ""}
   </div>
   {status === "error" && <div role="alert" className="mt-4 text-sm text-[#9B2C2C]"><p>{error}</p><a href={directEmail} className="mt-2 inline-block font-semibold text-[var(--portfolio-action-blue)] underline underline-offset-4">Open email app with your message ↗</a></div>}
  </form>
 );
}
