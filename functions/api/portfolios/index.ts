import {
  ContentStatus,
  PagesFunction,
  PortfolioRow,
  errorResponse,
  jsonResponse,
  normalizeBooleanInt,
  normalizeGalleryUrls,
  normalizeInteger,
  normalizeOptionalText,
  normalizePortfolioRow,
  normalizeStatus,
  runWithStatusFallback,
  sanitizeSlug,
  verifyAdmin,
} from '../../_shared';

const PORTFOLIO_ORDER_BY =
  'ORDER BY COALESCE(is_featured, 0) DESC, COALESCE(sort_order, 0) ASC, datetime(created_at) DESC, id DESC';

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!env.DB) {
    return errorResponse('D1 DB 바인딩이 설정되지 않았습니다.', 500);
  }

  const url = new URL(request.url);
  const includeDrafts = url.searchParams.get('include_drafts') === '1';
  const categoryFilter = url.searchParams.get('category')?.trim() || '';
  const featuredOnly = url.searchParams.get('featured') === '1';

  const conditions: string[] = [];
  const params: unknown[] = [];
  if (categoryFilter) {
    conditions.push('category = ?');
    params.push(categoryFilter);
  }
  if (featuredOnly) {
    conditions.push('COALESCE(is_featured, 0) = 1');
  }

  if (includeDrafts) {
    const authError = verifyAdmin(request, env);
    if (authError) return authError;

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const stmt = env.DB.prepare(`SELECT * FROM portfolio ${whereClause} ${PORTFOLIO_ORDER_BY}`);
    const { results } = await (params.length > 0 ? stmt.bind(...params) : stmt).all<PortfolioRow>();

    return jsonResponse(
      { portfolios: (results || []).map(normalizePortfolioRow) },
      200,
      { 'Cache-Control': 'no-store' }
    );
  }

  const results = await runWithStatusFallback(
    env.DB,
    'portfolio',
    async () => {
      const pubConditions = ["COALESCE(status, 'published') = 'published'", ...conditions];
      const stmt = env.DB.prepare(
        `SELECT * FROM portfolio WHERE ${pubConditions.join(' AND ')} ${PORTFOLIO_ORDER_BY}`
      );
      const res = await (params.length > 0 ? stmt.bind(...params) : stmt).all<PortfolioRow>();
      return res.results || [];
    },
    async () => {
      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const stmt = env.DB.prepare(`SELECT * FROM portfolio ${whereClause} ${PORTFOLIO_ORDER_BY}`);
      const res = await (params.length > 0 ? stmt.bind(...params) : stmt).all<PortfolioRow>();
      return res.results || [];
    }
  );

  return jsonResponse({ portfolios: results.map(normalizePortfolioRow) });
};

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  const authError = verifyAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return errorResponse('D1 DB 바인딩이 설정되지 않았습니다.', 500);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return errorResponse('잘못된 JSON 요청입니다.', 400);
  }

  let status: ContentStatus;
  try {
    status = normalizeStatus(body.status, 'published');
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : '올바르지 않은 status 값입니다.', 400);
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const rawSlug =
    typeof body.slug === 'string' && body.slug.trim().length > 0 ? body.slug : title;
  let slug = sanitizeSlug(rawSlug);
  if (status === 'draft' && !slug && title) {
    slug = `draft-${Date.now()}`;
  }
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const clientName = normalizeOptionalText(body.client_name);
  const location = normalizeOptionalText(body.location);
  const servicePeriod = normalizeOptionalText(body.service_period);
  const personnelCount = normalizeOptionalText(body.personnel_count);
  const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
  const content = typeof body.content === 'string' ? body.content.trim() : '';
  const thumbnailUrl = normalizeOptionalText(body.thumbnail_url);

  let isFeatured: number;
  let sortOrder: number;
  try {
    isFeatured = normalizeBooleanInt(body.is_featured, 0);
    sortOrder = normalizeInteger(body.sort_order, 0);
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : '정렬/노출 옵션 형식이 올바르지 않습니다.', 400);
  }

  if (status === 'published') {
    if (!slug || !title || !category || !summary || !content) {
      return errorResponse('slug, title, category, summary, content는 필수 항목입니다.', 400);
    }
  } else if (!slug || !title) {
    return errorResponse('임시저장을 위해 제목(title)과 slug가 필요합니다.', 400);
  }

  let galleryUrls: string | null = null;
  try {
    galleryUrls = normalizeGalleryUrls(body.gallery_urls);
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : 'gallery_urls 형식이 올바르지 않습니다.', 400);
  }

  try {
    await runWithStatusFallback(
      env.DB,
      'portfolio',
      async () => {
        await env.DB.prepare(
          `INSERT INTO portfolio (
             slug, title, category, client_name, location, service_period, personnel_count,
             summary, content, thumbnail_url, gallery_urls, is_featured, sort_order, status
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            slug,
            title,
            category,
            clientName,
            location,
            servicePeriod,
            personnelCount,
            summary,
            content,
            thumbnailUrl,
            galleryUrls,
            isFeatured,
            sortOrder,
            status
          )
          .run();
      },
      async () => {
        if (status === 'draft') {
          throw new Error('STATUS_COLUMN_REQUIRED');
        }
        await env.DB.prepare(
          `INSERT INTO portfolio (
             slug, title, category, client_name, location, service_period, personnel_count,
             summary, content, thumbnail_url, gallery_urls, is_featured, sort_order
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            slug,
            title,
            category,
            clientName,
            location,
            servicePeriod,
            personnelCount,
            summary,
            content,
            thumbnailUrl,
            galleryUrls,
            isFeatured,
            sortOrder
          )
          .run();
      }
    );

    const created = await env.DB.prepare('SELECT * FROM portfolio WHERE slug = ?')
      .bind(slug)
      .first<PortfolioRow>();

    return jsonResponse({ portfolio: created ? normalizePortfolioRow(created) : null }, 201);
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (message === 'STATUS_COLUMN_REQUIRED') {
      return errorResponse('D1 portfolio 테이블에 status 컬럼 마이그레이션이 필요합니다.', 500);
    }
    if (message.toLowerCase().includes('unique')) {
      return errorResponse('이미 존재하는 slug입니다.', 409);
    }
    return errorResponse('수행실적 저장 중 오류가 발생했습니다.', 500);
  }
};
