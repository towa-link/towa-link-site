import { notFound } from "next/navigation";
import { dict, isLang, type Lang } from "@/lib/i18n";

export default async function ServicesPage({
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
          <p className="section-label">{t.servicesSection.label}</p>
          <h1 className="page-title">{t.servicesSection.title}</h1>
          <p className="page-lead">{t.servicesSection.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-list">
            {t.servicesSection.items.map((item) => (
              <article className="service-detail" key={item.no}>
                <div className="service-detail-head">
                  <span className="service-no">{item.no}</span>
                  <h2>{item.title}</h2>
                </div>
                <p className="service-detail-body">{item.desc}</p>
                <ul className="tag-list">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="related-box">
            <h3>{t.servicesSection.relatedTitle}</h3>
            <ul>
              {t.servicesSection.related.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
