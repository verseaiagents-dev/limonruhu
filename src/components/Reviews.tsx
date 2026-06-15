import { site } from "@/content/site";
import { Star } from "./Icons";

export function Reviews() {
  const { reviews, product } = site;
  return (
    <section id="yorumlar" className="bg-white py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="text-brand font-bold text-sm uppercase tracking-wider">Müşteri Yorumları</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Binlerce Mutlu Kullanıcı</h2>
          <div className="mt-3 flex items-center justify-center gap-3">
            <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-5 h-5" />)}</div>
            <span className="font-bold text-ink">{product.rating.toFixed(1)} / 5</span>
            <span className="text-muted">• {product.reviewCount} değerlendirme</span>
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r, i) => (
            <div key={i} className="rounded-2xl border border-sky-deep/40 p-5 bg-white shadow-soft">
              <div className="flex">{Array.from({ length: r.rating }).map((_, j) => <Star key={j} />)}</div>
              <p className="mt-3 text-sm text-ink/90 leading-relaxed">“{r.text}”</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand/15 text-brand-dark font-bold flex items-center justify-center text-sm">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  <div className="text-xs text-muted">{r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
