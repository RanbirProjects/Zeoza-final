"use client";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";
import { LIMITS, validate, type Enquiry, type Errors } from "@/lib/validate";
import Socials from "./Socials";
import { Heading } from "./ui";

const EMPTY: Enquiry = { name: "", email: "", phone: "", company: "", service: "", message: "" };
const FIELDS: [keyof Enquiry, string, string, string][] = [
  ["name", "Full Name", "text", "name"], ["email", "Business Email", "email", "email"],
  ["phone", "Phone Number", "tel", "tel"], ["company", "Company Name", "text", "organization"],
];

export default function Contact() {
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [problem, setProblem] = useState("");

  const set = (k: keyof Enquiry, v: string) => {
    const next = { ...data, [k]: v };
    setData(next);
    if (errors[k]) setErrors({ ...errors, [k]: validate(next, SERVICES)[k] });
  };
  const focusFirst = (form: HTMLFormElement, e: Errors) => form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const found = validate(data, SERVICES);
    setErrors(found);
    if (Object.keys(found).length) { focusFirst(form, found); return; }
    setState("sending"); setProblem("");
    try {
      const website = (form.elements.namedItem("website") as HTMLInputElement).value;
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, website }), signal: AbortSignal.timeout(15000) });
      const json = await res.json();
      if (res.ok && json.ok === true) { setState("sent"); setData(EMPTY); return; }
      if (json.errors) setErrors(json.errors);
      setProblem(json.error || "Something went wrong."); setState("failed");
    } catch {
      setProblem("We could not reach the server. Your details are still in the form."); setState("failed");
    }
  }

  const body = `Name: ${data.name}\nPhone: ${data.phone}\nCompany: ${data.company}\nService: ${data.service}\n\n${data.message}`;
  const err = (k: keyof Enquiry) => errors[k] && <p id={`${k}-error`} className="error">{errors[k]}</p>;
  const aria = (k: keyof Enquiry) => ({ id: k, name: k, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined, required: true, maxLength: LIMITS[k] });

  return (
    <section id="contact" className="section light contact">
      <div className="wrap grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="contact-aside dark">
          <Heading eyebrow="Contact Us" title="Let's Start a Conversation." text="Send a business enquiry about collection operations, loan recovery, telecalling, support or process outsourcing." />
          <ul className="mt-10 space-y-5">
            <li className="info"><Mail aria-hidden="true" /><div><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
            <li className="info"><Phone aria-hidden="true" /><div><span>Phone</span><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></div></li>
            <li className="info"><MapPin aria-hidden="true" /><div><span>Office</span><p>{SITE.office}</p></div></li>
          </ul>
          <Socials />
        </div>
        <div className="form-card">
          {state === "sent" ? (
            <motion.div role="status" className="grid min-h-[420px] place-content-center justify-items-center text-center" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}>
              <svg viewBox="0 0 80 80" className="size-24" aria-hidden="true"><circle className="draw-once" pathLength={1} cx="40" cy="40" r="36" fill="none" stroke="#16D6C2" strokeWidth="4" /><path className="draw-once" pathLength={1} d="m24 41 11 11 22-23" fill="none" stroke="#16D6C2" strokeWidth="5" strokeLinecap="round" /></svg>
              <h3 className="h3 mt-5">Enquiry sent</h3><p className="mt-2 text-muted">Thank you. Your enquiry has been delivered to our team.</p>
              <button type="button" className="btn btn-teal mt-6" onClick={() => setState("idle")}>Send another enquiry</button>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              {FIELDS.map(([k, label, type, auto]) => (
                <div key={k}><div className="field"><input {...aria(k)} type={type} autoComplete={auto} placeholder=" " value={data[k]} onChange={(e) => set(k, e.target.value)} /><label htmlFor={k}>{label}</label></div>{err(k)}</div>
              ))}
              <div className="sm:col-span-2"><div className="field"><select {...(({ maxLength: _omit, ...rest }) => rest)(aria("service"))} value={data.service} onChange={(e) => set("service", e.target.value)}><option value="" disabled>Select a service</option>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select><label htmlFor="service" className="raised">Service Interested In</label></div>{err("service")}</div>
              <div className="sm:col-span-2"><div className="field"><textarea {...aria("message")} rows={4} placeholder=" " value={data.message} onChange={(e) => set("message", e.target.value)} /><label htmlFor="message">Message</label></div>{err("message")}</div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-teal w-full justify-center" disabled={state === "sending"}>{state === "sending" ? <><LoaderCircle className="animate-spin" size={18} aria-hidden="true" />Sending…</> : <>Send Business Enquiry<Send size={18} aria-hidden="true" /></>}</button>
                <p className="mt-3 text-xs text-muted">We use these details only to respond to your enquiry. See our <a href="/privacy" className="underline">Privacy Policy</a>.</p>
                {state === "failed" && <div role="alert" className="alert"><p>{problem}</p><p className="mt-2 flex flex-wrap gap-4"><a href={`mailto:${SITE.email}?subject=${encodeURIComponent("ZeOza enquiry")}&body=${encodeURIComponent(body)}`}>Send by email instead</a><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></p></div>}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
