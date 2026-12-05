import { BadgeCheck, Building2, ClipboardCheck, CreditCard, Cpu, Eye, FileText, Gauge, HandCoins, HeartHandshake, Landmark, Layers, ChartLine, ListChecks, Lock, MessageSquare, Scaling, ShieldCheck, Smartphone, Users, Wallet } from "lucide-react";
import { INDUSTRIES, SITE } from "@/lib/site";
import { Heading, Magnetic, Reveal, Tilt } from "./ui";

function Lines() {
  return (
    <svg className="bg-lines" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
      {["M0 120C250 40 420 260 700 170S1050 90 1200 200", "M0 420C220 520 480 300 720 410S1040 520 1200 380", "M120 600C300 380 640 520 780 300S1000 60 1200 40"].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export function Industries() {
  const icons = [Landmark, Building2, Smartphone, HandCoins, Wallet, CreditCard];
  const copy = ["Support for retail and business lending portfolios.", "Operations shaped around diverse loan products.", "Digital-first customer engagement for fast-moving platforms.", "Structured follow-up across the lending lifecycle.", "Process support for financial service providers.", "Considerate engagement for consumer credit accounts."];
  return (
    <section id="industries" className="section light relative overflow-hidden">
      <Lines />
      <div className="wrap relative">
        <Heading center eyebrow="Industries We Serve" title="Supporting Businesses Across Financial Ecosystems." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((n, i) => { const Icon = icons[i]; return (
            <Reveal key={n} delay={(i % 3) * 90} className="h-full">
              <Tilt tilt={4} className="card card-light industry h-full"><span className="index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><span className="icon icon-pulse"><Icon aria-hidden="true" /></span><h3 className="h3 mt-5">{n}</h3><p className="mt-2 text-muted">{copy[i]}</p><span className="connector" aria-hidden="true" /></Tilt>
            </Reveal>); })}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  const items = [
    [Cpu, "Technology-Driven Operations", "Digital tools that organise work and keep activity visible."],
    [Users, "Professional Teams", "People guided by clear communication expectations."],
    [FileText, "Transparent Reporting", "Reporting that shows what was done and what happened."],
    [HeartHandshake, "Customer-Centric Approach", "Respectful conversations that protect your relationships."],
    [ListChecks, "Structured Processes", "Defined steps from onboarding through to reporting."],
    [Scaling, "Scalable Business Solutions", "Engagements shaped to your volumes and priorities."],
  ] as const;
  return (
    <section id="why" className="section light tint">
      <div className="wrap">
        <Heading eyebrow="Why ZeOza" title="Why Businesses Choose ZeOza." />
        <div className="bento mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 90} className="h-full"><Tilt tilt={5} className="card card-light h-full"><span className="icon icon-pulse"><Icon aria-hidden="true" /></span><h3 className="h3 mt-5">{t}</h3><p className="mt-2 text-muted">{d}</p></Tilt></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const items = [
    [MessageSquare, "Responsible customer engagement", "Communication that is respectful and purposeful."],
    [Lock, "Data protection awareness", "Care in how customer information is accessed and handled."],
    [Eye, "Process transparency", "Clear visibility into how work is carried out."],
    [Gauge, "Operational monitoring", "Regular review of activity and quality."],
    [ClipboardCheck, "Compliance-focused workflows", "Processes designed with applicable rules and client policies in mind."],
    [BadgeCheck, "Professional communication standards", "Consistent conduct expectations for every interaction."],
  ] as const;
  return (
    <section id="trust" className="section dark relative overflow-hidden">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Heading eyebrow="Trust, Security & Compliance" title="Built on Trust. Driven by Responsibility." />
          <Reveal>
            <svg viewBox="0 0 320 300" className="mx-auto mt-10 w-full max-w-sm" aria-hidden="true">
              {[140, 112].map((r) => <circle key={r} className="orbit" cx="160" cy="150" r={r} fill="none" stroke="#16D6C2" strokeOpacity=".25" strokeDasharray="4 10" />)}
              <path className="draw" pathLength={1} d="M160 55 235 83v62c0 50-31 83-75 101-44-18-75-51-75-101V83Z" fill="#16D6C2" fillOpacity=".08" stroke="#16D6C2" strokeWidth="3" />
              <rect x="132" y="138" width="56" height="48" rx="8" fill="#16D6C2" /><path d="M142 138v-14a18 18 0 0 1 36 0v14" fill="none" stroke="#16D6C2" strokeWidth="6" /><path d="m148 162 9 9 16-18" fill="none" stroke="#0A1428" strokeWidth="5" strokeLinecap="round" />
              <g className="bob"><circle cx="250" cy="215" r="24" fill="#101D36" stroke="#16D6C2" strokeWidth="2" /><path d="m240 215 7 7 13-14" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></g>
            </svg>
          </Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map(([Icon, t, d], i) => <li key={t}><Reveal delay={(i % 2) * 100} className="h-full"><Tilt tilt={3} className="card h-full"><Icon className="text-teal" aria-hidden="true" /><h3 className="mt-4 font-display font-bold">{t}</h3><p className="mt-2 text-sm text-silver">{d}</p></Tilt></Reveal></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta-band light">
      <div className="wrap"><div className="cta relative overflow-hidden text-center">
      <Lines /><div className="beams" aria-hidden="true" />
      <ShieldCheck className="shape left-[8%] top-[20%]" aria-hidden="true" /><Layers className="shape right-[10%] top-[30%]" aria-hidden="true" /><ChartLine className="shape bottom-[14%] left-[18%]" aria-hidden="true" />
      <div className="relative px-6">
        <Reveal>
          <h2 className="h2 mx-auto max-w-4xl">Let&apos;s Build Smarter Business Operations Together.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-silver">Looking for a reliable partner for collection operations, loan recovery or BPO services? Connect with ZeOza and explore the possibilities.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4"><Magnetic href="#contact">Talk to Our Team</Magnetic><Magnetic href="#services" ghost>Explore Our Services</Magnetic></div>
        </Reveal>
      </div>
      </div></div>
    </section>
  );
}

export function Careers() {
  return (
    <section id="careers" className="light py-20">
      <div className="wrap"><div className="career flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl"><p className="eyebrow">Careers</p><h2 className="font-display text-3xl font-extrabold">Interested in working with ZeOza?</h2><p className="mt-3 text-muted">Share your profile for telecalling, collections or customer support roles. Specific openings will be listed here when available.</p></div>
        <Magnetic href={`mailto:${SITE.email}?subject=${encodeURIComponent("Careers at ZeOza")}`}>Email Your Profile</Magnetic>
      </div></div>
    </section>
  );
}
