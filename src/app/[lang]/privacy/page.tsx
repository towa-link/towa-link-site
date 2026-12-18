import { notFound } from "next/navigation";
import { dict, isLang, type Lang } from "@/lib/i18n";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang as Lang];
  const p = t.privacy;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="section-label">{p.label}</p>
          <h1 className="page-title">{p.title}</h1>
          <p className="page-lead">{p.updated}</p>
        </div>
      </section>

      <section className="section">
        <div className="container page-content narrow">
          <div className="prose">
            {p.sections.map((s, i) => (
              <section key={i}>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
