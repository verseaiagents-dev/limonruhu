import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/content/site";

export function Footer() {
  const { footer, contact, brand, nav, satinAl, product } = site;
  return (
    <footer className="bg-white border-t border-sky-deep/40">
      {/* Üst şerit: Tüketici Danışma Hattı (Asperox tarzı) */}
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-4 gap-8">
        {/* Danışma hattı */}
        <div className="md:col-span-1">
          <Logo className="h-[84px] w-auto" />
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-sky-deep/50 p-3">
            <div className="w-11 h-11 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xl shrink-0">☎</div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted font-semibold">Tüketici Danışma Hattı</div>
              <a href={`tel:${contact.hotline.replace(/\s/g, "")}`} className="text-lg font-black text-brand">{contact.hotline}</a>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-ink">{contact.companyLegal}</p>
          <p className="mt-1 text-sm text-muted leading-relaxed">{contact.addressLine}</p>
        </div>

        {/* Ürün */}
        <div>
          <h4 className="font-bold text-ink mb-3">Ürün</h4>
          <ul className="space-y-2 text-sm text-muted">
            {product.sizes.map((s) => (
              <li key={s}>Limon Ruhu {s}</li>
            ))}
            <li><a href={satinAl.href} target="_blank" rel="noopener" className="hover:text-brand">Satın Al</a></li>
          </ul>
        </div>

        {/* Kurumsal */}
        <div>
          <h4 className="font-bold text-ink mb-3">Kurumsal</h4>
          <ul className="space-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-brand">{n.label}</Link></li>
            ))}
            <li><Link href="/iletisim" className="hover:text-brand">Bize Ulaşın</Link></li>
          </ul>
        </div>

        {/* İletişim + sosyal */}
        <div>
          <h4 className="font-bold text-ink mb-3">İletişim</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>📞 <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-brand">{contact.phone}</a></li>
            <li>✉️ <a href={`mailto:${contact.email}`} className="hover:text-brand">{contact.email}</a></li>
            <li className="flex gap-3 pt-1">
              <a href={contact.instagram} target="_blank" rel="noopener" className="hover:text-brand">Instagram</a>
              <a href={contact.youtube} target="_blank" rel="noopener" className="hover:text-brand">YouTube</a>
            </li>
          </ul>
          <a href={satinAl.href} target="_blank" rel="noopener" className="mt-4 inline-block rounded-full bg-brand text-white font-bold px-6 py-2.5 shadow-brand hover:bg-brand-dark transition">
            {satinAl.label}
          </a>
        </div>
      </div>

      <div className="border-t border-sky-deep/40">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted flex flex-wrap justify-between gap-2">
          <span>{footer.copyright}</span>
          <span>Üretici: {brand.company} • {brand.domain}</span>
        </div>
      </div>
    </footer>
  );
}
