"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      let current = "home";
      NAV.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id; });
      if (max > 0 && window.scrollY >= max - 4) current = "careers";
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1180px)");
    const resize = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", resize);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); wide.removeEventListener("change", resize); };
  }, [open]);

  return (
    <header className={`header ${solid || open ? "header-solid" : ""}`}>
      <div ref={bar} className="progress" aria-hidden="true" />
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <a href="#home" aria-label="ZeOza home" onClick={() => setOpen(false)}><img src="/logo.png" alt="ZeOza" width={128} height={52} className="logo-plate h-[52px] w-auto" /></a>
        <nav aria-label="Main" className="hidden items-center gap-6 min-[1180px]:flex">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className="navlink" aria-current={active === id ? "true" : undefined}>{label}</a>)}
          <a href="#contact" className="btn btn-teal btn-sm">Let&apos;s Talk</a>
        </nav>
        <button ref={toggle} type="button" className="grid size-12 place-items-center rounded-full border border-white/20 text-white min-[1180px]:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" className="mobile-menu min-[1180px]:hidden" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
            <a href="#contact" className="btn btn-teal mt-5" onClick={() => setOpen(false)}>Let&apos;s Talk</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
