"use client";

import { useState } from "react";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-sky-deep/60 px-4 py-3 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition";

  if (status === "ok") {
    return (
      <div className="rounded-3xl border-2 border-brand bg-brand/5 p-10 text-center flex flex-col items-center justify-center">
        <div className="text-5xl">✅</div>
        <h3 className="mt-4 text-2xl font-black text-ink">Mesajınız Alındı!</h3>
        <p className="mt-2 text-muted">En kısa sürede size dönüş yapacağız.</p>
        <button onClick={() => setStatus("idle")} className="mt-5 rounded-full bg-brand text-white font-semibold px-6 py-2.5">
          Yeni Mesaj
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-sky-deep/40 p-6 shadow-soft">
      <input required placeholder="Ad Soyad" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} />
      <div className="grid sm:grid-cols-2 gap-4">
        <input required type="email" placeholder="E-posta" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} />
        <input type="tel" placeholder="Telefon" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} />
      </div>
      <textarea required placeholder="Mesajınız" rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} className={inputCls} />
      <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-brand text-white font-bold py-4 shadow-brand hover:bg-brand-dark transition disabled:opacity-60">
        {status === "sending" ? "Gönderiliyor..." : "Mesajı Gönder"}
      </button>
      {status === "error" && <p className="text-sm text-accent text-center">Bir hata oluştu, lütfen tekrar deneyin.</p>}
    </form>
  );
}
