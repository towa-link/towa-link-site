import Link from "next/link";
import Logo from "./Logo";
import LangSwitch from "./LangSwitch";
import type { Dict, Lang } from "@/lib/i18n";

export default function Header({ lang, t }: { lang: Lang; t: Dict }) {
  const base = `/${lang}`;
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={base} className="header-logo-link" aria-label="TOWALINK home">
          <Logo />
        </Link>

        <div className="header-right">
          <nav className="main-nav" aria-label={t.nav.home}>
            <Link href={base}>{t.nav.home}</Link>
            <Link href={`${base}/services`}>{t.nav.services}</Link>
            <Link href={`${base}/company`}>{t.nav.company}</Link>
            <Link href={`${base}/contact`}>{t.nav.contact}</Link>
          </nav>
          <LangSwitch lang={lang} />
        </div>
      </div>
    </header>
  );
}
