import { ColumnRow, FaqItem, PagesFunction, PortfolioRow, runWithStatusFallback } from './_shared';

const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|yeti|daum|naver|googlebot|bingbot|gptbot|oai-searchbot|chatgpt-user|claudebot|anthropic-ai|perplexitybot|google-extended|applebot|bytespider|facebookexternalhit|twitterbot|slackbot|discordbot|kakaotalk-scrap/i;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function toAbsoluteUrl(origin: string, url?: string | null): string | undefined {
  if (!url) return undefined;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${origin}${url.startsWith('/') ? '' : '/'}${url}`;
}

function parseFaqs(raw?: string | null): FaqItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FaqItem =>
        Boolean(item) &&
        typeof item.question === 'string' &&
        typeof item.answer === 'string' &&
        item.question.trim().length > 0 &&
        item.answer.trim().length > 0
    );
  } catch {
    return [];
  }
}

interface StaticRouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

const STATIC_ROUTE_META: Record<string, StaticRouteMeta> = {
  '/': {
    title: '에이스가드 Ace Guard | 대한민국 1% 프리미엄 의전 및 보안 서비스',
    description:
      '에이스가드(Ace Guard)는 경찰청 허가 제2088호 경호전문법인으로서 VIP 신변보호, 행사·공연 경호, 기업 의전, 시설·특수 경비 서비스를 제공합니다.',
    canonicalPath: '/',
  },
  '/about': {
    title: '회사 개요 | 주식회사 에이스가드',
    description:
      '2017년 1월 19일 설립, 경찰청 허가 제 2088호 경호전문법인 주식회사 에이스가드의 조직과 신뢰 기반을 소개합니다.',
    canonicalPath: '/about',
  },
  '/about/greeting': {
    title: '대표 인사말 | 주식회사 에이스가드',
    description:
      '현장 경력 25년 이현석 대표이사가 전하는 에이스가드의 보안 철학과 고객에 대한 약속입니다.',
    canonicalPath: '/about/greeting',
  },
  '/about/brand-philosophy': {
    title: '브랜드 철학 | 주식회사 에이스가드',
    description:
      '용(龍)과 방패(Guardians of Your Security)에 담긴 의미, 그리고 선제적 예방·민원 최소화·비밀유지(NDA) 3대 원칙.',
    canonicalPath: '/about/brand-philosophy',
  },
  '/about/certifications': {
    title: '경찰청 허가 및 인증 | 주식회사 에이스가드',
    description:
      '경찰청 경비업 허가증(제 2088호), 영업배상책임공제, 한국경비협회 경기지방협회장 임명장 및 국회 표창장을 확인하세요.',
    canonicalPath: '/about/certifications',
  },
  '/about/media-mou': {
    title: '언론보도 및 협약·수상 | 주식회사 에이스가드',
    description:
      'SBS·채널A 보도, 전국교사노조·경찰전직지원 경기센터 MOU, 국회 행정안전위원장 표창 등 공식 대외 활동 기록.',
    canonicalPath: '/about/media-mou',
  },
  '/about/history': {
    title: '회사 연혁 | 주식회사 에이스가드',
    description:
      '2017년 법인 설립부터 평창동계올림픽, BTS 콘서트, 2025 APEC 정상회의, 2026 삼성·LG·한진칼 수행까지 이어진 연혁입니다.',
    canonicalPath: '/about/history',
  },
  '/services': {
    title: 'VIP 수행경호 | 주식회사 에이스가드',
    description:
      '국내외 VIP, 기업 임원, 아티스트를 위한 경찰청 허가 제 2088호 에이스가드 VIP 수행경호 서비스 안내.',
    canonicalPath: '/services',
  },
  '/services/personal-protection': {
    title: '개인 신변보호 | 주식회사 에이스가드',
    description:
      '스토킹·데이트폭력 안심 동행, 법정 동행, 1:1 전담 밀착 신변보호 서비스.',
    canonicalPath: '/services/personal-protection',
  },
  '/services/event-security': {
    title: '행사 및 콘서트 경호 | 주식회사 에이스가드',
    description:
      '대규모 콘서트, 팬미팅, 페스티벌, 스포츠 대회 안전 관리 및 인파 통제 경호 서비스.',
    canonicalPath: '/services/event-security',
  },
  '/services/exhibition-security': {
    title: '전시·컨벤션 보안 | 주식회사 에이스가드',
    description:
      '송도컨벤시아·코엑스 등 대형 전시장·박람회·팝업스토어 출입 통제 및 전시 자산 보안.',
    canonicalPath: '/services/exhibition-security',
  },
  '/services/international-security': {
    title: '국제행사 및 의전경호 | 주식회사 에이스가드',
    description:
      'APEC 정상회의·고위관리회의(SOM), 글로벌 포럼 등 국가급 국제행사 의전 및 보안 프로토콜.',
    canonicalPath: '/services/international-security',
  },
  '/services/corporate-security': {
    title: '기업 및 시설 보안 | 주식회사 에이스가드',
    description:
      '상장사 정기주주총회 질서 유지, 기업 분쟁 현장 및 사옥 특수 경비 서비스.',
    canonicalPath: '/services/corporate-security',
  },
  '/services/process': {
    title: '경호 진행 절차 | 주식회사 에이스가드',
    description:
      '1.상담 접수부터 6.업무 종료 및 결과 보고까지 에이스가드 6단계 표준 경호 프로세스.',
    canonicalPath: '/services/process',
  },
  '/services/pricing': {
    title: '가격 및 견적 기준 | 주식회사 에이스가드',
    description:
      '신변보호 1일 30만 원~, 행사경호 8시간 25만 원~ 기본 안내 및 4가지 투명한 견적 산정 기준.',
    canonicalPath: '/services/pricing',
  },
  '/case': {
    title: '수행실적 아카이브 | 주식회사 에이스가드',
    description:
      '인천 송도컨벤시아 2025 APEC 고위관리회의, 서울시 스토킹 피해자 신변보호, 대기업 주주총회 등 에이스가드의 실제 경호 수행실적을 확인하세요.',
    canonicalPath: '/case',
  },
  '/expertise': {
    title: '경호 책임자 및 전문 인력 | 주식회사 에이스가드',
    description:
      '이현석 대표이사(25년), 길용기 이사(18년), 김기형 이사(25년 이상), 윤용원 팀장(25년 이상), 김상민 팀장(8년 이상) 등 베테랑 지휘진과 정예 요원.',
    canonicalPath: '/expertise',
  },
  '/expertise/training': {
    title: '교육 및 훈련 체계 | 주식회사 에이스가드',
    description:
      '법정 의무 교육 100%, 실전 전술·방어 훈련, 응급·소통 교육으로 완성되는 에이스가드 교육 시스템.',
    canonicalPath: '/expertise/training',
  },
  '/expertise/management': {
    title: '현장 운영·보안 체계 | 주식회사 에이스가드',
    description:
      '선제적 예방 6대 원칙과 지휘관 책임 통제제를 기반으로 한 에이스가드 현장 운영·보안 체계.',
    canonicalPath: '/expertise/management',
  },
  '/faq': {
    title: '자주 묻는 질문 (FAQ) | 주식회사 에이스가드',
    description:
      '경찰청 허가 제 2088호, 신변보호 긴급 출동, 비용 기준(1일 30만 원~/8시간 25만 원~), 비밀유지(NDA), 정예 요원 선발 기준 등 자주 묻는 질문 6문항.',
    canonicalPath: '/faq',
  },
  '/guide': {
    title: '경호·보안 가이드 | 주식회사 에이스가드',
    description:
      '스토킹 민간경호 신청 절차, 법정동행, 행사·주주총회 안전관리 등 에이스가드의 실무 경호·보안 가이드를 확인하세요.',
    canonicalPath: '/guide',
  },
};

function injectMetaAndContent(
  html: string,
  meta: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogType?: string;
    imageUrl?: string;
    jsonLdScripts: unknown[];
    botBodyHtml?: string;
  }
): string {
  const escapedTitle = escapeHtml(meta.title);
  const escapedDesc = escapeHtml(meta.description);
  const escapedCanonical = escapeHtml(meta.canonicalUrl);
  const escapedOgType = escapeHtml(meta.ogType || 'article');
  const escapedImage = meta.imageUrl ? escapeHtml(meta.imageUrl) : '';

  let nextHtml = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"[^>]*\/?>/i,
      `<meta name="description" content="${escapedDesc}" data-rh="true" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:title" content="${escapedTitle}" data-rh="true" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:description" content="${escapedDesc}" data-rh="true" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:type" content="${escapedOgType}" data-rh="true" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"[^>]*\/?>/i,
      `<link rel="canonical" href="${escapedCanonical}" data-rh="true" />`
    );

  const effectiveImage = escapedImage || 'https://aceguard.kr/og-image.png';
  nextHtml = nextHtml.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"[^>]*\/?>/i,
    `<meta property="og:image" content="${effectiveImage}" data-rh="true" />`
  );

  const hasTwitterImage = /<meta\s+name="twitter:image"\s+content="[^"]*"[^>]*\/?>/i.test(nextHtml);
  if (hasTwitterImage) {
    nextHtml = nextHtml.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"[^>]*\/?>/i,
      `<meta name="twitter:image" content="${effectiveImage}" data-rh="true" />`
    );
  }

  const extraHeadTags = [
    `<meta property="og:url" content="${escapedCanonical}" data-rh="true" />`,
    `<meta name="twitter:title" content="${escapedTitle}" data-rh="true" />`,
    `<meta name="twitter:description" content="${escapedDesc}" data-rh="true" />`,
    ...(!hasTwitterImage ? [`<meta name="twitter:image" content="${effectiveImage}" data-rh="true" />`] : []),
    ...meta.jsonLdScripts.map(
      (schema) => `<script type="application/ld+json">${safeJsonLd(schema)}</script>`
    ),
  ].join('\n    ');

  nextHtml = nextHtml.replace('</head>', `    ${extraHeadTags}\n  </head>`);

  if (meta.botBodyHtml) {
    nextHtml = nextHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${meta.botBodyHtml}</div>`
    );
  }

  return nextHtml;
}

export const onRequest: PagesFunction = async (context) => {
  const { request, env, next } = context;

  if (request.method !== 'GET') {
    return next();
  }

  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith('/api/') || /\.[a-z0-9]+$/i.test(pathname)) {
    return next();
  }

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const staticMeta = STATIC_ROUTE_META[normalizedPath];
  if (staticMeta) {
    const response = await next();
    const contentType = response.headers.get('Content-Type') || '';
    if (!contentType.includes('text/html')) {
      return response;
    }

    const originalHtml = await response.text();
    const canonicalOrigin = 'https://www.aceguard.kr';
    const modifiedHtml = injectMetaAndContent(originalHtml, {
      title: staticMeta.title,
      description: staticMeta.description,
      canonicalUrl: `${canonicalOrigin}${staticMeta.canonicalPath}`,
      ogType: 'website',
      jsonLdScripts: [],
    });

    const headers = new Headers(response.headers);
    headers.delete('Content-Length');
    return new Response(modifiedHtml, {
      status: response.status,
      headers,
    });
  }

  const columnMatch = pathname.match(/^\/guide\/([^/]+)\/?$/);
  const portfolioMatch = pathname.match(/^\/case\/([^/]+)\/?$/);

  if ((!columnMatch && !portfolioMatch) || !env.DB) {
    return next();
  }

  const response = await next();
  const contentType = response.headers.get('Content-Type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const origin = url.origin.includes('localhost') ? 'https://www.aceguard.kr' : url.origin;
  const userAgent = request.headers.get('User-Agent') || '';
  const isBot = BOT_UA_PATTERN.test(userAgent);

  try {
    if (columnMatch) {
      const slug = decodeURIComponent(columnMatch[1]);
      const column = await runWithStatusFallback(
        env.DB,
        'columns',
        async () =>
          env.DB.prepare(
            "SELECT * FROM columns WHERE slug = ? AND COALESCE(status, 'published') = 'published'"
          )
            .bind(slug)
            .first<ColumnRow>(),
        async () =>
          env.DB.prepare('SELECT * FROM columns WHERE slug = ?')
            .bind(slug)
            .first<ColumnRow>()
      );

      if (!column) return response;

      const canonicalUrl = `${origin}/guide/${encodeURIComponent(column.slug)}`;
      const imageUrl = toAbsoluteUrl(origin, column.image_url);
      const faqs = parseFaqs(column.faq_json);
      const pageTitle = column.meta_title?.trim() || `${column.title} | 에이스가드 Ace Guard`;
      const pageDescription = column.meta_description?.trim() || column.excerpt;

      const jsonLdScripts: unknown[] = [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: column.title,
          description: pageDescription,
          ...(column.tags ? { keywords: column.tags } : {}),
          ...(imageUrl ? { image: [imageUrl] } : {}),
          datePublished: column.created_at,
          dateModified: column.updated_at || column.created_at,
          author: {
            '@type': 'Organization',
            name: column.author || '에이스가드',
          },
          publisher: {
            '@type': 'Organization',
            name: '에이스가드',
            logo: {
              '@type': 'ImageObject',
              url: 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
        },
      ];

      if (faqs.length > 0) {
        jsonLdScripts.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      const botBodyHtml = isBot
        ? `<main><article><h1>${escapeHtml(column.title)}</h1><p>${escapeHtml(
            column.excerpt
          )}</p><div>${escapeHtml(column.content)}</div>${
            faqs.length > 0
              ? `<section><h2>자주 묻는 질문</h2>${faqs
                  .map(
                    (f) =>
                      `<div><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(
                        f.answer
                      )}</p></div>`
                  )
                  .join('')}</section>`
              : ''
          }</article></main>`
        : undefined;

      const originalHtml = await response.text();
      const modifiedHtml = injectMetaAndContent(originalHtml, {
        title: pageTitle,
        description: pageDescription,
        canonicalUrl,
        imageUrl,
        jsonLdScripts,
        botBodyHtml,
      });

      const headers = new Headers(response.headers);
      headers.delete('Content-Length');
      return new Response(modifiedHtml, {
        status: response.status,
        headers,
      });
    }

    if (portfolioMatch) {
      const slug = decodeURIComponent(portfolioMatch[1]);
      const portfolio = await runWithStatusFallback(
        env.DB,
        'portfolio',
        async () =>
          env.DB.prepare(
            "SELECT * FROM portfolio WHERE slug = ? AND COALESCE(status, 'published') = 'published'"
          )
            .bind(slug)
            .first<PortfolioRow>(),
        async () =>
          env.DB.prepare('SELECT * FROM portfolio WHERE slug = ?')
            .bind(slug)
            .first<PortfolioRow>()
      );

      if (!portfolio) return response;

      const canonicalUrl = `${origin}/case/${encodeURIComponent(portfolio.slug)}`;
      const imageUrl = toAbsoluteUrl(origin, portfolio.thumbnail_url);

      const jsonLdScripts: unknown[] = [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: portfolio.title,
          description: portfolio.summary,
          ...(imageUrl ? { image: [imageUrl] } : {}),
          datePublished: portfolio.created_at,
          dateModified: portfolio.updated_at || portfolio.created_at,
          author: {
            '@type': 'Organization',
            name: '에이스가드',
          },
          publisher: {
            '@type': 'Organization',
            name: '에이스가드',
            logo: {
              '@type': 'ImageObject',
              url: 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
        },
      ];

      const metaDetails = [
        portfolio.category ? `분야: ${portfolio.category}` : '',
        portfolio.client_name ? `의뢰처: ${portfolio.client_name}` : '',
        portfolio.location ? `수행 장소: ${portfolio.location}` : '',
        portfolio.service_period ? `수행 기간: ${portfolio.service_period}` : '',
        portfolio.personnel_count ? `투입 규모: ${portfolio.personnel_count}` : '',
      ].filter(Boolean);

      const botBodyHtml = isBot
        ? `<main><article><h1>${escapeHtml(portfolio.title)}</h1><p>${escapeHtml(
            portfolio.summary
          )}</p>${
            metaDetails.length > 0
              ? `<ul>${metaDetails.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>`
              : ''
          }<div>${escapeHtml(portfolio.content)}</div></article></main>`
        : undefined;

      const originalHtml = await response.text();
      const modifiedHtml = injectMetaAndContent(originalHtml, {
        title: `${portfolio.title} | 에이스가드 Ace Guard`,
        description: portfolio.summary,
        canonicalUrl,
        imageUrl,
        jsonLdScripts,
        botBodyHtml,
      });

      const headers = new Headers(response.headers);
      headers.delete('Content-Length');
      return new Response(modifiedHtml, {
        status: response.status,
        headers,
      });
    }
  } catch {
    return response;
  }

  return response;
};
