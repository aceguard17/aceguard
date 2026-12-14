export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean; meta: { changes?: number } }>;
  run(): Promise<{ success: boolean; meta: { changes?: number; last_row_id?: number } }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface R2HTTPMetadata {
  contentType?: string;
  cacheControl?: string;
}

export interface R2ObjectBody {
  body: ReadableStream;
  httpEtag: string;
  httpMetadata?: R2HTTPMetadata;
  writeHttpMetadata(headers: Headers): void;
}

export interface R2Bucket {
  head?(key: string): Promise<unknown | null>;
  get(key: string): Promise<R2ObjectBody | null>;
  put(
    key: string,
    value: ReadableStream | ArrayBuffer | ArrayBufferView | string | Blob,
    options?: { httpMetadata?: R2HTTPMetadata }
  ): Promise<unknown>;
  delete(keys: string | string[]): Promise<void>;
}

export interface Env {
  DB: D1Database;
  BUCKET: R2Bucket;
  ADMIN_PASSWORD: string;
  R2_PUBLIC_URL?: string;
}

export interface EventContext<P extends string = string, V = string> {
  request: Request;
  env: Env;
  params: Record<P, V>;
  next: (input?: Request | string) => Promise<Response>;
}

export type PagesFunction<P extends string = string, V = string> = (
  context: EventContext<P, V>
) => Response | Promise<Response>;

export interface FaqItem {
  question: string;
  answer: string;
}

export type ContentStatus = 'published' | 'draft';

export interface ColumnRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string | null;
  author: string;
  image_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  faq_json: string | null;
  view_count?: number;
  status?: ContentStatus;
  created_at: string;
  updated_at: string;
}

export interface PortfolioRow {
  id: number;
  slug: string;
  title: string;
  category: string;
  client_name: string | null;
  location: string | null;
  service_period: string | null;
  personnel_count: string | null;
  summary: string;
  content: string;
  thumbnail_url: string | null;
  gallery_urls: string | null;
  is_featured?: number;
  sort_order?: number;
  status?: ContentStatus;
  created_at: string;
  updated_at?: string;
}

export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

export function errorResponse(message: string, status = 400): Response {
  return jsonResponse({ error: message }, status);
}

export function extractAdminPassword(request: Request): string {
  const headerPassword = request.headers.get('x-admin-password');
  if (headerPassword) {
    return headerPassword.trim();
  }
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return '';
}

export function verifyAdmin(request: Request, env: Env): Response | null {
  if (!env.ADMIN_PASSWORD) {
    return errorResponse('서버에 ADMIN_PASSWORD가 설정되지 않았습니다.', 500);
  }
  const provided = extractAdminPassword(request);
  if (!provided || provided !== env.ADMIN_PASSWORD) {
    return errorResponse('관리자 인증에 실패했습니다.', 401);
  }
  return null;
}

export function sanitizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9가-힣_-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function normalizeFaqJson(raw: unknown): string | null {
  if (!raw) return null;
  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    parsed = JSON.parse(trimmed);
  }
  if (!Array.isArray(parsed)) {
    throw new Error('faq_json은 배열 형식이어야 합니다.');
  }
  const cleaned = parsed
    .filter(
      (item): item is FaqItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as FaqItem).question === 'string' &&
        typeof (item as FaqItem).answer === 'string' &&
        (item as FaqItem).question.trim().length > 0 &&
        (item as FaqItem).answer.trim().length > 0
    )
    .map((item) => ({
      question: item.question.trim(),
      answer: item.answer.trim(),
    }));
  return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
}

export function normalizeGalleryUrls(raw: unknown): string | null {
  if (!raw) return null;
  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('[')) {
      parsed = JSON.parse(trimmed);
    } else {
      parsed = trimmed
        .split(/\r?\n|,/)
        .map((url) => url.trim())
        .filter(Boolean);
    }
  }
  if (!Array.isArray(parsed)) {
    throw new Error('gallery_urls는 문자열 배열 형식이어야 합니다.');
  }
  const cleaned = parsed
    .filter((url): url is string => typeof url === 'string' && url.trim().length > 0)
    .map((url) => url.trim());
  return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
}

export function normalizeStatus(raw: unknown, fallback: ContentStatus = 'published'): ContentStatus {
  if (raw === undefined || raw === null || raw === '') {
    return fallback;
  }
  if (raw === 'published' || raw === 'draft') {
    return raw;
  }
  throw new Error("status는 'published' 또는 'draft'여야 합니다.");
}

export function normalizeOptionalText(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizeTags(raw: unknown): string | null {
  if (raw === undefined || raw === null) return null;
  if (Array.isArray(raw)) {
    const cleaned = raw
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .map((item) => item.trim());
    return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  return null;
}

export function normalizeBooleanInt(raw: unknown, fallback = 0): number {
  if (raw === undefined || raw === null || raw === '') return fallback;
  if (typeof raw === 'boolean') return raw ? 1 : 0;
  if (typeof raw === 'number') return raw ? 1 : 0;
  if (typeof raw === 'string') {
    const lower = raw.trim().toLowerCase();
    if (lower === '1' || lower === 'true' || lower === 'yes') return 1;
    if (lower === '0' || lower === 'false' || lower === 'no') return 0;
  }
  throw new Error('is_featured는 0/1 또는 boolean 값이어야 합니다.');
}

export function normalizeInteger(raw: unknown, fallback = 0): number {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const num = typeof raw === 'number' ? raw : Number(String(raw).trim());
  if (!Number.isFinite(num)) {
    throw new Error('sort_order는 숫자여야 합니다.');
  }
  return Math.trunc(num);
}

export function normalizePortfolioRow(row: PortfolioRow): Omit<PortfolioRow, 'status'> & {
  status: ContentStatus;
  is_featured: number;
  sort_order: number;
} {
  return {
    ...row,
    is_featured: row.is_featured ? 1 : 0,
    sort_order: typeof row.sort_order === 'number' && Number.isFinite(row.sort_order) ? row.sort_order : 0,
    status: row.status === 'draft' ? 'draft' : 'published',
  };
}

export function normalizeRowStatus<T extends { status?: string | null }>(
  row: T
): Omit<T, 'status'> & { status: ContentStatus } {
  return {
    ...row,
    status: row.status === 'draft' ? 'draft' : 'published',
  };
}

export function isMissingStatusColumnError(err: unknown): boolean {
  const message = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return message.includes('no such column') && message.includes('status');
}

export async function ensureStatusColumn(
  db: D1Database,
  table: 'columns' | 'portfolio'
): Promise<boolean> {
  try {
    await db
      .prepare(`ALTER TABLE ${table} ADD COLUMN status TEXT NOT NULL DEFAULT 'published'`)
      .run();
    await db
      .prepare(`UPDATE ${table} SET status = 'published' WHERE status IS NULL OR TRIM(status) = ''`)
      .run();
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
    if (message.includes('duplicate column')) {
      return true;
    }
    return false;
  }
}

export async function runWithStatusFallback<T>(
  db: D1Database,
  table: 'columns' | 'portfolio',
  withStatus: () => Promise<T>,
  withoutStatus: () => Promise<T>
): Promise<T> {
  try {
    return await withStatus();
  } catch (err) {
    if (!isMissingStatusColumnError(err)) {
      throw err;
    }
    const migrated = await ensureStatusColumn(db, table);
    if (migrated) {
      return await withStatus();
    }
    return await withoutStatus();
  }
}
