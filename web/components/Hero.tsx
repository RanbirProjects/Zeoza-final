"use client";
import type { CSSProperties, PointerEvent } from "react";
import { Activity, ChartPie, Users } from "lucide-react";
import NetworkSphere from "./NetworkSphere";
import { SERVICES } from "@/lib/site";
import { Magnetic, Words, reducedMotion } from "./ui";

export default function Hero() {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.style.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`);
    el.style.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
  };
  return (
    <section id="home" className="hero" onPointerMove={move}>
      <div className="mesh" aria-hidden="true" /><div className="gridlines" aria-hidden="true" /><div className="beams" aria-hidden="true" /><div className="spotlight" aria-hidden="true" />
      <div className="particles" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ left: `${(i * 47) % 100}%`, top: `${(i * 29) % 100}%`, "--d": `${-(i % 9)}s` } as CSSProperties} />)}</div>
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.18fr_1fr]">
        <div className="words in hero-copy">
          <p className="eyebrow fade" style={{ "--d": "500ms" } as CSSProperties}>Better results through technology and people</p>
          <h1 className="h1"><span className="block"><Words text="Smarter Recovery." start={650} /></span><span className="block grad"><Words text="Stronger Relationships." start={800} /></span></h1>
          <p className="fade mt-6 max-w-xl text-lg text-silver" style={{ "--d": "1050ms" } as CSSProperties}>Empowering financial institutions and businesses with intelligent collection strategies, professional customer engagement and technology-driven BPO solutions.</p>
          <div className="fade mt-9 flex flex-wrap gap-4" style={{ "--d": "1200ms" } as CSSProperties}>
            <Magnetic href="#services">Explore Our Services</Magnetic>
            <Magnetic href="#contact" ghost>Talk to Our Team</Magnetic>
          </div>
        </div>
        <div className="stage">
          <div className="halo" aria-hidden="true"><i /><i /></div>
          <NetworkSphere />
          <div className="float f1"><div className="glass dash"><p className="dash-title"><Activity size={16} aria-hidden="true" />Recovery Performance</p>
            <svg viewBox="0 0 160 50" aria-hidden="true" className="w-full"><path className="draw" pathLength={1} d="M2 44 22 38 40 41 62 28 82 31 104 18 126 21 158 5" fill="none" stroke="#16D6C2" strokeWidth="2.5" strokeLinecap="round" /></svg></div></div>
          <div className="float f2"><div className="glass dash"><p className="dash-title"><Users size={16} aria-hidden="true" />Customer Engagement</p>
            <div className="eq" aria-hidden="true">{[40, 65, 50, 80, 60, 92, 74, 85].map((h, i) => <i key={i} style={{ height: `${h}%`, "--d": `${i * -0.3}s` } as CSSProperties} />)}</div></div></div>
          <div className="float f3"><div className="glass dash"><p className="dash-title"><ChartPie size={16} aria-hidden="true" />Portfolio Analytics</p>
            {[["Retail", 78], ["Vehicle", 56], ["Personal", 41]].map(([l, v]) => <div key={l} className="meter"><span>{l}</span><i><b style={{ width: `${v}%` }} /></i></div>)}</div></div>
          <p className="absolute -bottom-3 left-0 right-0 text-center text-xs text-silver">Illustrative dashboard visuals</p>
        </div>
      </div>
      <div className="wrap rail-wrap fade" style={{ "--d": "1400ms" } as CSSProperties}>
        <ul className="rail" aria-label="Services">{SERVICES.map((s, i) => <li key={s}><a href="#services"><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{s}</a></li>)}</ul>
      </div>
    </section>
  );
}
