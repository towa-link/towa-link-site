import Link from "next/link";
import { notFound } from "next/navigation";
import { dict, isLang, type Lang } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang as Lang];
  const base = `/${lang}`;

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="hero-badge">{t.hero.badge}</p>
          <h1 className="hero-title">{t.hero.title}</h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <Link href={`${base}/services`} className="btn btn-primary">
              {t.hero.ctaServices}
            </Link>
            <Link href={`${base}/contact`} className="btn btn-outline">
              {t.hero.ctaContact}
            </Link>
          </div>
        </div>
      </section>

      <section className="philosophy" id="philosophy">
        <div className="container">
          <p className="section-label">{t.philosophy.label}</p>
          <h2 className="philosophy-title">{t.philosophy.title}</h2>

          <div className="philosophy-fact">
            <p className="fact-number">99.7<span>%</span></p>
            <div>
              <p className="fact-text">{t.philosophy.fact}</p>
              <p className="fact-note">{t.philosophy.factNote}</p>
            </div>
          </div>

          <div className="philosophy-story">
            {t.philosophy.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <p className="philosophy-message">{t.philosophy.message}</p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <p className="section-label">{t.servicesSection.label}</p>
          <h2 className="section-title">{t.servicesSection.title}</h2>
          <p className="section-lead">{t.servicesSection.lead}</p>

          <div className="service-grid">
            {t.servicesSection.items.map((item) => (
              <article className="service-card" key={item.no}>
                <span className="service-no">{item.no}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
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

      <section className="section section-alt" id="about">
        <div className="container about-inner">
          <div>
            <p className="section-label">{t.aboutSection.label}</p>
            <h2 className="section-title">{t.aboutSection.title}</h2>
            <p className="section-lead">{t.aboutSection.lead}</p>
            <Link href={`${base}/company`} className="text-link">
              {t.aboutSection.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="about-points">
            {t.aboutSection.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
