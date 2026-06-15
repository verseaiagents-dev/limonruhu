import { site } from "@/content/site";

export function HowToUse() {
  return (
    <section id="nasil" className="bg-sky-gradient py-16 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <span className="text-brand font-bold text-sm uppercase tracking-wider">3 Adımda Temizlik</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Nasıl Kullanılır?</h2>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {site.howToUse.map((s) => (
            <div key={s.step} className="relative rounded-2xl bg-white p-7 shadow-soft text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-brand text-white text-2xl font-black flex items-center justify-center shadow-brand">
                {s.step}
              </div>
              <h3 className="mt-4 font-bold text-lg text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
