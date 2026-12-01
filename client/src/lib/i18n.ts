// ─── Dinostudio i18n Translation File ───────────────────────────
// Supports: Korean (ko) and English (en)

export type Lang = "ko" | "en";

export const translations = {
  // ── Navbar ──────────────────────────────────────────────────────
  nav: {
    about: { ko: "소개", en: "About" },
    news: { ko: "뉴스", en: "News" },
    solutions: { ko: "솔루션", en: "Solutions" },
    tiktok: { ko: "TikTok Shop", en: "TikTok Shop" },
    voucher: { ko: "수출바우처", en: "Export Voucher" },
    partners: { ko: "파트너", en: "Partners" },
    channels: { ko: "채널", en: "Channels" },
    contact: { ko: "문의", en: "Contact" },
    cta: { ko: "파트너십 문의", en: "Partnership Inquiry" },
  },

  // ── Export Voucher (수출바우처) ─────────────────────────────────
  // 12월(KST) 캠페인 문구와 1월 이후 상시 문구. 기간 판정은 lib/voucherCampaign.ts
  voucher: {
    bannerDecember: {
      ko: "12월 사용 가능한 수출바우처, 틱톡샵 해외 진출에 활용하세요.",
      en: "Use your remaining Export Voucher this December for TikTok Shop global expansion.",
    },
    bannerEvergreen: {
      ko: "디노스튜디오, 수출바우처 홍보/광고(일반) 수행기관 — 틱톡샵 해외 진출 상담",
      en: "Dinostudio, registered Export Voucher provider (PR/Advertising) — TikTok Shop expansion consulting",
    },
    bannerCta: { ko: "활용 상담하기", en: "Get a consultation" },
    badge: {
      ko: "수출바우처 홍보/광고(일반) 수행기관",
      en: "Export Voucher Provider · PR/Advertising (General)",
    },
    titleDecember1: { ko: "남은 수출바우처,", en: "Remaining Export Voucher?" },
    titleDecember2: {
      ko: "틱톡샵 해외 진출에 쓰세요.",
      en: "Put it into TikTok Shop expansion.",
    },
    titleEvergreen1: { ko: "수출바우처로", en: "Start your TikTok Shop" },
    titleEvergreen2: {
      ko: "틱톡샵 해외 진출을 시작하세요.",
      en: "global expansion with Export Voucher.",
    },
    desc1: {
      ko: "입점을 준비하는 브랜드부터 이미 운영 중인 브랜드까지.",
      en: "From brands preparing to launch to brands already selling.",
    },
    desc2: {
      ko: "보유 예산과 목표 국가에 맞춘 실행안을 제안합니다.",
      en: "We propose an action plan fitted to your budget and target countries.",
    },
    s1Title: { ko: "틱톡샵 온보딩", en: "TikTok Shop Onboarding" },
    s1Line1: { ko: "입점 신청과 서류 준비", en: "Application & document prep" },
    s1Line2: { ko: "심사 보완 · 초기 세팅", en: "Review follow-up · Initial setup" },
    s2Title: { ko: "틱톡샵 운영대행", en: "TikTok Shop Operations" },
    s2Line1: { ko: "콘텐츠 운영계획 수립", en: "Content operation planning" },
    s2Line2: { ko: "마케팅 실행 · 관리", en: "Marketing execution · Management" },
    s3Title: { ko: "현지 크리에이터 마케팅", en: "Local Creator Marketing" },
    s3Line1: { ko: "크리에이터 섭외", en: "Creator sourcing" },
    s3Line2: { ko: "콘텐츠 검수 · 게시 관리", en: "Content review · Posting management" },
    reportNote: {
      ko: "결과보고에 필요한 수행 내역과 증빙자료도 함께 정리합니다.",
      en: "We also organize the work records and evidence needed for your result report.",
    },
    cta: { ko: "수출바우처 활용 상담하기", en: "Consult on using your Export Voucher" },
    ctaHint: {
      ko: "사업명 · 잔여 예산 · 사용기한을 알려주세요.",
      en: "Tell us the program name, remaining budget and deadline.",
    },
    disclaimer: {
      ko: "※ 적용 범위와 일정은 등록 서비스 및 해당 사업 기준에 따라 확인합니다. 부가세·지원 제외 비용 별도.",
      en: "※ Eligible scope and schedule are confirmed against our registered services and each program's rules. VAT and non-eligible costs are separate.",
    },
    popupBadge: {
      ko: "12월 사용 가능한 바우처 보유기업 상담",
      en: "For companies with a voucher usable in December",
    },
    popupTitle1: { ko: "아직 남은", en: "Still have" },
    popupTitle2: { ko: "수출바우처,", en: "Export Voucher left?" },
    popupTitle3: { ko: "틱톡샵에 쓰세요.", en: "Use it on TikTok Shop." },
    popupDesc1: { ko: "온보딩부터 운영대행,", en: "From onboarding to operations," },
    popupDesc2: {
      ko: "현지 크리에이터 마케팅까지.",
      en: "all the way to local creator marketing.",
    },
    popupSub: {
      ko: "보유 예산과 목표 국가에 맞춰 진행 가능한 실행안을 제안합니다.",
      en: "We propose a feasible plan fitted to your budget and target countries.",
    },
    popupCta: { ko: "내 바우처 활용 상담하기", en: "Consult on my voucher" },
    popupFoot1: {
      ko: "사업명 · 잔여 예산 · 사용기한을 알려주세요.",
      en: "Tell us the program name, remaining budget and deadline.",
    },
    popupFoot2: {
      ko: "적용 범위와 진행 일정 확인 후 안내드립니다.",
      en: "We'll get back to you after checking scope and schedule.",
    },
    popupHideToday: { ko: "오늘 하루 보지 않기", en: "Don't show again today" },
    popupClose: { ko: "닫기", en: "Close" },
    popupCloseAria: { ko: "팝업 닫기", en: "Close popup" },
  },

  // ── News & Events Section ───────────────────────────────────────
  news: {
    sectionLabel: { ko: "News", en: "News" },
    headline1: { ko: "뉴스 &", en: "News &" },
    headline2: { ko: "현장 소식", en: "Highlights" },
    desc: {
      ko: "디노스튜디오의 최근 행사 소식과 언론 보도를 전합니다.",
      en: "Recent events and press coverage featuring Dinostudio.",
    },
    eventDateLabel: { ko: "행사일", en: "Event" },
    e1Date: {
      ko: "2026.10.22 · 서울 강남 드리움 포레스트홀",
      en: "Oct 22, 2026 · Forest Hall, Gangnam, Seoul",
    },
    e1Title: {
      ko: "한진 × TikTok × 디노스튜디오 ‘ONE-CLICK CONNECT’ 세미나",
      en: "HANJIN × TikTok × Dinostudio ‘ONE-CLICK CONNECT’ Seminar",
    },
    e1Desc: {
      ko: "미국·일본 진출을 준비하는 국내 브랜드를 위한 공동 세미나를 진행했습니다. 한진은 물류·직배송과 FBA 운영을, 틱톡은 틱톡샵·광고 전략을 소개했고, 디노스튜디오는 성과형 어필리에이트, 제품 시딩, 데이터 기반 크리에이터 발굴과 구매 전환 전략을 발표했습니다.",
      en: "A joint seminar for Korean brands preparing to enter the US and Japan. HANJIN covered logistics, direct fulfillment and FBA; TikTok presented TikTok Shop and ads strategy; Dinostudio presented performance-based affiliate marketing, product seeding, and data-driven creator sourcing for purchase conversion.",
    },
    e1Caption: {
      ko: "ONE-CLICK CONNECT 세미나 발표 장면 · 사진: 컨슈머타임스",
      en: "Session at the ONE-CLICK CONNECT seminar · Photo: Consumertimes",
    },
    e2Date: {
      ko: "2026.10.19 · 서울 여의도 국회의원회관 제1회의실",
      en: "Oct 19, 2026 · National Assembly Members’ Office Bldg., Seoul",
    },
    e2Title: {
      ko: "8개국 주한 대사 참여 ‘해외 수출 워크숍’ D2C 전략 발표",
      en: "D2C Strategy Talk at the Export Workshop with 8 Ambassadors",
    },
    e2Desc: {
      ko: "한국강소기업협회와 글로벌외교관포럼(GDF)이 공동 개최한 해외 수출 워크숍에 참여했습니다. 모로코·UAE·이탈리아·브라질·독일·말레이시아·우즈베키스탄·필리핀 8개국 주한 대사와 국내 중소기업이 함께한 자리에서, 허정발 디노스튜디오 대표가 틱톡샵 기반 해외 직접판매(D2C) 전략을 발표했습니다.",
      en: "Dinostudio joined the overseas export workshop co-hosted by the Korea Small & Strong Enterprises Association and the Global Diplomats Forum (GDF). With ambassadors to Korea from eight countries — Morocco, UAE, Italy, Brazil, Germany, Malaysia, Uzbekistan and the Philippines — and Korean SMEs in attendance, CEO Jeongbal Hur presented a TikTok Shop-based direct-to-consumer (D2C) export strategy.",
    },
    e2Caption: {
      ko: "워크숍 진행 장면 · 사진 제공: 글로벌외교관포럼(인더스트리뉴스)",
      en: "The workshop in session · Photo: Global Diplomats Forum (via Industry News)",
    },
  },

  // ── Hero Section ─────────────────────────────────────────────────
  hero: {
    badge1: { ko: "TikTok Shop 6개국 진출", en: "TikTok Shop in 6 Countries" },
    badge2: { ko: "170개 유튜브 커머스 채널", en: "170 YouTube Commerce Channels" },
    headline1: { ko: "콘텐츠로", en: "Drive Sales" },
    headline2: { ko: "매출을 쏘다", en: "Through Content" },
    sub: {
      ko: "커머스 예능 · 콘텐츠 IP · 파이낸스 솔루션.\n세 개의 엔진이 브랜드의 성장을 우주로 가속합니다.",
      en: "Commerce Entertainment · Content IP · Finance Solutions.\nThree engines accelerating your brand's growth to the universe.",
    },
    cta1: { ko: "솔루션 탐색", en: "Explore Solutions" },
    cta2: { ko: "파트너십 문의", en: "Partnership Inquiry" },
    stat1Label: { ko: "유튜브 커머스 채널", en: "YouTube Commerce Channels" },
    stat2Label: { ko: "파트너 브랜드", en: "Partner Brands" },
    stat3Label: { ko: "글로벌 셀럽 네트워크", en: "Global Celebrity Network" },
    stat4Label: { ko: "TikTok Shop 글로벌", en: "TikTok Shop Global" },
    stat4Suffix: { ko: "개국", en: " Countries" },
    stat1Suffix: { ko: "개", en: "" },
    stat2Suffix: { ko: "개+", en: "+" },
    stat3Suffix: { ko: "+", en: "+" },
  },

  // ── About Section ────────────────────────────────────────────────
  about: {
    sectionLabel: { ko: "About Dinostudio", en: "About Dinostudio" },
    headline1: { ko: "브랜드와 소비자를", en: "Connecting Brands" },
    headline2: { ko: "콘텐츠로 연결합니다", en: "with Consumers Through Content" },
    desc: {
      ko: "디노스튜디오는 커머스 예능 제작사입니다. 단순한 광고가 아닌, 소비자가 자발적으로 소비하는 콘텐츠 안에 브랜드를 녹여 실질적인 매출 성장을 만들어냅니다.",
      en: "Dinostudio is a commerce entertainment production company. We embed brands into content that consumers voluntarily engage with—not just ads—to drive real, measurable sales growth.",
    },
    descStrong: { ko: "커머스 예능 제작사", en: "commerce entertainment production company" },
    missionLabel: { ko: "Mission", en: "Mission" },
    missionText: {
      ko: '"콘텐츠가 곧 커머스다" — 엔터테인먼트의 힘으로 브랜드 가치를 높이고, 소비자가 자발적으로 지갑을 여는 새로운 마케팅 패러다임을 만듭니다.',
      en: '"Content is Commerce" — We leverage the power of entertainment to elevate brand value and create a new marketing paradigm where consumers willingly open their wallets.',
    },
    whatWeDoLabel: { ko: "What We Do", en: "What We Do" },
    whatWeDoText: {
      ko: "커머스 예능 콘텐츠 제작부터 유튜브·틱톡샵 채널 운영, 글로벌 인플루언서 네트워크 연계, 브랜드·콘텐츠 투자까지 — 브랜드 성장에 필요한 모든 것을 하나의 파트너로 해결합니다.",
      en: "From commerce entertainment content production to YouTube & TikTok Shop channel management, global influencer network partnerships, and brand/content investment — we handle everything your brand needs to grow, all under one roof.",
    },
    ourEdgeLabel: { ko: "Our Edge", en: "Our Edge" },
    ourEdgeText: {
      ko: "7년간 860개+ 브랜드와 함께 쌓아온 커머스 데이터와 노하우. 170개 유튜브 커머스 채널 네트워크와 미국·태국·베트남 등 글로벌 셀럽 50+ 네트워크를 기반으로 국내외 시장을 동시에 공략합니다.",
      en: "7 years of commerce data and expertise built with 860+ brands. Leveraging 170 YouTube commerce channels and 50+ global celebrity networks across the US, Thailand, Vietnam, and more to simultaneously target domestic and international markets.",
    },
    engine1Label: { ko: "커머스", en: "Commerce" },
    engine1Desc: { ko: "공구·유튜브·틱톡샵", en: "Group Buy · YouTube · TikTok Shop" },
    engine2Label: { ko: "콘텐츠 IP", en: "Content IP" },
    engine2Desc: { ko: "의적단·부당거래", en: "Uijeokdan · Budanggeorae" },
    engine3Label: { ko: "파이낸스", en: "Finance" },
    engine3Desc: { ko: "브랜드·콘텐츠 투자", en: "Brand & Content Investment" },
    metric1Label: { ko: "파트너 브랜드", en: "Partner Brands" },
    metric1Sub: { ko: "7년간 축적", en: "7 Years Accumulated" },
    metric2Label: { ko: "유튜브 커머스 채널", en: "YouTube Commerce Channels" },
    metric2Sub: { ko: "20개+ 에이전시 협력", en: "20+ Agency Partners" },
    metric3Label: { ko: "글로벌 셀럽 네트워크", en: "Global Celebrity Network" },
    metric3Sub: { ko: "미국·태국·베트남", en: "US · Thailand · Vietnam" },
    metric4Label: { ko: "TikTok Shop 진출", en: "TikTok Shop Countries" },
    metric4Sub: { ko: "2025.11 오픈", en: "Launched Nov 2025" },
    metric5Label: { ko: "커머스 운영 경험", en: "Commerce Experience" },
    metric5Sub: { ko: "데이터 기반 성장", en: "Data-Driven Growth" },
    metric6Label: { ko: "자체 커머스 IP", en: "Proprietary Commerce IPs" },
    metric6Sub: { ko: "의적단·부당거래·딜리버리", en: "Uijeokdan · Budanggeorae · Delivery" },
  },

  // ── Solutions Section ────────────────────────────────────────────
  solutions: {
    sectionLabel: { ko: "3 Core Engines", en: "3 Core Engines" },
    headline1: { ko: "디노스튜디오의", en: "Dinostudio's" },
    headline2: { ko: "3가지 핵심 솔루션", en: "3 Core Solutions" },
    subDesc: {
      ko: "커머스 · 콘텐츠 IP · 파이낸스의 세 엔진이 유기적으로 연결되어 브랜드의 성장을 가속화합니다.",
      en: "Three engines — Commerce, Content IP, and Finance — work in synergy to accelerate your brand's growth.",
    },
    engine1: { ko: "ENGINE 01 커머스 솔루션", en: "ENGINE 01 Commerce Solutions" },
    engine2: { ko: "ENGINE 02 콘텐츠 IP 솔루션", en: "ENGINE 02 Content IP Solutions" },
    engine3: { ko: "ENGINE 03 파이낸스 솔루션", en: "ENGINE 03 Finance Solutions" },
    tab1: { ko: "공동구매", en: "Group Buy" },
    tab2: { ko: "유튜브 커머스", en: "YouTube Commerce" },
    tab3: { ko: "틱톡샵 크로스보더", en: "TikTok Shop Cross-Border" },
    groupBuyBadge: { ko: "38% 매출 비중", en: "38% Revenue Share" },
    groupBuyTitle: { ko: "공동구매 (Domestic)", en: "Group Buy (Domestic)" },
    groupBuyDesc: {
      ko: "7년간 쌓은 영업력 기반의 부티크형 인플루언서 세일즈. 메가 셀러 6명 + 마이크로 4,000명+ 네트워크를 통해 브랜드에 최적화된 판매 채널을 구성합니다.",
      en: "Boutique influencer sales powered by 7 years of sales expertise. We build brand-optimized sales channels through a network of 6 mega sellers + 4,000+ micro sellers.",
    },
    groupBuyStat1: { ko: "파트너 브랜드", en: "Partner Brands" },
    groupBuyStat2: { ko: "협력 셀러", en: "Partner Sellers" },
    groupBuyStat3: { ko: "운영 채널", en: "Operating Channels" },
    groupBuyStat4: { ko: "서비스 국가", en: "Countries Served" },
    groupBuyFeature1: {
      ko: "AI 기반 제품·인플루언서 매칭 알고리즘 (중기부 TIPS 선정)",
      en: "AI-powered product-influencer matching algorithm (TIPS Program by SMBA)",
    },
    groupBuyFeature2: {
      ko: "국내 최상위 메가 셀러 네트워크 독점 운영",
      en: "Exclusive operation of Korea's top mega seller network",
    },
    groupBuyFeature3: {
      ko: "자체 결제시스템 쇼츠샵 (최저 수수료 PG 계약)",
      en: "Proprietary payment system Shorts Shop (lowest fee PG contract)",
    },
    groupBuyFeature4: {
      ko: "기간 독점 / 총판 운영으로 수익 보장",
      en: "Revenue guaranteed through exclusive period / general distribution",
    },
    groupBuyFeature5: {
      ko: "현대백화점·쿠팡 전략 파트너 입점 관리",
      en: "Strategic partner listing management for Hyundai Department Store & Coupang",
    },
    ytTitle: { ko: "유튜브 커머스", en: "YouTube Commerce" },
    ytBadge: { ko: "170개 채널 네트워크", en: "170-Channel Network" },
    ytDesc: {
      ko: "20개+ 에이전시 협력 네트워크로 구성된 국내 최대 규모의 유튜브 커머스 채널 풀. 브랜드에 최적화된 채널을 매칭합니다.",
      en: "Korea's largest YouTube commerce channel pool, built through a 20+ agency partner network. We match brands with the most optimized channels.",
    },
    ytStat1: { ko: "유튜브 채널", en: "YouTube Channels" },
    ytStat2: { ko: "협력 에이전시", en: "Partner Agencies" },
    ytStat3: { ko: "파트너 셀러", en: "Partner Sellers" },
    ytStat4: { ko: "운영 카테고리", en: "Categories" },
    ytStat4Val: { ko: "전 분야", en: "All Categories" },
    tiktokTitle: { ko: "틱톡샵 크로스보더", en: "TikTok Shop Cross-Border" },
    tiktokBadge: { ko: "6개국 동시 진출", en: "6-Country Simultaneous Launch" },
    tiktokDesc: {
      ko: "미국·태국·베트남 등 글로벌 탑급 연예인 및 메가 인플루언서 네트워크를 기반으로 K-브랜드를 6개국에 동시 런칭하는 크로스보더 커머스 솔루션.",
      en: "A cross-border commerce solution that simultaneously launches K-brands in 6 countries, leveraging top-tier celebrity and mega influencer networks in the US, Thailand, Vietnam, and more.",
    },
    tiktokStat1: { ko: "진출 국가", en: "Countries" },
    tiktokStat1Val: { ko: "6개국", en: "6 Countries" },
    tiktokStat2: { ko: "글로벌 셀럽", en: "Global Celebrities" },
    tiktokStat2Val: { ko: "탑급", en: "Top-Tier" },
    tiktokStat3: { ko: "현지 인플루언서", en: "Local Influencers" },
    tiktokStat3Val: { ko: "메가급", en: "Mega-Level" },
    tiktokStat4: { ko: "라이브 커머스", en: "Live Commerce" },
    tiktokStat4Val: { ko: "현지화", en: "Localized" },
    pieLabel1: { ko: "공동구매", en: "Group Buy" },
    pieLabel2: { ko: "유튜브", en: "YouTube" },
    pieLabel3: { ko: "틱톡샵", en: "TikTok Shop" },
    pieSub1: { ko: "국내 폐쇄몰", en: "Domestic Closed Mall" },
    pieSub2: { ko: "170개 채널", en: "170 Channels" },
    pieSub3: { ko: "6개국", en: "6 Countries" },
    financeTitle: { ko: "파이낸스 솔루션", en: "Finance Solutions" },
    financeDesc: {
      ko: "브랜드와 콘텐츠에 전략적으로 투자하여 성장을 가속화합니다.",
      en: "Strategically investing in brands and content to accelerate growth.",
    },
    ipTitle: { ko: "IP 채널 수", en: "IP Channels" },
    ipDesc: {
      ko: "의적단·부당거래·딜리버리 등 자체 IP 채널 운영",
      en: "Operating proprietary IP channels: Uijeokdan, Budanggeorae, Delivery",
    },
  },

  // ── TikTok Section ───────────────────────────────────────────────
  tiktok: {
    sectionLabel: { ko: "TikTok Shop Partners", en: "TikTok Shop Partners" },
    sectionSub: { ko: "GLOBAL", en: "GLOBAL" },
    headline1: { ko: "K-브랜드를", en: "Taking K-Brands" },
    headline2: { ko: "세계로 쏘다", en: "to the World" },
    desc: {
      ko: "미국 · 태국 · 베트남 등 글로벌 탑급 연예인 및 메가 인플루언서 네트워크로 한국 브랜드의 글로벌 진출 장벽을 제거합니다.",
      en: "We remove the barriers to global expansion for Korean brands through top-tier celebrity and mega influencer networks in the US, Thailand, Vietnam, and beyond.",
    },
    stat1Val: { ko: "6개국", en: "6 Countries" },
    stat1Label: { ko: "동시 운영", en: "Simultaneous Operations" },
    stat1Sub: { ko: "2025.11 기준", en: "As of Nov 2025" },
    stat2Val: { ko: "탑급", en: "Top-Tier" },
    stat2Label: { ko: "연예인 네트워크", en: "Celebrity Network" },
    stat2Sub: { ko: "메가 인플루언서 연계", en: "Mega Influencer Partnerships" },
    stat3Val: { ko: "라이브", en: "Live" },
    stat3Label: { ko: "커머스 포맷", en: "Commerce Format" },
    stat3Sub: { ko: "한국 예능 수출", en: "Korean Entertainment Export" },
    stat4Val: { ko: "원스톱", en: "One-Stop" },
    stat4Label: { ko: "크로스보더", en: "Cross-Border" },
    stat4Sub: { ko: "소싱~CS 전담", en: "Sourcing to CS" },
    countriesTitle: { ko: "현재 운영 중인 6개국", en: "6 Countries Currently Operating" },
    country1: { ko: "미국", en: "USA" },
    country1Desc: { ko: "최대 시장", en: "Largest Market" },
    country2: { ko: "필리핀", en: "Philippines" },
    country2Desc: { ko: "신흥 커머스", en: "Emerging Commerce" },
    country3: { ko: "베트남", en: "Vietnam" },
    country3Desc: { ko: "동남아 1위", en: "#1 in SE Asia" },
    country4: { ko: "태국", en: "Thailand" },
    country4Desc: { ko: "라이브 강국", en: "Live Commerce Hub" },
    country5: { ko: "말레이시아", en: "Malaysia" },
    country5Desc: { ko: "K-뷰티 수요", en: "K-Beauty Demand" },
    country6: { ko: "싱가포르", en: "Singapore" },
    country6Desc: { ko: "프리미엄 시장", en: "Premium Market" },
    feature1Title: { ko: "메가 셀럽 네트워크", en: "Mega Celebrity Network" },
    feature1Desc: {
      ko: "국내외 탑급 연예인 및 메가 인플루언서 네트워크를 활용한 라이브 커머스 운영. 강력한 팬덤 기반의 즉각적인 구매 전환 실현",
      en: "Live commerce operations leveraging top-tier domestic and international celebrities and mega influencers. Immediate purchase conversion powered by strong fandom.",
    },
    feature2Title: { ko: "현지 탑 인플루언서", en: "Local Top Influencers" },
    feature2Desc: {
      ko: "6개국 현지 탑 크리에이터 · 메가 인플루언서 네트워크 보유. 국내 커머스 예능 포맷을 현지화하여 라이브 커머스 운영",
      en: "Network of top local creators and mega influencers across 6 countries. Localizing Korean commerce entertainment formats for live commerce operations.",
    },
    feature3Title: { ko: "크로스보더 원스톱", en: "Cross-Border One-Stop" },
    feature3Desc: {
      ko: "상품 소싱부터 현지 물류, 결제, CS까지 디노스튜디오가 원스톱으로 처리. 브랜드는 제품 경쟁력에만 집중",
      en: "Dinostudio handles everything one-stop: product sourcing, local logistics, payment, and customer service. Brands focus only on product competitiveness.",
    },
    feature4Title: { ko: "현지화 라이브 커머스", en: "Localized Live Commerce" },
    feature4Desc: {
      ko: "한국 커머스 예능 포맷을 6개국 현지 문화에 맞게 최적화. 현지 탑 크리에이터와 협업하여 실질적인 판매 성과를 창출합니다",
      en: "Optimizing Korean commerce entertainment formats for local cultures across 6 countries. Collaborating with top local creators to generate real sales results.",
    },
    cta: { ko: "글로벌 진출 상담하기", en: "Consult for Global Expansion" },
  },

  // ── YouTube Network Section ──────────────────────────────────────
  youtube: {
    sectionLabel: { ko: "YouTube Commerce", en: "YouTube Commerce" },
    sectionSub: { ko: "NETWORK", en: "NETWORK" },
    headline: { ko: "유튜브 커머스 채널", en: "YouTube Commerce Channels" },
    headlineNum: { ko: "0개", en: "0" },
    desc: {
      ko: "20개+ 에이전시 협력 네트워크로 구성된 국내 최대 규모의 유튜브 커머스 채널 풀. 브랜드에 최적화된 채널을 매칭합니다.",
      en: "Korea's largest YouTube commerce channel pool, built through a 20+ agency partner network. We match brands with the most optimized channels.",
    },
    stat1: { ko: "개 채널", en: " Channels" },
    stat1Sub: { ko: "20개+ 에이전시 협력", en: "20+ Agency Partners" },
    catTitle: { ko: "카테고리별 채널 분포", en: "Channel Distribution by Category" },
    cat1: { ko: "뷰티·스킨케어", en: "Beauty & Skincare" },
    cat2: { ko: "헬스·건강식품", en: "Health & Supplements" },
    cat3: { ko: "식품·간식", en: "Food & Snacks" },
    cat4: { ko: "생활·가전", en: "Home & Appliances" },
    cat5: { ko: "패션·잡화", en: "Fashion & Accessories" },
    cat6: { ko: "반려동물", en: "Pets" },
    cat7: { ko: "기타", en: "Other" },
    sizeTitle: { ko: "채널 규모별 구성", en: "Channel Scale Breakdown" },
    size1: { ko: "메가 (100만+)", en: "Mega (1M+)" },
    size1Sub: { ko: "의적단·부당거래·문복희", en: "Uijeokdan · Budanggeorae · Moonbokhee" },
    size2: { ko: "매크로 (10만~100만)", en: "Macro (100K–1M)" },
    size2Sub: { ko: "주요 커머스 채널", en: "Key Commerce Channels" },
    size3: { ko: "미드 (1만~10만)", en: "Mid (10K–100K)" },
    size3Sub: { ko: "카테고리 전문 채널", en: "Category Specialist Channels" },
    size4: { ko: "마이크로 (~1만)", en: "Micro (~10K)" },
    size4Sub: { ko: "니치 타겟 채널", en: "Niche Target Channels" },
    partnerTitle: { ko: "파트너 브랜드 (일부)", en: "Partner Brands (Selected)" },
    cta: { ko: "채널 매칭 문의", en: "Channel Matching Inquiry" },
  },

  // ── Channels (Live IP) Section ───────────────────────────────────
  channels: {
    sectionLabel: { ko: "Live Channels", en: "Live Channels" },
    headline1: { ko: "지금 방영 중인", en: "Currently Airing" },
    headline2: { ko: "콘텐츠 IP", en: "Content IPs" },
    desc: {
      ko: "탑급 연예인과 메가 인플루언서가 출연하는 디노스튜디오의 커머스 예능 채널",
      en: "Dinostudio's commerce entertainment channels featuring top-tier celebrities and mega influencers",
    },
    channel1Type: { ko: "커머스 예능 IP", en: "Commerce Entertainment IP" },
    channel1Desc: {
      ko: "장성규 × 조나단이 이끄는 선한 영향력 커머스 예능. 브랜드 협찬 제품을 소외계층에 기부하는 독창적 포맷으로 평균 조회수 50만+를 기록하는 디노스튜디오의 대표 IP.",
      en: "A commerce entertainment show led by Jang Sung-kyu × Jonatan, donating brand-sponsored products to underprivileged communities. Dinostudio's flagship IP averaging 500K+ views.",
    },
    channel1Stat1Label: { ko: "누적 조회수", en: "Total Views" },
    channel1Stat2Label: { ko: "평균 조회수", en: "Avg. Views" },
    channel2Type: { ko: "커머스 예능 IP", en: "Commerce Entertainment IP" },
    channel2Desc: {
      ko: "국민을 위한 초특가 커머스 예능. 디노스튜디오의 두 번째 커머스 IP.",
      en: "The ultimate discount commerce show for the people. Dinostudio's second commerce IP.",
    },
    channel3Type: { ko: "글로벌 커머스 플랫폼", en: "Global Commerce Platform" },
    channel3Desc: {
      ko: "K-콘텐츠 기반의 글로벌 커머스 플랫폼. 국내 메가 인플루언서와 함께 K-브랜드를 글로벌 시장으로 연결하는 차세대 커머스 채널입니다.",
      en: "A K-content-based global commerce platform. The next-generation commerce channel connecting K-brands to global markets with domestic mega influencers.",
    },
    visitChannel: { ko: "채널 방문", en: "Visit Channel" },
    viewAll: { ko: "의적단 채널 전체 보기", en: "View All Uijeokdan Videos" },
  },

  // ── Results / Partners Section ───────────────────────────────────
  results: {
    sectionLabel: { ko: "Partners", en: "Partners" },
    headline1: { ko: "함께 성장한", en: "Brands That Grew" },
    headline2: { ko: "파트너 브랜드", en: "With Us" },
    desc: {
      ko: "7년간 860개+ 브랜드와 함께 커머스 성장을 만들어왔습니다.",
      en: "We have driven commerce growth together with 860+ brands over 7 years.",
    },
    highlight1Label: { ko: "협력 브랜드", en: "Partner Brands" },
    highlight2Label: { ko: "커머스 운영 경험", en: "Commerce Experience" },
    highlight3Label: { ko: "IP 채널 수", en: "IP Channels" },
    highlight4Label: { ko: "유튜브 커머스 채널", en: "YouTube Commerce Channels" },
    partnerTitle: { ko: "주요 파트너사", en: "Key Partners" },
  },

  // ── Team / Why Us Section ────────────────────────────────────────
  team: {
    sectionLabel: { ko: "Why Dinostudio", en: "Why Dinostudio" },
    headline1: { ko: "왜", en: "Why" },
    headline2: { ko: "디노스튜디오", en: "Dinostudio" },
    headline3: { ko: "인가", en: "?" },
    strength1Title: { ko: "7년 커머스 데이터", en: "7 Years of Commerce Data" },
    strength1Desc: {
      ko: "860개+ 브랜드와 함께 쌓아온 커머스 데이터와 노하우로 브랜드에 최적화된 전략을 제시합니다.",
      en: "We leverage commerce data and know-how built with 860+ brands to deliver brand-optimized strategies.",
    },
    strength2Title: { ko: "자체 IP 보유", en: "Proprietary IP Assets" },
    strength2Desc: {
      ko: "의적단·부당거래·문복희 등 자체 커머스 예능 IP를 보유하여 브랜드 노출과 판매를 동시에 극대화합니다.",
      en: "With proprietary commerce IPs like Uijeokdan, Budanggeorae, and Moonbokhee, we maximize both brand exposure and sales simultaneously.",
    },
    strength3Title: { ko: "글로벌 네트워크", en: "Global Network" },
    strength3Desc: {
      ko: "미국·태국·베트남 등 6개국 탑급 연예인 및 메가 인플루언서 네트워크로 K-브랜드의 글로벌 진출을 지원합니다.",
      en: "We support K-brand global expansion through top-tier celebrity and mega influencer networks across 6 countries including the US, Thailand, and Vietnam.",
    },
    strength4Title: { ko: "원스톱 솔루션", en: "One-Stop Solution" },
    strength4Desc: {
      ko: "기획·제작·운영·물류·CS까지 모든 과정을 디노스튜디오 하나로 해결합니다.",
      en: "From planning and production to operations, logistics, and customer service — Dinostudio handles it all in one place.",
    },
  },

  // ── Contact Section ──────────────────────────────────────────────
  contact: {
    sectionLabel: { ko: "Contact", en: "Contact" },
    headline1: { ko: "파트너십", en: "Partnership" },
    headline2: { ko: "문의하기", en: "Inquiry" },
    desc: {
      ko: "브랜드 성장을 위한 첫 걸음, 디노스튜디오와 함께 시작하세요.",
      en: "Take the first step toward brand growth — start with Dinostudio.",
    },
    emailLabel: { ko: "이메일 문의", en: "Email Inquiry" },
    meetingLabel: { ko: "1:1 미팅 예약", en: "1:1 Meeting" },
    meetingDesc: { ko: "Zoom 25분 상담 예약하기 →", en: "Book a 25-min Zoom Call →" },
    namePlaceholder: { ko: "홍길동", en: "John Doe" },
    companyPlaceholder: { ko: "(주)브랜드명", en: "Brand Name Inc." },
    solutionPlaceholder: { ko: "솔루션을 선택해주세요", en: "Select a solution" },
    solution1: { ko: "커머스 - 공동구매", en: "Commerce - Group Buy" },
    solution2: { ko: "커머스 - 유튜브 커머스", en: "Commerce - YouTube Commerce" },
    solution3: { ko: "커머스 - 틱톡샵 크로스보더", en: "Commerce - TikTok Shop Cross-Border" },
    solution4: { ko: "콘텐츠 IP 솔루션", en: "Content IP Solutions" },
    messagePlaceholder: {
      ko: "브랜드 소개 및 문의 내용을 자유롭게 작성해주세요.",
      en: "Please briefly introduce your brand and describe your inquiry.",
    },
    submitBtn: { ko: "문의 보내기", en: "Send Inquiry" },
    submitting: { ko: "전송 중...", en: "Sending..." },
    successMsg: {
      ko: "문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.",
      en: "Your inquiry has been received. We will contact you shortly.",
    },
    errorMsg: {
      ko: "전송 중 오류가 발생했습니다. 다시 시도해주세요.",
      en: "An error occurred while sending. Please try again.",
    },
    nameLabel: { ko: "이름", en: "Name" },
    companyLabel: { ko: "회사명", en: "Company" },
    solutionLabel: { ko: "관심 솔루션", en: "Solution of Interest" },
    messageLabel: { ko: "문의 내용", en: "Message" },
    // ContactSection 컴포넌트가 실제로 조회하는 키들 — 누락 시 키 이름이 그대로 노출된다
    fieldName: { ko: "이름", en: "Name" },
    fieldCompany: { ko: "회사명", en: "Company" },
    fieldContact: { ko: "연락처", en: "Contact" },
    fieldSolution: { ko: "관심 솔루션", en: "Solution of Interest" },
    fieldMessage: { ko: "문의 내용", en: "Message" },
    placeholderName: { ko: "홍길동", en: "John Doe" },
    placeholderCompany: { ko: "(주)브랜드명", en: "Brand Name Inc." },
    placeholderContact: {
      ko: "이메일 또는 전화번호",
      en: "Email or phone number",
    },
    placeholderMessage: {
      ko: "브랜드 소개 및 문의 내용을 자유롭게 작성해주세요.",
      en: "Please briefly introduce your brand and describe your inquiry.",
    },
    sol1: { ko: "커머스 - 공동구매", en: "Commerce - Group Buy" },
    sol2: { ko: "커머스 - 유튜브 커머스", en: "Commerce - YouTube Commerce" },
    sol3: { ko: "커머스 - 틱톡샵 크로스보더", en: "Commerce - TikTok Shop Cross-Border" },
    sol4: { ko: "콘텐츠 IP 솔루션", en: "Content IP Solutions" },
    sol5: { ko: "파이낸스 - 펀드", en: "Finance - Fund" },
    sol6: { ko: "파이낸스 - 투자", en: "Finance - Investment" },
    sol7: { ko: "파이낸스 - 지분 투자", en: "Finance - Equity" },
    sol8: { ko: "릴스마켓 캠페인", en: "Reels Market Campaign" },
    solVoucher: { ko: "수출바우처 상담", en: "Export Voucher Consultation" },
    voucherGroupTitle: {
      ko: "수출바우처 정보 (선택)",
      en: "Export Voucher details (optional)",
    },
    voucherGroupHint: {
      ko: "아는 만큼만 적어주세요. 적용 범위와 일정은 확인 후 안내드립니다.",
      en: "Fill in only what you know. We'll confirm scope and schedule.",
    },
    voucherProgram: { ko: "사업명 / 발급기관", en: "Program / Issuing agency" },
    voucherProgramPlaceholder: {
      ko: "예: 수출바우처 사업명, 발급기관",
      en: "e.g. program name, issuing agency",
    },
    voucherProgramUnknown: { ko: "확인 필요", en: "Not sure yet" },
    voucherBudget: { ko: "잔여 예산", en: "Remaining budget" },
    voucherBudgetPlaceholder: { ko: "예: 약 2,000만원", en: "e.g. approx. KRW 20M" },
    voucherDeadline: { ko: "사용기한", en: "Usage deadline" },
    voucherDeadlinePlaceholder: { ko: "예: 2026-12-31", en: "e.g. 2026-12-31" },
    voucherCountries: { ko: "희망 국가", en: "Target countries" },
    voucherCountriesPlaceholder: { ko: "예: 미국, 일본", en: "e.g. US, Japan" },
    voucherServices: { ko: "희망 서비스", en: "Services of interest" },
    sending: { ko: "전송 중...", en: "Sending..." },
    meetingCta: { ko: "Zoom 25분 상담 예약하기 →", en: "Book a 25-min Zoom Call →" },
    successTitle: { ko: "문의가 접수되었습니다", en: "Inquiry Received" },
    successSub: {
      ko: "빠른 시일 내에 담당자가 연락드리겠습니다.",
      en: "Our team will contact you shortly.",
    },
  },

  // ── Footer ───────────────────────────────────────────────────────
  footer: {
    tagline: {
      ko: "콘텐츠 IP · 커머스 · 파이낸스 솔루션으로\n브랜드의 성장을 가속합니다.",
      en: "Accelerating brand growth through\nContent IP · Commerce · Finance Solutions.",
    },
    address: {
      ko: "서울특별시 서초구 사임당로 26, 802호",
      en: "802, 26 Saimdang-ro, Seocho-gu, Seoul, Korea",
    },
    bizNum: { ko: "사업자등록번호 688-87-01213", en: "Business Reg. No. 688-87-01213" },
    navTitle: { ko: "Navigation", en: "Navigation" },
    channelsTitle: { ko: "Channels", en: "Channels" },
    copyright: {
      ko: "© 2025 Dinostudio Inc. 대표이사 허정발. All rights reserved.",
      en: "© 2025 Dinostudio Inc. CEO Heo Jeong-bal. All rights reserved.",
    },
    partnerAvailable: { ko: "파트너십 문의 가능", en: "Partnership Inquiries Open" },
    channel1Note: { ko: "커머스 예능 IP", en: "Commerce Entertainment IP" },
    channel2Note: { ko: "커머스 예능 IP (신규)", en: "Commerce Entertainment IP (New)" },
    channel3Note: { ko: "메가 인플루언서 IP", en: "Mega Influencer IP" },
  },

  // ── Language Toggle ──────────────────────────────────────────────
  langToggle: {
    ko: { ko: "KO", en: "KO" },
    en: { ko: "EN", en: "EN" },
  },
} as const;

export type TranslationKey = keyof typeof translations;

/** Helper: get translated string for a given section/key/lang */
export function t(
  section: keyof typeof translations,
  key: string,
  lang: Lang
): string {
  const sec = translations[section] as Record<string, Record<Lang, string>>;
  return sec?.[key]?.[lang] ?? sec?.[key]?.["ko"] ?? key;
}
