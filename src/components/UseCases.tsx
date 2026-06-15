import { site } from "@/content/site";
import { Icons } from "./Icons";

export function UseCases() {
  return (
    <section id="kullanim" className="bg-white py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-brand font-bold text-sm uppercase tracking-wider">Tek Üründe Her Şey</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Nerede Kullanılır?</h2>
          <p className="mt-3 text-muted">
            Evdeki onlarca temizlik ürününü tek şişeye sığdırdık. İşte Limon Ruhu&apos;nun çözdüğü yüzeyler:
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {site.useCases.map((u) => {
            const Icon = Icons[u.icon] ?? Icons.shield;
            return (
              <div key={u.title} className="group rounded-2xl border border-sky-deep/40 p-6 hover:border-brand hover:shadow-soft transition bg-white">
                <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition">
                  <Icon />
                </div>
                <h3 className="mt-4 font-bold text-lg text-ink">{u.title}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{u.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {site.features.map((f) => (
            <span key={f} className="rounded-full bg-sky/60 text-brand-dark text-sm font-medium px-4 py-2">
              ✓ {f}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
