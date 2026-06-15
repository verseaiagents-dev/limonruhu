import Link from "next/link";

export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-sky-gradient">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:text-brand">Anasayfa</Link>
          <span className="mx-2">›</span>
          <span className="text-ink font-medium">{title}</span>
        </nav>
        <h1 className="mt-3 text-3xl sm:text-4xl font-black text-ink">{title}</h1>
        {subtitle && <p className="mt-2 text-muted max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
