import { Building2, CreditCard, Landmark, PiggyBank, ShieldCheck, Smartphone, Store, Wallet } from "lucide-react";

// Neutral industry labels. Replace with real client logos ONLY where a relationship and written permission exist:
// add `logo: "/clients/name.svg"` to an item and it renders in grayscale, turning to colour on hover.
const ITEMS: { label: string; Icon: typeof Landmark; color: string; logo?: string }[] = [
  { label: "Banking", Icon: Landmark, color: "#1d4ed8" }, { label: "NBFC", Icon: Building2, color: "#0a7d71" },
  { label: "Fintech", Icon: Smartphone, color: "#7c3aed" }, { label: "Lending", Icon: Wallet, color: "#c2410c" },
  { label: "Insurance Services", Icon: ShieldCheck, color: "#0369a1" }, { label: "Consumer Finance", Icon: CreditCard, color: "#be185d" },
  { label: "Microfinance", Icon: PiggyBank, color: "#15803d" }, { label: "Retail Credit", Icon: Store, color: "#a16207" },
];

export default function Marquee() {
  return (
    <section className="light border-b border-navy/10 py-14" aria-labelledby="partners">
      <div className="wrap text-center">
        <h2 id="partners" className="font-display text-2xl font-bold md:text-3xl">Trusted Partnerships. Stronger Business Outcomes.</h2>
        <p className="mt-2 text-sm text-muted">Placeholder industry labels shown. These are not client names or endorsements.</p>
      </div>
      <div className="marquee">
        <div className="track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {ITEMS.map(({ label, Icon, color, logo }) => (
                <li key={label} style={{ ["--c" as string]: color }}>{logo ? <img src={logo} alt={label} className="h-9 w-auto" /> : <><Icon aria-hidden="true" />{label}</>}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
