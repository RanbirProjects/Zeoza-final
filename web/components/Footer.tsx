import { ArrowUp } from "lucide-react";
import { INDUSTRIES, NAV, SERVICES, SITE } from "@/lib/site";
import Socials from "./Socials";

export default function Footer() {
  const col = (title: string, items: [string, string][]) => (
    <nav aria-label={title}><h2 className="foot-title">{title}</h2><ul>{items.map(([t, h]) => <li key={t}><a href={h} className="foot-link">{t}</a></li>)}</ul></nav>
  );
  return (
    <footer className="footer">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr_1.4fr]">
        <div><img src="/logo.png" alt="ZeOza" width={150} height={61} loading="lazy" className="logo-plate w-[150px]" /><p className="mt-5 font-display font-bold">{SITE.tagline}</p><p className="mt-3 text-sm text-silver">ZeOza supports businesses with collection, loan recovery, telecalling, customer support and process outsourcing operations.</p><Socials /></div>
        {col("Quick Links", NAV.map(([id, t]) => [t, `/#${id}`]))}
        {col("Services", SERVICES.map((s) => [s, "/#services"]))}
        {col("Industries", INDUSTRIES.map((s) => [s, "/#industries"]))}
        <div><h2 className="foot-title">Contact</h2><ul><li><a className="foot-link break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></li><li><a className="foot-link" href={`tel:${SITE.tel}`}>{SITE.phone}</a></li><li className="text-sm text-silver">{SITE.office}</li></ul></div>
      </div>
      <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-silver">
        <p>© {new Date().getFullYear()} ZeOza. All rights reserved.</p>
        <p className="flex gap-6"><a className="foot-link" href="/privacy">Privacy Policy</a><a className="foot-link" href="/terms">Terms and Conditions</a></p>
        <a href="#home" className="to-top" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a>
      </div>
      <p className="wordmark" aria-hidden="true">ZeOza</p>
    </footer>
  );
}
