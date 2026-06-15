"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sss" className="bg-sky-gradient py-16 scroll-mt-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-brand font-bold text-sm uppercase tracking-wider">Merak Edilenler</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Sık Sorulan Sorular</h2>
        </div>

        <div className="mt-8 space-y-3">
          {site.faq.map((item, i) => (
            <div key={i} className="rounded-xl bg-white border border-sky-deep/40 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left font-semibold text-ink"
              >
                {item.q}
                <span className={`text-brand text-xl transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && <p className="px-5 pb-4 text-sm text-muted leading-relaxed">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
