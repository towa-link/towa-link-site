import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { dict, isLang, type Lang } from "@/lib/i18n";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang as Lang];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="section-label">{t.contact.label}</p>
          <h1 className="page-title">{t.contact.title}</h1>
          <p className="page-lead">{t.contact.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container page-content narrow">
          <ContactForm t={t} />
          <p className="contact-direct">
            {t.contact.direct} <a href="mailto:info@towa-link.co.jp">info@towa-link.co.jp</a>
          </p>
        </div>
      </section>
    </>
  );
}
