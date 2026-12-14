import {
  ColumnRow,
  ContentStatus,
  PagesFunction,
  errorResponse,
  jsonResponse,
  normalizeFaqJson,
  normalizeOptionalText,
  normalizeRowStatus,
  normalizeStatus,
  normalizeTags,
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

  if (!column) {
    return errorResponse('칼럼을 찾을 수 없습니다.', 404);
  }

  try {
    await env.DB.prepare(
      'UPDATE columns SET view_count = COALESCE(view_count, 0) + 1 WHERE id = ?'
    )
      .bind(column.id)
      .run();
    column.view_count = (column.view_count ?? 0) + 1;
  } catch {
    // Ignore if view_count column is not migrated yet
  }

  return jsonResponse({ column: normalizeRowStatus(column) });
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

  const existing = await env.DB.prepare('SELECT * FROM columns WHERE slug = ?')
    .bind(currentSlug)
    .first<ColumnRow>();

  if (!existing) {
    return errorResponse('수정할 칼럼을 찾을 수 없습니다.', 404);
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
  const excerpt = typeof body.excerpt === 'string' ? body.excerpt.trim() : existing.excerpt;
  const content = typeof body.content === 'string' ? body.content.trim() : existing.content;
  const category = typeof body.category === 'string' ? body.category.trim() : existing.category;
  const tags = body.tags !== undefined ? normalizeTags(body.tags) : existing.tags ?? null;
  const author =
    typeof body.author === 'string'
      ? body.author.trim() || '에이스가드'
      : existing.author || '에이스가드';
  const imageUrl =
    body.image_url !== undefined ? normalizeOptionalText(body.image_url) : existing.image_url;
  const metaTitle =
    body.meta_title !== undefined
      ? normalizeOptionalText(body.meta_title)
      : existing.meta_title ?? null;
  const metaDescription =
    body.meta_description !== undefined
      ? normalizeOptionalText(body.meta_description)
      : existing.meta_description ?? null;

  let faqJson = existing.faq_json;
  if (body.faq_json !== undefined) {
    try {
      faqJson = normalizeFaqJson(body.faq_json);
    } catch (err) {
      return errorResponse(err instanceof Error ? err.message : 'faq_json 형식이 올바르지 않습니다.', 400);
    }
  }

  if (status === 'published') {
    if (!nextSlug || !title || !excerpt || !content || !category) {
      return errorResponse('slug, title, excerpt, content, category는 필수 항목입니다.', 400);
    }
  } else if (!nextSlug || !title) {
    return errorResponse('임시저장을 위해 제목(title)과 slug가 필요합니다.', 400);
  }

  try {
    await runWithStatusFallback(
      env.DB,
      'columns',
      async () => {
        await env.DB.prepare(
          `UPDATE columns
           SET slug = ?, title = ?, excerpt = ?, content = ?, category = ?, tags = ?, author = ?, image_url = ?, meta_title = ?, meta_description = ?, faq_json = ?, status = ?, updated_at = datetime('now', '+9 hours')
           WHERE slug = ?`
        )
          .bind(
            nextSlug,
            title,
            excerpt,
            content,
            category,
            tags,
            author,
            imageUrl,
            metaTitle,
            metaDescription,
            faqJson,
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
          `UPDATE columns
           SET slug = ?, title = ?, excerpt = ?, content = ?, category = ?, tags = ?, author = ?, image_url = ?, meta_title = ?, meta_description = ?, faq_json = ?, updated_at = datetime('now', '+9 hours')
           WHERE slug = ?`
        )
          .bind(
            nextSlug,
            title,
            excerpt,
            content,
            category,
            tags,
            author,
            imageUrl,
            metaTitle,
            metaDescription,
            faqJson,
            currentSlug
          )
          .run();
      }
    );

    const updated = await env.DB.prepare('SELECT * FROM columns WHERE slug = ?')
      .bind(nextSlug)
      .first<ColumnRow>();

    return jsonResponse({ column: updated ? normalizeRowStatus(updated) : null });
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (message === 'STATUS_COLUMN_REQUIRED') {
      return errorResponse('D1 columns 테이블에 status 컬럼 마이그레이션이 필요합니다.', 500);
    }
    if (message.toLowerCase().includes('unique')) {
      return errorResponse('이미 존재하는 slug입니다.', 409);
    }
    return errorResponse('칼럼 수정 중 오류가 발생했습니다.', 500);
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

  const result = await env.DB.prepare('DELETE FROM columns WHERE slug = ?').bind(slug).run();
  if (!result.meta?.changes) {
    return errorResponse('삭제할 칼럼을 찾을 수 없습니다.', 404);
  }

  return jsonResponse({ ok: true });
};
