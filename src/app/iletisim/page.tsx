import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "İletişim | Limon Ruhu",
  description: "Limon Ruhu ve Nexa Kimya ile iletişime geçin.",
};

export default function Iletisim() {
  const { contact } = site;
  return (
    <>
      <PageHero title="İletişim" subtitle="Sorularınız için bize ulaşın, en kısa sürede dönüş yapalım." />
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-10">
          {/* Bilgiler */}
          <div className="space-y-5">
            <div className="flex items-center gap-4 rounded-2xl border border-sky-deep/50 p-4">
              <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xl">☎</div>
              <div>
                <div className="text-xs uppercase tracking-wide text-muted font-semibold">Tüketici Danışma Hattı</div>
                <a href={`tel:${contact.hotline.replace(/\s/g, "")}`} className="text-lg font-black text-brand">{contact.hotline}</a>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-sky-deep/50 p-4">
              <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xl">✉️</div>
              <div>
                <div className="text-xs uppercase tracking-wide text-muted font-semibold">E-posta</div>
                <a href={`mailto:${contact.email}`} className="font-semibold text-ink">{contact.email}</a>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-sky-deep/50 p-4">
              <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xl">📍</div>
              <div>
                <div className="text-xs uppercase tracking-wide text-muted font-semibold">Üretici</div>
                <div className="font-semibold text-ink">{contact.addressLine}</div>
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <a href={contact.instagram} target="_blank" rel="noopener" className="rounded-full border border-sky-deep px-5 py-2 text-sm font-semibold hover:border-brand hover:text-brand transition">Instagram</a>
              <a href={contact.youtube} target="_blank" rel="noopener" className="rounded-full border border-sky-deep px-5 py-2 text-sm font-semibold hover:border-brand hover:text-brand transition">YouTube</a>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </>
  );
}
