"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileSearch, FileText, HandCoins, Handshake, MessagesSquare } from "lucide-react";
import { Heading, reducedMotion } from "./ui";

const STEPS = [
  [Handshake, "Client Onboarding", "Understand business requirements and operational expectations."],
  [FileSearch, "Portfolio Analysis", "Organize portfolio information and establish operational strategies."],
  [MessagesSquare, "Customer Engagement", "Implement structured and professional communication processes."],
  [HandCoins, "Recovery Operations", "Execute responsible and compliant collection processes."],
  [FileText, "Performance Reporting", "Track outcomes and deliver transparent performance reports."],
] as const;

export default function Workflow() {
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const el = list.current!;
    if (reducedMotion()) { setReached(STEPS.length - 1); el.style.setProperty("--p", "1"); return; }
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: el, start: "top 75%",
      // Vertical timelines are tall, horizontal ones short, so the end point differs.
      end: () => (window.innerWidth >= 1024 ? "top 30%" : "bottom 60%"),
      onUpdate: (s) => { el.style.setProperty("--p", String(s.progress)); setReached(s.progress > 0 ? Math.floor(s.progress * (STEPS.length - 1) + 0.15) : -1); },
    });
    return () => trigger.kill();
  }, []);

  return (
    <section id="process" className="section dark alt">
      <div className="wrap">
        <Heading center eyebrow="How We Work" title="A Smarter Approach to Every Process." />
        <ol ref={list} className="timeline">
          {STEPS.map(([Icon, title, text], i) => (
            <li key={title} className={i <= reached ? "on" : ""}>
              <span className="node"><Icon aria-hidden="true" /></span>
              <div><p className="step-no">STEP {String(i + 1).padStart(2, "0")}</p><h3 className="h3">{title}</h3><p className="mt-2 text-sm text-silver">{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
