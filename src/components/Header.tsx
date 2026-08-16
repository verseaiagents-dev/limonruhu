"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { DocumentIcon } from "./Icons";
import { site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-sky-deep/40 shadow-[0_2px_12px_-8px_rgba(0,0,0,0.2)]">
      <div className="mx-auto max-w-6xl px-4 h-[104px] flex items-center justify-between gap-4">
        {/* Logo — Asperox tarzı beyaz kart (%75 büyütüldü) */}
        <Link href="/" aria-label={site.brand.name} className="rounded-xl bg-white px-1 py-1 shrink-0">
          <Logo className="h-[77px] w-auto" />
        </Link>

        {/* Masaüstü menü */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-semibold text-ink/85">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-brand transition">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.sunum.href}
            download={site.sunum.fileName}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-brand text-brand text-sm font-bold px-5 py-2.5 hover:bg-brand hover:text-white transition"
          >
            <DocumentIcon className="w-4 h-4" />
            {site.sunum.label}
          </a>
          <Link
            href={site.satinAl.href}
            className="hidden sm:inline-flex rounded-full bg-brand text-white text-sm font-bold px-6 py-2.5 shadow-brand hover:bg-brand-dark transition"
          >
            {site.satinAl.label}
          </Link>
          {/* Mobil menü butonu */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex flex-col gap-[5px] p-2"
            aria-label="Menü"
          >
            <span className="w-6 h-0.5 bg-ink" />
            <span className="w-6 h-0.5 bg-ink" />
            <span className="w-6 h-0.5 bg-ink" />
          </button>
        </div>
      </div>

      {/* Mobil açılır menü */}
      {open && (
        <nav className="md:hidden border-t border-sky-deep/40 bg-white px-4 py-3 flex flex-col gap-1">
          {site.nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-2.5 font-semibold text-ink hover:text-brand"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={site.sunum.href}
            download={site.sunum.fileName}
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-brand text-brand text-center font-bold px-6 py-3"
          >
            <DocumentIcon className="w-4 h-4" />
            {site.sunum.label}
          </a>
          <Link
            href={site.satinAl.href}
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-brand text-white text-center font-bold px-6 py-3"
          >
            {site.satinAl.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
