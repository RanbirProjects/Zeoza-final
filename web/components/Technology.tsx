"use client";
import { useState } from "react";
import { Activity, FileText } from "lucide-react";
import { Counter, Heading, Reveal, Ring, useInView } from "./ui";

// DEMONSTRATION DATA ONLY. None of these figures are ZeOza results.
const DATA = {
  "30 days": { trend: [22, 28, 26, 35, 39, 44, 52, 58], accounts: 1240, contacts: 3860, promises: 410, rings: [62, 71, 48] },
  "90 days": { trend: [18, 25, 34, 38, 49, 55, 61, 70], accounts: 3580, contacts: 11240, promises: 1315, rings: [68, 76, 57] },
  "12 months": { trend: [12, 24, 31, 47, 52, 66, 74, 84], accounts: 12900, contacts: 46800, promises: 5420, rings: [74, 82, 66] },
};
type Range = keyof typeof DATA;

export default function Technology() {
  const [range, setRange] = useState<Range>("90 days");
  const [point, setPoint] = useState<number | null>(null);
  const [ref, seen] = useInView<HTMLDivElement>();
  const d = DATA[range];
  const xy = d.trend.map((v, i) => [20 + i * 80, 200 - v * 2]);
  const line = "M" + xy.map((p) => p.join(" ")).join(" L");
  const shown = point ?? d.trend.length - 1;
  return (
    <section id="technology" className="section dark relative overflow-hidden">
      <div className="mesh" aria-hidden="true" />
      <div className="wrap relative">
        <Heading eyebrow="Technology & Analytics" title="Technology That Powers Smarter Operations." />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="badge">Illustrative demonstration data. Not real company results.</p>
          <div className="seg" role="group" aria-label="Reporting period">{(Object.keys(DATA) as Range[]).map((r) => <button key={r} type="button" aria-pressed={r === range} onClick={() => { setRange(r); setPoint(null); }}>{r}</button>)}</div>
        </div>
        <div ref={ref} className="mt-6 grid gap-5 sm:grid-cols-3">
          {([["Accounts in portfolio", d.accounts], ["Customer contacts", d.contacts], ["Promises to pay", d.promises]] as const).map(([l, v], i) => (
            <Reveal key={l} delay={i * 90}><div className="glass metric"><p className="text-sm text-silver">{l} <em>(sample)</em></p><p className="mt-1 font-display text-4xl font-extrabold"><Counter value={v} /></p></div></Reveal>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[2fr_1fr]">
          <div className="glass panel">
            <div className="flex flex-wrap justify-between gap-2"><h3 className="font-display font-bold">Portfolio analytics: recovery progress</h3><p className="text-sm text-teal" aria-live="polite">Week {shown + 1}: {d.trend[shown]}% (sample)</p></div>
            <svg viewBox="0 0 600 220" className="mt-4 w-full overflow-visible">
              <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16D6C2" stopOpacity=".35" /><stop offset="1" stopColor="#16D6C2" stopOpacity="0" /></linearGradient></defs>
              {[0, 25, 50, 75, 100].map((g) => <line key={g} x1="0" x2="600" y1={200 - g * 2} y2={200 - g * 2} stroke="#fff" strokeOpacity=".08" />)}
              <path d={`${line} L580 200 L20 200Z`} fill="url(#fill)" />
              {seen && <path key={range} className="draw-once" pathLength={1} d={line} fill="none" stroke="#16D6C2" strokeWidth="3" strokeLinejoin="round" />}
              {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === shown ? 8 : 5} fill="#0A1428" stroke="#16D6C2" strokeWidth="3" tabIndex={0} role="img" aria-label={`Week ${i + 1}: ${d.trend[i]} percent, sample`} onPointerEnter={() => setPoint(i)} onFocus={() => setPoint(i)} onClick={() => setPoint(i)} />)}
            </svg>
          </div>
          <div className="glass panel"><h3 className="font-display font-bold">Customer engagement</h3><div className="mt-5 grid grid-cols-3 gap-2 lg:grid-cols-1 lg:justify-items-center xl:grid-cols-3"><Ring size={86} value={d.rings[0]} label="Reach rate" /><Ring size={86} value={d.rings[1]} label="Follow-ups done" /><Ring size={86} value={d.rings[2]} label="Promises kept" /></div></div>
          <div className="glass panel"><h3 className="flex items-center gap-2 font-display font-bold"><Activity size={18} className="text-teal" aria-hidden="true" />Operational monitoring</h3>
            <div className="mt-5 flex h-24 items-end gap-1.5" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} className="monitor" style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${i * -0.17}s` }} />)}</div>
            <p className="mt-3 text-sm text-silver">Sample view of calling activity across a working day.</p></div>
          <div className="glass panel"><h3 className="flex items-center gap-2 font-display font-bold"><FileText size={18} className="text-teal" aria-hidden="true" />Performance reports</h3>
            <ul className="mt-4 space-y-3 text-sm">{["Daily activity summary", "Weekly portfolio review", "Monthly performance report"].map((r) => <li key={r} className="flex justify-between gap-3 border-b border-white/10 pb-3"><span>{r}</span><span className="text-silver">Sample</span></li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
