"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { site } from "@/content/site";

export function HeroSlider() {
  const slides = site.heroSlides;
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((p) => (p + d + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const s = slides[i];

  return (
    <section className="relative bg-sky-gradient overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="relative rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark overflow-hidden shadow-soft min-h-[360px] sm:min-h-[420px]">
          {/* dekoratif limon dilimi */}
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-lemon/30 blur-2xl" aria-hidden />
          <div className="absolute -left-10 -bottom-10 w-52 h-52 rounded-full bg-white/10 blur-2xl" aria-hidden />

          <div className="relative grid sm:grid-cols-2 items-center gap-6 p-8 sm:p-12">
            <div className="text-white">
              <span className="inline-block rounded-full bg-white/15 text-white text-xs font-semibold px-4 py-1.5 mb-4">
                {s.eyebrow}
              </span>
              <h1 className="font-black leading-[0.95] tracking-tight">
                <span className="block text-lemon text-5xl sm:text-6xl italic drop-shadow">{s.titleTop}</span>
                <span className="block text-white text-4xl sm:text-5xl mt-1">{s.titleBottom}</span>
              </h1>
              <p className="mt-4 text-white/90 max-w-md">{s.text}</p>
              <a
                href={s.ctaHref || site.satinAl.href}
                target={s.ctaHref ? undefined : "_blank"}
                rel="noopener"
                className="mt-6 inline-block rounded-full bg-lemon text-ink font-bold px-7 py-3.5 shadow-lg hover:brightness-105 transition"
              >
                {s.cta}
              </a>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden ring-4 ring-white/20 shadow-2xl animate-floaty">
                <Image
                  src={s.image}
                  alt={`${s.titleTop} ${s.titleBottom}`}
                  width={1280}
                  height={720}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* oklar */}
          {slides.length > 1 && (
            <>
              <button onClick={() => go(-1)} aria-label="Önceki" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 text-ink text-lg font-bold flex items-center justify-center hover:bg-white transition">‹</button>
              <button onClick={() => go(1)} aria-label="Sonraki" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 text-ink text-lg font-bold flex items-center justify-center hover:bg-white transition">›</button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, idx) => (
                  <button key={idx} onClick={() => setI(idx)} aria-label={`Slayt ${idx + 1}`} className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-white" : "w-2 bg-white/50"}`} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
