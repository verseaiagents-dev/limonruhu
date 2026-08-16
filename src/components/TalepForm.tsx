"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";

const BOS_FORM = {
  adSoyad: "",
  telefon: "",
  email: "",
  sehir: "",
  urun: site.talep.urunler[0].ad,
  adet: "1",
  talepTipi: site.talep.talepTipleri[0],
  mesaj: "",
  kvkk: false,
  website: "",
};

export function TalepForm() {
  const { talep, contact } = site;
  const [form, setForm] = useState(BOS_FORM);
  const [durum, setDurum] = useState<"bos" | "gonderiliyor" | "tamam" | "hata">("bos");
  const [hataMetni, setHataMetni] = useState("");

  function guncelle<K extends keyof typeof form>(alan: K, deger: (typeof form)[K]) {
    setForm((f) => ({ ...f, [alan]: deger }));
  }

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setDurum("gonderiliyor");
    setHataMetni("");
    try {
      const res = await fetch("/api/talep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, adet: Number(form.adet) }),
      });
      if (!res.ok) {
        const govde = await res.json().catch(() => null);
        throw new Error(govde?.error ?? "Talep gönderilemedi.");
      }
      setDurum("tamam");
      setForm(BOS_FORM);
    } catch (err) {
      setHataMetni(err instanceof Error ? err.message : "Talep gönderilemedi.");
      setDurum("hata");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-sky-deep/60 px-4 py-3 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition";
  const etiketCls = "block text-sm font-semibold text-ink mb-1.5";

  if (durum === "tamam") {
    return (
      <div className="rounded-3xl border-2 border-brand bg-brand/5 p-10 text-center flex flex-col items-center">
        <div className="text-5xl">✅</div>
        <h2 className="mt-4 text-2xl font-black text-ink">{talep.basarili.baslik}</h2>
        <p className="mt-2 text-muted max-w-md">{talep.basarili.metin}</p>
        <a href={`tel:${contact.hotline}`} className="mt-4 font-bold text-brand">
          {contact.hotline}
        </a>
        <button
          onClick={() => setDurum("bos")}
          className="mt-5 rounded-full bg-brand text-white font-semibold px-6 py-2.5 hover:bg-brand-dark transition"
        >
          Yeni Talep Oluştur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="space-y-5 rounded-3xl border border-sky-deep/40 p-6 sm:p-8 shadow-soft">
      <p className="text-muted leading-relaxed">{talep.intro}</p>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="adSoyad" className={etiketCls}>Ad Soyad *</label>
          <input
            id="adSoyad"
            required
            autoComplete="name"
            value={form.adSoyad}
            onChange={(e) => guncelle("adSoyad", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="telefon" className={etiketCls}>Telefon *</label>
          <input
            id="telefon"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="05XX XXX XX XX"
            value={form.telefon}
            onChange={(e) => guncelle("telefon", e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className={etiketCls}>E-posta *</label>
          <input
            id="email"
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => guncelle("email", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="sehir" className={etiketCls}>Şehir</label>
          <input
            id="sehir"
            autoComplete="address-level1"
            value={form.sehir}
            onChange={(e) => guncelle("sehir", e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <fieldset>
        <legend className={etiketCls}>Ürün *</legend>
        <div className="grid grid-cols-2 gap-3">
          {talep.urunler.map((u) => {
            const secili = form.urun === u.ad;
            return (
              <label
                key={u.ad}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition ${
                  secili
                    ? "border-brand bg-brand/5"
                    : "border-sky-deep/60 hover:border-brand/50"
                }`}
              >
                <input
                  type="radio"
                  name="urun"
                  value={u.ad}
                  checked={secili}
                  onChange={() => guncelle("urun", u.ad)}
                  className="sr-only"
                />
                <Image
                  src={u.gorsel}
                  alt={u.ad}
                  width={912}
                  height={1163}
                  className="h-28 w-auto object-contain"
                />
                <span className="font-bold text-ink leading-tight">{u.ad}</span>
                <span className="text-xs text-muted leading-snug">{u.aciklama}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="adet" className={etiketCls}>Adet *</label>
          <input
            id="adet"
            required
            type="number"
            min={1}
            max={9999}
            inputMode="numeric"
            value={form.adet}
            onChange={(e) => guncelle("adet", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="talepTipi" className={etiketCls}>Talep Tipi</label>
          <select id="talepTipi" value={form.talepTipi} onChange={(e) => guncelle("talepTipi", e.target.value)} className={inputCls}>
            {talep.talepTipleri.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mesaj" className={etiketCls}>Eklemek istedikleriniz</label>
        <textarea
          id="mesaj"
          rows={4}
          value={form.mesaj}
          onChange={(e) => guncelle("mesaj", e.target.value)}
          className={inputCls}
        />
      </div>

      {/* Bal küpü: ekran okuyucudan ve gözden gizli, botlar doldurur */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website}
        onChange={(e) => guncelle("website", e.target.value)}
        className="absolute left-[-9999px] w-px h-px opacity-0"
      />

      <label className="flex items-start gap-3 text-sm text-muted leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.kvkk}
          onChange={(e) => guncelle("kvkk", e.target.checked)}
          className="mt-0.5 w-5 h-5 shrink-0 accent-[var(--color-brand)]"
        />
        <span>{talep.kvkkMetni}</span>
      </label>

      <button
        type="submit"
        disabled={durum === "gonderiliyor"}
        className="w-full rounded-full bg-brand text-white font-bold py-4 shadow-brand hover:bg-brand-dark transition disabled:opacity-60"
      >
        {durum === "gonderiliyor" ? "Gönderiliyor..." : "Talebi Gönder"}
      </button>

      {durum === "hata" && (
        <p role="alert" className="text-sm text-accent text-center">
          {hataMetni} Dilerseniz {contact.hotline} numarasından bize ulaşabilirsiniz.
        </p>
      )}
    </form>
  );
}
