"use client";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion();

export function useInView<T extends Element>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}

export function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}><span className="mask"><span className="word" style={{ "--d": `${start + i * 70}ms` } as CSSProperties}>{w}</span></span>{" "}</span>
      ))}
    </>
  );
}

export function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`words ${seen ? "in" : ""} max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2"><Words text={title} /></h2>
      {text && <p className="mt-5 text-lg text-muted">{text}</p>}
    </div>
  );
}

/** Cursor spotlight (CSS variables) with optional 3D tilt. */
export function Tilt({ children, className = "", tilt = 7 }: { children: ReactNode; className?: string; tilt?: number }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!finePointer()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * tilt}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * tilt}deg`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return <div onPointerMove={move} onPointerLeave={leave} className={`tilt spot ${className}`}>{children}</div>;
}

export function Magnetic({ href, children, ghost = false, className = "" }: { href: string; children: ReactNode; ghost?: boolean; className?: string }) {
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!finePointer()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
  };
  return (
    <a href={href} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.translate = "0px 0px")} className={`btn ${ghost ? "btn-ghost" : "btn-teal"} ${className}`}>
      {children}<ArrowRight size={18} aria-hidden="true" className="arrow" />
    </a>
  );
}

export function Counter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>("0px");
  const [n, setN] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) { setN(value); return; }
    const a = from.current, t0 = performance.now();
    let id = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 900), v = a + (value - a) * (1 - Math.pow(1 - p, 3));
      from.current = v; setN(v);
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [seen, value]);
  return <span ref={ref} className="tabular-nums">{n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

export function Ring({ value, label, size = 120 }: { value: number; label: string; size?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>("0px");
  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="8" />
          <circle cx="50" cy="50" r="42" fill="none" stroke="#16D6C2" strokeWidth="8" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={seen ? 100 - value : 100} className="ring-arc" />
        </svg>
        <strong className="absolute inset-0 grid place-items-center font-display text-xl"><Counter value={value} suffix="%" /></strong>
      </div>
      <span className="text-xs text-silver">{label}</span>
    </div>
  );
}
