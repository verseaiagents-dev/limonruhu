import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Star } from "./Icons";

export function ProductShowcase() {
  const { product, satinAl } = site;
  return (
    <section id="urun" className="bg-sky-gradient py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <span className="text-brand font-bold text-sm uppercase tracking-wider">Ürünümüz</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Tek Üründe Detaylı Temizlik</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl p-6 sm:p-10 shadow-soft">
          <div className="rounded-2xl bg-sky-gradient p-6">
            <Image
              src={product.image}
              alt={product.name}
              width={912}
              height={1163}
              className="mx-auto h-auto w-auto max-h-[420px] object-contain"
            />
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-ink leading-tight">
              Limon Ruhu <span className="text-brand">Detaylı Temizlik İlacı</span>
            </h3>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</div>
              <span className="text-sm font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-muted">({product.reviewCount} yorum)</span>
            </div>

            <p className="mt-4 text-muted leading-relaxed">{product.longDesc}</p>

          

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={satinAl.href} className="rounded-full bg-brand text-white font-bold px-7 py-3.5 shadow-brand hover:bg-brand-dark transition">
                {satinAl.label}
              </Link>
              <Link href="/nerede-kullanilir" className="rounded-full bg-white border border-sky-deep text-ink font-semibold px-7 py-3.5 hover:border-brand transition">
                Nerede Kullanılır?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
