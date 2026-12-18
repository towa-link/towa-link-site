import Link from "next/link";
import { notFound } from "next/navigation";
import { dict, isLang, type Lang } from "@/lib/i18n";

const storyIcons = [
  <svg key="0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M8 12l2.5 2.5L16 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="1" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M12 14C7 14 4 11 4 6c5 0 8 3 8 8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M12 12c0-4 2.5-6 7-6 0 4-2.5 6-7 6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  <svg key="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 15.6 12 20 12 20z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
];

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
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true">
          <svg viewBox="0 0 420 420">
            <circle cx="210" cy="210" r="150" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1"/>
            <circle cx="210" cy="210" r="105" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1"/>
            <line x1="210" y1="210" x2="60" y2="130" stroke="rgba(255,255,255,0.28)" strokeWidth="1"/>
            <line x1="210" y1="210" x2="360" y2="120" stroke="rgba(255,255,255,0.28)" strokeWidth="1"/>
            <line x1="210" y1="210" x2="330" y2="350" stroke="rgba(255,255,255,0.28)" strokeWidth="1"/>
            <line x1="210" y1="210" x2="90" y2="340" stroke="rgba(255,255,255,0.28)" strokeWidth="1"/>
            <circle cx="60" cy="130" r="6" fill="rgba(255,255,255,0.55)"/>
            <circle cx="360" cy="120" r="6" fill="rgba(255,255,255,0.55)"/>
            <circle cx="330" cy="350" r="6" fill="rgba(255,255,255,0.55)"/>
            <circle cx="90" cy="340" r="6" fill="rgba(255,255,255,0.55)"/>
            <circle cx="210" cy="210" r="16" fill="rgba(255,255,255,0.85)"/>
          </svg>
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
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
        </div>
        <div className="hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0,40 C360,0 1080,0 1440,40 L1440,60 L0,60 Z" fill="#ffffff"/></svg>
        </div>
      </section>

      <section className="philosophy" id="philosophy">
        <div className="container">
          <div className="philosophy-head">
            <p className="section-label">{t.philosophy.label}</p>
            <h2 className="philosophy-title">{t.philosophy.title}</h2>
          </div>

          <div className="philosophy-fact">
            <div className="fact-figure">
              <span className="fact-ring" aria-hidden="true" />
              <p className="fact-number">99.7<span>%</span></p>
            </div>
            <div className="fact-copy">
              <p className="fact-text">{t.philosophy.fact}</p>
              <p className="fact-note">{t.philosophy.factNote}</p>
            </div>
          </div>

          <div className="philosophy-story">
            {t.philosophy.story.map((p, i) => (
              <div className="story-item" key={i}>
                <span className="story-icon" aria-hidden="true">{storyIcons[i]}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>

          <div className="philosophy-message">
            <span className="message-mark" aria-hidden="true">“</span>
            <p>{t.philosophy.message}</p>
          </div>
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
