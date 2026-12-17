import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  jsonLd?: object | object[];
  noindex?: boolean;
}

const DEFAULT_OG_IMAGE = 'https://aceguard.kr/og-image.png';

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  canonical,
  jsonLd,
  noindex = false,
}) => {
  const siteTitle = '에이스가드 Ace Guard';
  const fullTitle = title
    ? title.includes('에이스가드')
      ? title
      : `${title} | ${siteTitle}`
    : siteTitle;
  const defaultDescription =
    '에이스가드(Ace Guard)는 경찰청 허가 제2088호 경호전문법인으로서 VIP 신변보호, 행사·공연 경호, 기업 의전, 시설·특수 경비 서비스를 제공합니다.';
  const siteDescription = description || defaultDescription;
  const siteUrl = 'https://www.aceguard.kr';
  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${siteUrl}${canonical}`
    : undefined;
  const resolvedOgImage = !ogImage
    ? DEFAULT_OG_IMAGE
    : ogImage.startsWith('http')
      ? ogImage
      : `https://aceguard.kr${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

  const jsonLdItems = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={siteDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={siteDescription} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={resolvedOgImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={resolvedOgImage} />

      {/* JSON-LD Schema */}
      {jsonLdItems.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
