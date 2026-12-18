"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";

export default function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const next = lang === "ja" ? "en" : "ja";
  const target = pathname.replace(/^\/(ja|en)/, `/${next}`) || `/${next}`;

  return (
    <Link
      href={target}
      className="lang-switch"
      aria-label={next === "ja" ? "日本語に切り替え" : "Switch to English"}
      lang={next}
    >
      {next === "ja" ? "JA" : "EN"}
    </Link>
  );
}
