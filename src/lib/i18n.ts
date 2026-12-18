export type Lang = "ja" | "en";

export const langs: Lang[] = ["ja", "en"];

export function isLang(value: string): value is Lang {
  return value === "ja" || value === "en";
}

export type Dict = {
  langName: string;
  nav: { home: string; services: string; company: string; contact: string };
  meta: { title: string; description: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaServices: string;
    ctaContact: string;
  };
  servicesSection: {
    label: string;
    title: string;
    lead: string;
    items: { no: string; title: string; desc: string; tags: string[] }[];
    relatedTitle: string;
    related: string[];
  };
  philosophy: {
    label: string;
    title: string;
    fact: string;
    factNote: string;
    story: string[];
    message: string;
  };
  aboutSection: {
    label: string;
    title: string;
    lead: string;
    points: string[];
    cta: string;
  };
  company: {
    label: string;
    title: string;
    lead: string;
    table: { label: string; value: string }[];
    purposeTitle: string;
    purpose: string[];
    note: string;
  };
  contact: {
    label: string;
    title: string;
    lead: string;
    form: {
      name: string; namePh: string;
      email: string; emailPh: string;
      company: string; companyPh: string;
      subject: string; subjectPh: string;
      message: string; messagePh: string;
      submit: string; required: string; privacyNote: string;
    };
    direct: string;
    success: string;
    error: string;
  };
  privacy: {
    label: string;
    title: string;
    updated: string;
    sections: { heading: string; body: string }[];
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    addressTitle: string;
    copyright: string;
  };
  notFound: { title: string; back: string };
};

export const dict: Record<Lang, Dict> = {
  ja: {
    langName: "日本語",
    nav: { home: "ホーム", services: "事業内容", company: "会社概要", contact: "お問い合わせ" },
    meta: {
      title: "TOWALINK合同会社",
      description:
        "AI・DX、海外事業の支援、Webサイト制作などを行うTOWALINK合同会社のサイトです。東京都港区に本店があります。",
    },
    hero: {
      badge: "地球上で最も、仲間を大切にする企業",
      title: "小さな会社の技術を、世界へ。",
      subtitle:
        "中小企業の仕事をより楽しく、社会をより前へ。AIやDX、海外展開の支援をしています。",
      ctaServices: "事業内容を見る",
      ctaContact: "お問い合わせ",
    },
    philosophy: {
      label: "Our thinking",
      title: "目先の課題解決だけではなく、その先の生活を幸せにしたい。",
      fact: "日本の全企業数のうち、99.7%が中小企業です。",
      factNote: "この国の原動力は、約336万社の中小企業です。※令和3年経済センサスより",
      story: [
        "中小企業の仕事を効率化する。イノベーティブで楽しい仕事を創出する。社会全体にポジティブなムーブを生み出します。",
        "お客さまの仕事と、働く仲間や家族、そしてその先にあるみんなの生活を幸せにしたい。仕事が楽しいと、人生もきっと楽しい。",
        "私たちは、自らの技術とアイディアと行動で、より良い次の明日へ導きます。大きな会社には技術の専門チームがありますが、小さな会社にはそれがありません。私たちはその隙間に座り、難しい話を噛み砕いて、使える形にして渡します。",
      ],
      message: "楽しい仕事を創出し、心はずむ世界へ牽引する。",
    },
    servicesSection: {
      label: "Services",
      title: "事業内容",
      lead: "主に4つの分野で仕事をしています。相談はどの段階からでも受け付けています。",
      items: [
        {
          no: "01",
          title: "AI・先端技術の開発",
          desc: "生成AIや機械学習、ロボティクス、IoTといった技術を使ったソフトウェアやシステムの企画、開発、提供をしています。ライセンスのご相談もお受けします。",
          tags: ["生成AI", "機械学習", "ロボティクス", "IoT"],
        },
        {
          no: "02",
          title: "DX・経営のご相談",
          desc: "経営戦略や事業開発、業務の見直し、市場調査、DXの推進、データの活用について一緒に考えます。課題を整理するところから始めます。",
          tags: ["経営戦略", "業務改善", "DX", "データ活用"],
        },
        {
          no: "03",
          title: "海外事業のサポート",
          desc: "海外企業の日本進出や、日本企業の海外展開を支援します。提携先探しやビジネスマッチング、翻訳・通訳、多言語化も手がけています。",
          tags: ["海外進出", "マッチング", "翻訳", "ローカライズ"],
        },
        {
          no: "04",
          title: "Webサイト・デジタル制作",
          desc: "Webサイトやアプリ、ECサイトの企画から設計・開発・運用まで行います。広告やマーケティング、ブランディングのご相談もどうぞ。",
          tags: ["Webサイト", "EC", "マーケティング", "ブランディング"],
        },
      ],
      relatedTitle: "ほかの事業",
      related: [
        "人材育成、研修、採用支援、組織開発に関するコンサルティング",
        "訪日外国人向けの情報提供や、地域振興の企画・マーケティング",
        "情報通信機器などの輸出入、越境EC、販売代理",
      ],
    },
    aboutSection: {
      label: "About us",
      title: "小さな会社ですが、できることを着実に。",
      lead: "TOWALINK合同会社は、2026年11月に設立しました。技術のことと海外のこと、両方を見られる会社です。",
      points: [
        "先端技術を実際の仕事に落とし込むところまで責任を持ちます。",
        "日本と海外の間で、言語や文化の違いを踏まえて進めます。",
        "構想だけではなく、開発と運用まで続けて関わります。",
      ],
      cta: "会社概要を見る",
    },
    company: {
      label: "Company",
      title: "会社概要",
      lead: "TOWALINK合同会社の基本情報です。",
      table: [
        { label: "商号", value: "TOWALINK合同会社" },
        { label: "法人番号", value: "2010403039649" },
        { label: "設立日", value: "2026年11月11日" },
        { label: "資本金", value: "1,000,000円" },
        { label: "代表社員", value: "矢野 志保" },
        { label: "本店所在地", value: "東京都港区浜松町2丁目2番15号 浜松町ダイヤビル2F" },
        { label: "お問い合わせ", value: "info@towa-link.co.jp" },
      ],
      purposeTitle: "事業目的（登記記載内容）",
      purpose: [
        "AI・機械学習・生成AI・フィジカルAI・ロボティクス・IoTその他の先端技術を活用したソフトウェア、アプリケーション、コンピュータシステム、アルゴリズム及びデジタルサービスの企画、研究、開発、販売、提供、運営、保守並びにライセンス事業",
        "経営戦略、事業開発、業務改善、市場調査、情報技術の導入、DXの推進及びデータ活用に関するコンサルティング業務",
        "海外企業の日本市場への参入支援、日本企業の海外市場への進出支援並びに国内外の企業間における事業提携、販売提携、技術提携及びビジネスマッチングに関する企画、調査、仲介及びコンサルティング業務",
        "翻訳、通訳、多言語ローカライズ、海外向け広報及び国際ビジネスに関する企画、調査、支援並びにコンサルティング業務",
        "ウェブサイト、ウェブアプリケーション、電子商取引サイト、オンラインプラットフォーム及びデジタルコンテンツの企画、設計、開発、構築、提供、運営、管理並びに広告、マーケティング、販売促進及びブランディング業務",
        "人材育成、教育研修、採用活動支援、人事制度及び組織開発に関するコンサルティング並びにこれらに関連する業務の受託及び請負",
        "訪日外国人旅行者向けの観光、宿泊、飲食、買物その他インバウンド関連情報の提供並びにインバウンド及び地域振興に関する企画、調査、広告、マーケティング及びコンサルティング業務",
        "コンピューター、情報通信機器、電子機器、電子部品及び日用雑貨品の輸出入、販売、小売、通信販売、販売代理、購入代理及び仲介並びに越境電子商取引に関する業務",
        "前各号に附帯又は関連する一切の事業",
      ],
      note: "※ 個人情報保護のため、代表社員の住所は掲載していません。",
    },
    contact: {
      label: "Contact",
      title: "お問い合わせ",
      lead: "ご相談やお見積り、その他のご質問は下のフォームからお送りください。内容を確認のうえ、こちらからご返信します。",
      form: {
        name: "お名前", namePh: "山田 太郎",
        email: "メールアドレス", emailPh: "taro@example.com",
        company: "会社名・団体名", companyPh: "株式会社〇〇",
        subject: "件名", subjectPh: "ご相談の件名",
        message: "お問い合わせ内容", messagePh: "ご相談内容をご記入ください",
        submit: "送信する", required: "必須項目です",
        privacyNote: "送信をもってプライバシーポリシーに同意いただいたものとみなします。",
      },
      direct: "メールでのご連絡はこちら：",
      success: "送信しました。ありがとうございます。内容を確認して、折り返しご返信します。",
      error: "送信できませんでした。時間をおいて再度お試しいただくか、メールでご連絡ください。",
    },
    privacy: {
      label: "Privacy",
      title: "プライバシーポリシー",
      updated: "最終更新日：2026年11月11日",
      sections: [
        {
          heading: "1. 収集する情報",
          body: "お問い合わせフォームから、お名前、メールアドレス、会社名、ご相談内容などをいただくことがあります。いただいた情報は、ご返信と業務上の連絡にだけ使います。",
        },
        {
          heading: "2. 利用目的",
          body: "いただいた情報は、お問い合わせへの回答、サービスの提供、事業のご案内のために利用します。ご本人の同意なく別の目的に使うことはありません。",
        },
        {
          heading: "3. 第三者への提供",
          body: "法令に基づく場合を除き、ご本人の同意なしに第三者へ提供することはありません。フォームの送信には外部サービスを利用しています。",
        },
        {
          heading: "4. 情報の管理",
          body: "正確さと安全性を保つよう、必要な管理を行います。",
        },
        {
          heading: "5. 開示・訂正・削除",
          body: "ご本人から開示、訂正、削除のご請求があった場合は、法令に従って対応します。",
        },
        {
          heading: "6. お問い合わせ窓口",
          body: "この方針についてのご質問は info@towa-link.co.jp までお願いします。",
        },
      ],
    },
    footer: {
      tagline: "技術のこと、海外のこと。まとめて相談できる会社です。",
      navTitle: "メニュー",
      contactTitle: "お問い合わせ",
      addressTitle: "所在地",
      copyright: "Copyright © 2026 TOWALINK LLC. All rights reserved.",
    },
    notFound: { title: "ページが見つかりませんでした", back: "ホームへ戻る" },
  },

  en: {
    langName: "English",
    nav: { home: "Home", services: "Services", company: "Company", contact: "Contact" },
    meta: {
      title: "TOWALINK LLC",
      description:
        "TOWALINK LLC works on AI, DX, overseas business support, and website production. Based in Minato-ku, Tokyo.",
    },
    hero: {
      badge: "The company that values its people most",
      title: "Small company technology, to the world.",
      subtitle:
        "Making work more enjoyable for small companies, and moving society forward. We work on AI, DX, and overseas expansion.",
      ctaServices: "See what we do",
      ctaContact: "Get in touch",
    },
    philosophy: {
      label: "Our thinking",
      title: "Not just solving today's problems, but making life better beyond them.",
      fact: "99.7% of all companies in Japan are small and medium-sized.",
      factNote: "This country is powered by about 3.36 million small companies. Source: 2021 Economic Census",
      story: [
        "Make work more efficient for small companies. Create innovative, enjoyable work. Generate a positive movement across society.",
        "We want to make our customers' work, and the lives of the people and families behind it, happier. When work is enjoyable, life is enjoyable too.",
        "With our own technology, ideas, and actions, we lead the way to a better tomorrow. Large companies have dedicated technology teams; small ones usually do not. We sit in that gap, break down difficult ideas, and hand them over in a usable form.",
      ],
      message: "Creating enjoyable work, leading the way to a world full of excitement.",
    },
    servicesSection: {
      label: "Services",
      title: "What we do",
      lead: "We work in four main areas. You can reach out to us at any stage of a project.",
      items: [
        {
          no: "01",
          title: "AI and advanced technology",
          desc: "We plan and build software and systems using generative AI, machine learning, robotics, and IoT. We also handle licensing.",
          tags: ["Generative AI", "Machine learning", "Robotics", "IoT"],
        },
        {
          no: "02",
          title: "DX and management consulting",
          desc: "We work with you on strategy, business development, process review, market research, DX, and data use. We start by sorting out the problem.",
          tags: ["Strategy", "Process improvement", "DX", "Data"],
        },
        {
          no: "03",
          title: "Overseas business support",
          desc: "We help overseas companies enter Japan and Japanese companies expand abroad. This includes matchmaking, partnerships, translation, interpretation, and localization.",
          tags: ["Expansion", "Matchmaking", "Translation", "Localization"],
        },
        {
          no: "04",
          title: "Web and digital production",
          desc: "We handle websites, apps, and e-commerce sites from planning through design, development, and operation. We also take on advertising and branding work.",
          tags: ["Websites", "E-commerce", "Marketing", "Branding"],
        },
      ],
      relatedTitle: "Other work",
      related: [
        "Consulting on talent development, training, recruitment, and organizations",
        "Information for visitors to Japan, and planning and marketing for regional revitalization",
        "Import/export of IT equipment, cross-border e-commerce, and sales agency",
      ],
    },
    aboutSection: {
      label: "About us",
      title: "A small company, doing what we can do well.",
      lead: "TOWALINK LLC was established in November 2026. We can look at both technology and overseas business.",
      points: [
        "We take responsibility for putting advanced technology to work in real projects.",
        "Between Japan and overseas, we account for differences in language and culture.",
        "We stay involved beyond the planning stage, through development and operation.",
      ],
      cta: "About the company",
    },
    company: {
      label: "Company",
      title: "Company profile",
      lead: "Basic information about TOWALINK LLC.",
      table: [
        { label: "Company name", value: "TOWALINK LLC" },
        { label: "Corporate number", value: "2010403039649" },
        { label: "Established", value: "November 11, 2026" },
        { label: "Capital", value: "¥1,000,000" },
        { label: "Representative", value: "Shiho Yano" },
        { label: "Head office", value: "Hamamatsucho Dia Bldg. 2F, 2-2-15 Hamamatsucho, Minato-ku, Tokyo" },
        { label: "Contact", value: "info@towa-link.co.jp" },
      ],
      purposeTitle: "Business purposes (as registered)",
      purpose: [
        "Planning, research, development, sales, provision, operation, maintenance, and licensing of software, applications, computer systems, algorithms, and digital services leveraging AI, machine learning, generative AI, physical AI, robotics, IoT, and other advanced technologies",
        "Consulting on corporate strategy, business development, process improvement, market research, IT adoption, DX promotion, and data utilization",
        "Planning, research, brokerage, and consulting for overseas companies entering Japan, Japanese companies expanding overseas, and business, sales, and technology partnerships and matchmaking between domestic and international companies",
        "Planning, research, support, and consulting for translation, interpretation, multilingual localization, overseas public relations, and international business",
        "Planning, design, development, construction, provision, operation, and management of websites, web applications, e-commerce sites, online platforms, and digital content, plus advertising, marketing, sales promotion, and branding",
        "Consulting on talent development, training, recruitment support, HR systems, and organizational development, and related contracting services",
        "Providing inbound tourism information for visitors to Japan and planning, research, advertising, marketing, and consulting for inbound tourism and regional revitalization",
        "Import/export, sales, retail, online sales, sales and purchase agency, and brokerage of computers, IT and electronic devices, electronic components, and daily goods, and cross-border e-commerce",
        "Any and all businesses incidental or related to the foregoing",
      ],
      note: "※ The representative's home address is not published, to protect personal information.",
    },
    contact: {
      label: "Contact",
      title: "Contact us",
      lead: "Send us the form below for inquiries, quotes, or any questions. We will read it and get back to you.",
      form: {
        name: "Name", namePh: "Taro Yamada",
        email: "Email", emailPh: "taro@example.com",
        company: "Company / organization", companyPh: "Acme Inc.",
        subject: "Subject", subjectPh: "Subject of your inquiry",
        message: "Message", messagePh: "Please write your inquiry",
        submit: "Send", required: "This field is required",
        privacyNote: "By submitting, you agree to our privacy policy.",
      },
      direct: "Or email us directly at",
      success: "Sent. Thank you — we will read it and get back to you.",
      error: "We could not send your message. Please try again later or email us.",
    },
    privacy: {
      label: "Privacy",
      title: "Privacy policy",
      updated: "Last updated: November 11, 2026",
      sections: [
        {
          heading: "1. Information we collect",
          body: "Through our contact form, we may receive your name, email address, company name, and inquiry. We use this only to reply and for necessary business communication.",
        },
        {
          heading: "2. How we use it",
          body: "We use the information to answer inquiries, provide services, and share information about our business. We do not use it for other purposes without your consent.",
        },
        {
          heading: "3. Third parties",
          body: "We do not share information with third parties without your consent, except where the law requires it. Our form uses an external service to deliver messages to us.",
        },
        {
          heading: "4. Managing information",
          body: "We take reasonable steps to keep the information accurate and secure.",
        },
        {
          heading: "5. Access, correction, and deletion",
          body: "If you ask to access, correct, or delete your information, we will respond in line with applicable law.",
        },
        {
          heading: "6. Contact",
          body: "Questions about this policy can be sent to info@towa-link.co.jp.",
        },
      ],
    },
    footer: {
      tagline: "Tech and overseas business, in one place.",
      navTitle: "Menu",
      contactTitle: "Contact",
      addressTitle: "Location",
      copyright: "Copyright © 2026 TOWALINK LLC. All rights reserved.",
    },
    notFound: { title: "Page not found", back: "Back to home" },
  },
};
