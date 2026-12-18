"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";
const TO = "info@towa-link.co.jp";

export default function ContactForm({ t }: { t: Dict }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const f = t.contact.form;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!FORMSPREE_ID) {
      const data = new FormData(form);
      const subject = String(data.get("subject") || "お問い合わせ");
      const body = [
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Company: ${data.get("company") || ""}`,
        "",
        String(data.get("message") || ""),
      ].join("\n");
      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">{f.name} <span className="req">*</span></label>
          <input id="name" name="name" type="text" required placeholder={f.namePh} />
        </div>
        <div className="form-field">
          <label htmlFor="email">{f.email} <span className="req">*</span></label>
          <input id="email" name="email" type="email" required placeholder={f.emailPh} />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="company">{f.company}</label>
        <input id="company" name="company" type="text" placeholder={f.companyPh} />
      </div>
      <div className="form-field">
        <label htmlFor="subject">{f.subject} <span className="req">*</span></label>
        <input id="subject" name="subject" type="text" required placeholder={f.subjectPh} />
      </div>
      <div className="form-field">
        <label htmlFor="message">{f.message} <span className="req">*</span></label>
        <textarea id="message" name="message" rows={7} required placeholder={f.messagePh} />
      </div>
      <p className="privacy-note">{f.privacyNote}</p>
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "…" : f.submit}
      </button>
      {status === "done" && <p className="form-status form-ok" role="status">{t.contact.success}</p>}
      {status === "error" && <p className="form-status form-err" role="alert">{t.contact.error}</p>}
    </form>
  );
}
