import { SITE } from "@/lib/site";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function Legal({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <main className="light tint min-h-screen pb-20">
      <header className="legal-hero dark">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="/" aria-label="ZeOza home"><img src="/logo.png" alt="ZeOza" width={128} height={52} className="logo-plate h-[52px] w-auto" /></a>
            <a href="/" className="btn btn-ghost btn-sm">← Back to home</a>
          </div>
          <h1 className="h2 mt-14">{title}</h1>
        </div>
      </header>
      <div className="wrap mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        <nav aria-label="On this page" className="toc">{sections.map(([h]) => <a key={h} href={`#${slug(h)}`}>{h}</a>)}</nav>
        <article className="legal-card">
          <p className="rounded-xl border border-amber-500 bg-amber-50 p-4 text-sm">Draft placeholder. Have this reviewed and approved by a qualified legal adviser before publishing.</p>
          {sections.map(([h, p]) => <section key={h} id={slug(h)} className="mt-9 scroll-mt-6"><h2 className="font-display text-xl font-bold">{h}</h2><p className="mt-2 text-muted">{p}</p></section>)}
          <p className="mt-10 border-t border-navy/10 pt-6">Questions: <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </article>
      </div>
    </main>
  );
}
