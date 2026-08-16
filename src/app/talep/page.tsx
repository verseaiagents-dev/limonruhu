import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { TalepForm } from "@/components/TalepForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.talep.title} | Limon Ruhu`,
  description: site.talep.subtitle,
  alternates: { canonical: "/talep" },
  robots: { index: true, follow: true },
};

export default function Talep() {
  const { talep, product, contact, features } = site;

  return (
    <>
      <PageHero title={talep.title} subtitle={talep.subtitle} />
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
          {/* Ürün özeti */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-sky-gradient px-6 py-5">
              <div className="flex items-end justify-center gap-5">
                {talep.urunler.map((u) => (
                  <figure key={u.ad} className="flex flex-col items-center gap-2">
                    <Image
                      src={u.gorsel}
                      alt={u.ad}
                      width={912}
                      height={1163}
                      className="h-36 w-auto object-contain"
                    />
                    <figcaption className="text-xs font-semibold text-ink text-center leading-tight">
                      {u.ad}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-black text-ink">{product.name}</h2>
              <p className="mt-2 text-muted leading-relaxed">{product.shortDesc}</p>
            </div>

            <ul className="space-y-2">
              {features.map((f) => (
                <li key={f} className="flex gap-3 text-ink/85 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-sky-deep/50 p-4">
              <div className="text-xs uppercase tracking-wide text-muted font-semibold">
                Tüketici Danışma Hattı
              </div>
              <a
                href={`tel:${contact.hotline.replace(/\s/g, "")}`}
                className="text-lg font-black text-brand"
              >
                {contact.hotline}
              </a>
            </div>
          </div>

          {/* Form */}
          <TalepForm />
        </div>
      </section>
    </>
  );
}
