import { NextResponse } from "next/server";

/**
 * İletişim formu endpoint'i.
 * Gelen mesajı sunucu log'una yazar. CONTACT_WEBHOOK_URL env tanımlıysa
 * (örn. e-posta servisi / Google Sheets / Slack) oraya da iletir.
 */
export async function POST(req: Request) {
  try {
    const data = await req.json();
    if (!data?.name || !data?.email || !data?.message) {
      return NextResponse.json({ error: "Eksik bilgi" }, { status: 400 });
    }

    const payload = { ...data, receivedAt: new Date().toISOString() };
    console.log("[İLETİŞİM]", JSON.stringify(payload));

    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch((e) => console.error("Webhook hatası:", e));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
