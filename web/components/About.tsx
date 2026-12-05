"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChartColumn, Headset, Workflow } from "lucide-react";
import { Heading, Magnetic, Reveal, useInView } from "./ui";

export default function About() {
  const root = useRef<HTMLElement>(null);
  const [art, seen] = useInView<HTMLDivElement>();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-depth]", root.current).forEach((el) => {
        const d = Number(el.dataset.depth);
        gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="about" ref={root} className="section light overflow-hidden">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Heading eyebrow="About ZeOza" title="Building Better Financial Operations Through People & Technology." />
          <Reveal delay={150}>
            <span className="accent-line" />
            <p className="text-lg text-muted">ZeOza is focused on helping businesses strengthen their collection operations, improve customer engagement and streamline business processes through structured strategies, skilled teams and technology-driven solutions.</p>
            <div className="mt-8"><Magnetic href="#services">Discover ZeOza</Magnetic></div>
          </Reveal>
        </div>
        <div ref={art} className={`art ${seen ? "in" : ""}`}>
          <div className="art-panel" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="size-full">
              {[60, 105, 150].map((r, i) => <circle key={r} cx="200" cy="200" r={r} className="orbit" style={{ animationDuration: `${30 + i * 14}s`, animationDirection: i % 2 ? "reverse" : "normal" }} fill="none" stroke="#16D6C2" strokeOpacity={0.55 - i * 0.12} strokeDasharray={`${r * 2} ${r * 0.5}`} strokeWidth="1.5" />)}
              <path className="flow" d="M30 300C110 290 120 190 200 200S300 110 375 90" fill="none" stroke="#16D6C2" strokeWidth="3" strokeDasharray="10 8" />
              <circle cx="200" cy="200" r="30" fill="#16D6C2" /><path d="m187 200 9 9 18-19" fill="none" stroke="#0A1428" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="art-chip left-0 top-10" data-depth="40"><Headset aria-hidden="true" />Skilled teams</div>
          <div className="art-chip right-0 top-1/2" data-depth="70"><Workflow aria-hidden="true" />Structured processes</div>
          <div className="art-chip bottom-6 left-8" data-depth="25"><ChartColumn aria-hidden="true" />Clear reporting</div>
        </div>
      </div>
    </section>
  );
}
