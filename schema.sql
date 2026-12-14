-- 에이스가드 (Ace Guard) D1 데이터베이스 스키마
-- Cloudflare D1 바인딩명: DB
-- Cloudflare R2 바인딩명: BUCKET

-- 1. 경호·보안 가이드 칼럼 테이블 (SEO/AEO/GEO 필드 포함)
CREATE TABLE IF NOT EXISTS columns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,                -- 예: '신변보호', '행사경호', '시설보안', '보안가이드', '법률·자격'
  tags TEXT,                             -- 키워드/태그 (JSON 배열 또는 콤마 구분)
  author TEXT NOT NULL DEFAULT '에이스가드',
  image_url TEXT,
  meta_title TEXT,                       -- SEO 커스텀 제목 (미입력 시 title 사용)
  meta_description TEXT,                 -- SEO/GEO 메타 설명 (미입력 시 excerpt 사용)
  faq_json TEXT,                         -- AEO/GEO 구조화 FAQ 데이터 (JSON 배열)
  view_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published', -- 'published' | 'draft'
  created_at TEXT DEFAULT (datetime('now', '+9 hours')),
  updated_at TEXT DEFAULT (datetime('now', '+9 hours'))
);

CREATE INDEX IF NOT EXISTS idx_columns_status_created
  ON columns (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_columns_category
  ON columns (category);

-- 2. 수행실적 (포트폴리오) 테이블
CREATE TABLE IF NOT EXISTS portfolio (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,                -- 예: 'VIP·신변보호', '행사·공연경호', '시설·특수경비', '기업보안'
  client_name TEXT,                      -- 발주처/의뢰처 (예: 'OO엔터테인먼트', '비공개 VIP')
  location TEXT,                         -- 수행 장소/지역 (예: '서울 강남구', 'COEX')
  service_period TEXT,                   -- 수행 일자/기간 (예: '2026.10.12 ~ 2026.10.14')
  personnel_count TEXT,                  -- 투입 인력/규모 (예: '전담 경호팀 12명')
  summary TEXT NOT NULL,                 -- 수행 개요 요약
  content TEXT NOT NULL,                 -- 상세 수행 내역 (현장 분석, 배치 전략 등)
  thumbnail_url TEXT,                    -- 대표 썸네일 이미지 URL (R2)
  gallery_urls TEXT,                     -- 현장 사진 URL 목록 (JSON 배열)
  is_featured INTEGER NOT NULL DEFAULT 0, -- 주요 실적 상단 노출 여부 (0 또는 1)
  sort_order INTEGER NOT NULL DEFAULT 0, -- 정렬 순서 (오름차순)
  status TEXT NOT NULL DEFAULT 'published', -- 'published' | 'draft'
  created_at TEXT DEFAULT (datetime('now', '+9 hours')),
  updated_at TEXT DEFAULT (datetime('now', '+9 hours'))
);

CREATE INDEX IF NOT EXISTS idx_portfolio_status_created
  ON portfolio (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_portfolio_category
  ON portfolio (category);

CREATE INDEX IF NOT EXISTS idx_portfolio_featured_order
  ON portfolio (status, is_featured DESC, sort_order ASC, created_at DESC);
