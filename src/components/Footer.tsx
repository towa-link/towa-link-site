import Link from "next/link";
import Logo from "./Logo";
import type { Dict, Lang } from "@/lib/i18n";

export default function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const base = `/${lang}`;
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p className="footer-tagline">{t.footer.tagline}</p>
          </div>
          <div className="footer-col">
            <h3>{t.footer.navTitle}</h3>
            <nav aria-label={t.footer.navTitle}>
              <Link href={base}>{t.nav.home}</Link>
              <Link href={`${base}/services`}>{t.nav.services}</Link>
              <Link href={`${base}/company`}>{t.nav.company}</Link>
              <Link href={`${base}/contact`}>{t.nav.contact}</Link>
              <Link href={`${base}/privacy`}>{t.privacy.title}</Link>
            </nav>
          </div>
          <div className="footer-col">
            <h3>{t.footer.contactTitle}</h3>
            <a href="mailto:info@towa-link.co.jp">info@towa-link.co.jp</a>
          </div>
          <div className="footer-col">
            <h3>{t.footer.addressTitle}</h3>
            <p>
              {lang === "ja"
                ? "東京都港区浜松町2丁目2番15号\n浜松町ダイヤビル2F"
                : "Hamamatsucho Dia Bldg. 2F\n2-2-15 Hamamatsucho, Minato-ku, Tokyo"}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <small>{t.footer.copyright}</small>
        </div>
      </div>
    </footer>
  );
}
