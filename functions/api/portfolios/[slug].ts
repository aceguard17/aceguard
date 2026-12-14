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

export const onRequestGet: PagesFunction<'slug'> = async ({ params, env }) => {
  if (!env.DB) {
    return errorResponse('D1 DB 바인딩이 설정되지 않았습니다.', 500);
  }

  const slug = decodeURIComponent(params.slug || '').trim();
  if (!slug) {
    return errorResponse('slug가 필요합니다.', 400);
  }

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

  if (!portfolio) {
    return errorResponse('수행실적을 찾을 수 없습니다.', 404);
  }

  return jsonResponse({ portfolio: normalizePortfolioRow(portfolio) });
};

export const onRequestPut: PagesFunction<'slug'> = async ({ params, request, env }) => {
  const authError = verifyAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return errorResponse('D1 DB 바인딩이 설정되지 않았습니다.', 500);
  }

  const currentSlug = decodeURIComponent(params.slug || '').trim();
  if (!currentSlug) {
    return errorResponse('slug가 필요합니다.', 400);
  }

  const existing = await env.DB.prepare('SELECT * FROM portfolio WHERE slug = ?')
    .bind(currentSlug)
    .first<PortfolioRow>();

  if (!existing) {
    return errorResponse('수정할 수행실적을 찾을 수 없습니다.', 404);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return errorResponse('잘못된 JSON 요청입니다.', 400);
  }

  let status: ContentStatus;
  try {
    const existingStatus: ContentStatus = existing.status === 'draft' ? 'draft' : 'published';
    status = normalizeStatus(body.status, existingStatus);
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : '올바르지 않은 status 값입니다.', 400);
  }

  const title = typeof body.title === 'string' ? body.title.trim() : existing.title;
  let nextSlug =
    typeof body.slug === 'string' && body.slug.trim()
      ? sanitizeSlug(body.slug)
      : existing.slug;
  if (status === 'draft' && !nextSlug && title) {
    nextSlug = existing.slug || `draft-${Date.now()}`;
  }
  const category = typeof body.category === 'string' ? body.category.trim() : existing.category;
  const clientName =
    body.client_name !== undefined ? normalizeOptionalText(body.client_name) : existing.client_name;
  const location =
    body.location !== undefined ? normalizeOptionalText(body.location) : existing.location ?? null;
  const servicePeriod =
    body.service_period !== undefined
      ? normalizeOptionalText(body.service_period)
      : existing.service_period ?? null;
  const personnelCount =
    body.personnel_count !== undefined
      ? normalizeOptionalText(body.personnel_count)
      : existing.personnel_count ?? null;
  const summary = typeof body.summary === 'string' ? body.summary.trim() : existing.summary;
  const content = typeof body.content === 'string' ? body.content.trim() : existing.content;
  const thumbnailUrl =
    body.thumbnail_url !== undefined
      ? normalizeOptionalText(body.thumbnail_url)
      : existing.thumbnail_url;

  let isFeatured: number;
  let sortOrder: number;
  try {
    isFeatured =
      body.is_featured !== undefined
        ? normalizeBooleanInt(body.is_featured, existing.is_featured ? 1 : 0)
        : existing.is_featured
          ? 1
          : 0;
    sortOrder =
      body.sort_order !== undefined
        ? normalizeInteger(body.sort_order, existing.sort_order ?? 0)
        : existing.sort_order ?? 0;
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : '정렬/노출 옵션 형식이 올바르지 않습니다.', 400);
  }

  let galleryUrls = existing.gallery_urls;
  if (body.gallery_urls !== undefined) {
    try {
      galleryUrls = normalizeGalleryUrls(body.gallery_urls);
    } catch (err) {
      return errorResponse(err instanceof Error ? err.message : 'gallery_urls 형식이 올바르지 않습니다.', 400);
    }
  }

  if (status === 'published') {
    if (!nextSlug || !title || !category || !summary || !content) {
      return errorResponse('slug, title, category, summary, content는 필수 항목입니다.', 400);
    }
  } else if (!nextSlug || !title) {
    return errorResponse('임시저장을 위해 제목(title)과 slug가 필요합니다.', 400);
  }

  try {
    await runWithStatusFallback(
      env.DB,
      'portfolio',
      async () => {
        await env.DB.prepare(
          `UPDATE portfolio
           SET slug = ?, title = ?, category = ?, client_name = ?, location = ?, service_period = ?, personnel_count = ?,
               summary = ?, content = ?, thumbnail_url = ?, gallery_urls = ?, is_featured = ?, sort_order = ?, status = ?,
               updated_at = datetime('now', '+9 hours')
           WHERE slug = ?`
        )
          .bind(
            nextSlug,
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
            status,
            currentSlug
          )
          .run();
      },
      async () => {
        if (status === 'draft') {
          throw new Error('STATUS_COLUMN_REQUIRED');
        }
        await env.DB.prepare(
          `UPDATE portfolio
           SET slug = ?, title = ?, category = ?, client_name = ?, location = ?, service_period = ?, personnel_count = ?,
               summary = ?, content = ?, thumbnail_url = ?, gallery_urls = ?, is_featured = ?, sort_order = ?,
               updated_at = datetime('now', '+9 hours')
           WHERE slug = ?`
        )
          .bind(
            nextSlug,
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
            currentSlug
          )
          .run();
      }
    );

    const updated = await env.DB.prepare('SELECT * FROM portfolio WHERE slug = ?')
      .bind(nextSlug)
      .first<PortfolioRow>();

    return jsonResponse({ portfolio: updated ? normalizePortfolioRow(updated) : null });
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (message === 'STATUS_COLUMN_REQUIRED') {
      return errorResponse('D1 portfolio 테이블에 status 컬럼 마이그레이션이 필요합니다.', 500);
    }
    if (message.toLowerCase().includes('unique')) {
      return errorResponse('이미 존재하는 slug입니다.', 409);
    }
    return errorResponse('수행실적 수정 중 오류가 발생했습니다.', 500);
  }
};

export const onRequestDelete: PagesFunction<'slug'> = async ({ params, request, env }) => {
  const authError = verifyAdmin(request, env);
  if (authError) return authError;

  if (!env.DB) {
    return errorResponse('D1 DB 바인딩이 설정되지 않았습니다.', 500);
  }

  const slug = decodeURIComponent(params.slug || '').trim();
  if (!slug) {
    return errorResponse('slug가 필요합니다.', 400);
  }

  const result = await env.DB.prepare('DELETE FROM portfolio WHERE slug = ?').bind(slug).run();
  if (!result.meta?.changes) {
    return errorResponse('삭제할 수행실적을 찾을 수 없습니다.', 404);
  }

  return jsonResponse({ ok: true });
};
