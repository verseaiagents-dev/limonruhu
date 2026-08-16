import { NextResponse } from "next/server";

/**
 * Satın alma talebi endpoint'i.
 * Talebi sunucu log'una yazar; TALEP_WEBHOOK_URL tanımlıysa
 * (n8n, e-posta servisi, Google Sheets vb.) oraya da iletir.
 */

type TalepGirdisi = {
  adSoyad?: unknown;
  telefon?: unknown;
  email?: unknown;
  sehir?: unknown;
  urun?: unknown;
  adet?: unknown;
  talepTipi?: unknown;
  mesaj?: unknown;
  kvkk?: unknown;
  website?: unknown;
};

function metin(v: unknown, enFazla = 500): string {
  return typeof v === "string" ? v.trim().slice(0, enFazla) : "";
}

const EMAIL_KALIBI = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const girdi = (await req.json()) as TalepGirdisi;

    // Bal küpü: gerçek kullanıcı bu alanı görmez, botlar doldurur.
    if (metin(girdi.website)) {
      return NextResponse.json({ ok: true });
    }

    const adSoyad = metin(girdi.adSoyad, 120);
    const telefon = metin(girdi.telefon, 30);
    const email = metin(girdi.email, 160).toLowerCase();
    const urun = metin(girdi.urun, 120);

    const eksikler: string[] = [];
    if (adSoyad.length < 2) eksikler.push("adSoyad");
    if (telefon.replace(/\D/g, "").length < 10) eksikler.push("telefon");
    if (!EMAIL_KALIBI.test(email)) eksikler.push("email");
    if (!urun) eksikler.push("urun");
    if (girdi.kvkk !== true) eksikler.push("kvkk");

    if (eksikler.length > 0) {
      return NextResponse.json(
        { error: "Eksik veya hatalı alan", alanlar: eksikler },
        { status: 400 },
      );
    }

    const adetSayi = Number(girdi.adet);
    const adet = Number.isFinite(adetSayi) && adetSayi > 0 ? Math.min(Math.floor(adetSayi), 9999) : 1;

    const talep = {
      adSoyad,
      telefon,
      email,
      sehir: metin(girdi.sehir, 80),
      urun,
      adet,
      talepTipi: metin(girdi.talepTipi, 80),
      mesaj: metin(girdi.mesaj, 2000),
      kvkkOnayi: true,
      alindiZamani: new Date().toISOString(),
    };

    console.log("[SATIN ALMA TALEBİ]", JSON.stringify(talep));

    const webhook = process.env.TALEP_WEBHOOK_URL;
    if (webhook) {
      const yanit = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(talep),
      }).catch((e: unknown) => {
        console.error("[TALEP] Webhook hatası:", e);
        return null;
      });

      if (!yanit || !yanit.ok) {
        console.error("[TALEP] Webhook iletilemedi, talep yalnızca log'da.");
        return NextResponse.json(
          { error: "Talep şu anda iletilemiyor, lütfen telefonla ulaşın." },
          { status: 502 },
        );
      }
    } else {
      console.warn("[TALEP] TALEP_WEBHOOK_URL tanımsız, talep yalnızca log'a yazıldı.");
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
