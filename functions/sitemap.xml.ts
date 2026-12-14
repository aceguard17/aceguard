import { ColumnRow, PagesFunction, PortfolioRow, runWithStatusFallback } from './_shared';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(raw?: string | null): string {
  if (!raw) return new Date().toISOString().split('T')[0];
  const parsed = new Date(raw.replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) {
    return raw.split(' ')[0];
  }
  return parsed.toISOString();
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const requestOrigin = new URL(request.url).origin;
  const baseUrl = requestOrigin.includes('localhost') ? 'https://www.aceguard.kr' : requestOrigin;

  const staticRoutes = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/about/greeting', changefreq: 'monthly', priority: '0.7' },
    { path: '/about/brand-philosophy', changefreq: 'monthly', priority: '0.7' },
    { path: '/about/certifications', changefreq: 'monthly', priority: '0.7' },
    { path: '/about/media-mou', changefreq: 'monthly', priority: '0.7' },
    { path: '/about/history', changefreq: 'monthly', priority: '0.7' },
    { path: '/services', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/personal-protection', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/event-security', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/exhibition-security', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/international-security', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/corporate-security', changefreq: 'monthly', priority: '0.8' },
    { path: '/services/process', changefreq: 'monthly', priority: '0.7' },
    { path: '/services/pricing', changefreq: 'monthly', priority: '0.8' },
    { path: '/case', changefreq: 'weekly', priority: '0.9' },
    { path: '/expertise', changefreq: 'monthly', priority: '0.8' },
    { path: '/expertise/training', changefreq: 'monthly', priority: '0.7' },
    { path: '/expertise/management', changefreq: 'monthly', priority: '0.7' },
    { path: '/faq', changefreq: 'monthly', priority: '0.8' },
    { path: '/guide', changefreq: 'daily', priority: '0.9' },
  ];

  const entries: string[] = staticRoutes.map(
    (route) => `  <url>
    <loc>${escapeXml(`${baseUrl}${route.path}`)}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  );

  if (env.DB) {
    try {
      const columns = await runWithStatusFallback(
        env.DB,
        'columns',
        async () => {
          const res = await env.DB.prepare(
            "SELECT slug, updated_at, created_at FROM columns WHERE COALESCE(status, 'published') = 'published' ORDER BY datetime(created_at) DESC"
          ).all<Pick<ColumnRow, 'slug' | 'updated_at' | 'created_at'>>();
          return res.results || [];
        },
        async () => {
          const res = await env.DB.prepare(
            'SELECT slug, updated_at, created_at FROM columns ORDER BY datetime(created_at) DESC'
          ).all<Pick<ColumnRow, 'slug' | 'updated_at' | 'created_at'>>();
          return res.results || [];
        }
      );

      for (const col of columns) {
        entries.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/guide/${encodeURIComponent(col.slug)}`)}</loc>
    <lastmod>${escapeXml(toIsoDate(col.updated_at || col.created_at))}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
      }

      const portfolios = await runWithStatusFallback(
        env.DB,
        'portfolio',
        async () => {
          const res = await env.DB.prepare(
            "SELECT slug, updated_at, created_at FROM portfolio WHERE COALESCE(status, 'published') = 'published' ORDER BY COALESCE(is_featured, 0) DESC, COALESCE(sort_order, 0) ASC, datetime(created_at) DESC"
          ).all<Pick<PortfolioRow, 'slug' | 'updated_at' | 'created_at'>>();
          return res.results || [];
        },
        async () => {
          const res = await env.DB.prepare(
            'SELECT slug, updated_at, created_at FROM portfolio ORDER BY COALESCE(is_featured, 0) DESC, COALESCE(sort_order, 0) ASC, datetime(created_at) DESC'
          ).all<Pick<PortfolioRow, 'slug' | 'updated_at' | 'created_at'>>();
          return res.results || [];
        }
      );

      for (const item of portfolios) {
        entries.push(`  <url>
    <loc>${escapeXml(`${baseUrl}/case/${encodeURIComponent(item.slug)}`)}</loc>
    <lastmod>${escapeXml(toIsoDate(item.updated_at || item.created_at))}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
      }
    } catch {
      // Fall back to static routes if DB query fails
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
};
