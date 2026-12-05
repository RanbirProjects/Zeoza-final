"use client";
import type { CSSProperties } from "react";
import { ArrowRight, Banknote, Database, Headphones, Landmark, Network, PhoneCall } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { Heading, Reveal, Tilt } from "./ui";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const visuals = [
  <svg key="g" viewBox="0 0 200 80"><path d="M5 75H195" stroke="#fff" strokeOpacity=".15" />{[22, 34, 30, 46, 54, 68].map((h, i) => <rect key={i} className="grow" style={delay(i * -0.4)} x={14 + i * 31} y={75 - h} width="16" height={h} rx="3" fill="#16D6C2" fillOpacity={0.35 + i * 0.12} />)}<path className="draw" pathLength={1} d="M20 46 51 36 82 39 113 23 144 16 180 4" fill="none" stroke="#fff" strokeWidth="2" /></svg>,
  <svg key="r" viewBox="0 0 200 80"><circle cx="100" cy="40" r="32" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="8" /><circle className="sweep" cx="100" cy="40" r="32" pathLength={100} fill="none" stroke="#16D6C2" strokeWidth="8" strokeLinecap="round" transform="rotate(-90 100 40)" /><path d="m89 40 8 8 15-16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>,
  <svg key="w" viewBox="0 0 200 80"><path className="flow" d="M30 40C60 40 60 15 100 15S140 40 170 40C140 40 140 65 100 65S60 40 30 40" fill="none" stroke="#16D6C2" strokeWidth="2" strokeDasharray="6 6" />{[[30, 40], [100, 15], [170, 40], [100, 65]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="#0A1428" stroke="#16D6C2" strokeWidth="2.5" />)}</svg>,
  <svg key="c" viewBox="0 0 200 80">{Array.from({ length: 21 }, (_, i) => <rect key={i} className="wave" style={delay(i * -0.13)} x={8 + i * 9} y="12" width="4" height="56" rx="2" fill="#16D6C2" />)}</svg>,
  <svg key="s" viewBox="0 0 200 80"><g className="bob"><path d="M62 14h76a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-42l-18 14V60h-16a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10Z" fill="#16D6C2" fillOpacity=".15" stroke="#16D6C2" strokeWidth="2" />{[80, 100, 120].map((x, i) => <circle key={x} className="blink" style={delay(i * 0.25)} cx={x} cy="37" r="5" fill="#16D6C2" />)}</g></svg>,
  <svg key="d" viewBox="0 0 200 80">{Array.from({ length: 36 }, (_, i) => <rect key={i} className="blink" style={delay(((i % 12) + Math.floor(i / 12)) * 0.14)} x={14 + (i % 12) * 15} y={12 + Math.floor(i / 12) * 21} width="10" height="14" rx="2" fill="#16D6C2" />)}</svg>,
];
const icons = [Banknote, Landmark, Network, PhoneCall, Headphones, Database];
const text = [
  ["Professional collection operations designed to support structured recovery processes and customer engagement.", "Early and late stage follow-ups, payment reminders and promise-to-pay tracking."],
  ["Structured loan recovery support with systematic portfolio handling and reporting.", "Account segmentation, resolution follow-up and coordination with your teams."],
  ["Flexible business process outsourcing solutions that help streamline operations.", "Defined workflows for back-office tasks, scoped to your volumes."],
  ["Professional telecalling operations focused on customer communication and engagement.", "Outbound and inbound calling with call guidelines and disposition records."],
  ["Customer support operations designed to deliver consistent and professional experiences.", "Query handling, escalation paths and consistent communication standards."],
  ["Structured financial operations support through scalable outsourcing solutions.", "Data processing, reconciliation support and periodic reporting."],
];

export default function Services() {
  return (
    <section id="services" className="section dark glow-top">
      <div className="wrap">
        <Heading eyebrow="Our Services" title="Solutions Designed for Better Business Performance." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((name, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={name} delay={(i % 3) * 100} className="h-full">
                <Tilt className="card service h-full">
                  <span className="index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div className="visual" aria-hidden="true">{visuals[i]}</div>
                  <div className="mt-6 flex items-center gap-3"><span className="icon"><Icon aria-hidden="true" /></span><h3 className="h3">{name}</h3></div>
                  <p className="mt-4 text-silver">{text[i][0]}</p>
                  <details className="more">
                    <summary aria-label={`Learn more about ${name}`}>Learn More <ArrowRight size={16} aria-hidden="true" /></summary>
                    <p>{text[i][1]} <a href="#contact" className="text-teal underline">Enquire about this service</a></p>
                  </details>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
