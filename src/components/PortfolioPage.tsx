import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';
import { ArrowLeft, Search } from 'lucide-react';
import { fetchPortfolios } from '../lib/api';
import { SAMPLE_PORTFOLIOS } from '../data/sampleContent';
import { PortfolioItem, formatDisplayDate } from '../types/content';

const DEFAULT_PORTFOLIO_THUMBNAIL =
  'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png';

const PortfolioPage = () => {
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchPortfolios()
      .then((items) => {
        if (!cancelled) {
          setPortfolios(items.length > 0 ? items : SAMPLE_PORTFOLIOS);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPortfolios(SAMPLE_PORTFOLIOS);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolios.map((item) => item.category).filter(Boolean)));
    return ['전체', ...unique];
  }, [portfolios]);

  const filteredPortfolio = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return portfolios.filter((item) => {
      const matchesCategory = activeCategory === '전체' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.client_name ?? '').toLowerCase().includes(q) ||
        (item.location ?? '').toLowerCase().includes(q)
      );
    });
  }, [portfolios, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO
        title="수행실적 아카이브 | 주식회사 에이스가드"
        description="인천 송도컨벤시아 2025 APEC 고위관리회의, 서울시 스토킹 피해자 신변보호, 대기업 주주총회 등 에이스가드의 실제 경호 수행실적을 확인하세요."
        canonical="/case"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: '수행실적 | 에이스가드',
          description: '에이스가드의 경호·의전·보안 수행실적을 확인하세요.',
          publisher: {
            '@type': 'Organization',
            name: '에이스가드',
          },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: portfolios.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'CreativeWork',
                name: item.title,
                description: item.summary,
                ...(item.thumbnail_url ? { image: item.thumbnail_url } : {}),
                url: `https://www.aceguard.kr/case/${encodeURIComponent(item.slug)}`,
                author: {
                  '@type': 'Organization',
                  name: '에이스가드',
                },
              },
            })),
          },
        }}
      />
      <Navbar />

      {/* Header Section */}
      <div className="relative h-[400px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src={DEFAULT_PORTFOLIO_THUMBNAIL}
          alt="에이스가드 수행실적 아카이브 APEC 정상회의 의전경호 현장"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00050D] via-black/50 to-black/75" />
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-[#D4AF37] mb-6 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>메인으로</span>
          </Link>
          <span className="text-xs font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-2 block">
            PORTFOLIO · ARCHIVE
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">수행실적</h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl">
            국제정상회의부터 개인 신변보호, 기업 주주총회까지 에이스가드가 완수한 현장 기록입니다.
          </p>
        </div>
      </div>

      {/* Portfolio Content */}
      <div className="max-w-7xl mx-auto py-20 px-6 space-y-12">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-[#D4AF37]">
              ELITE TRACK RECORD
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Security Archives
            </h2>
            <p className="text-sm text-gray-400">
              에이스가드가 수행한 주요 경호·의전·보안 프로젝트 사례를 확인하세요.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="수행실적 제목, 장소, 의뢰처 검색"
              className="w-full pl-10 pr-4 py-2.5 rounded-none bg-[#0B0E14] border border-white/15 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-none text-xs font-bold cursor-pointer transition-colors ${
                activeCategory === cat
                  ? 'bg-[#D4AF37] text-black border border-[#D4AF37]'
                  : 'bg-[#0B0E14] text-gray-300 border border-white/15 hover:border-[#D4AF37]/60 hover:text-[#D4AF37]'
              }`}
            >
              {cat === '전체' ? '전체보기' : cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="animate-pulse space-y-4 p-4 rounded-none bg-[#0B0E14] border border-white/15"
              >
                <div
                  className="w-full aspect-square bg-[#111622] rounded-none"
                  style={{ aspectRatio: '1 / 1' }}
                />
                <div className="h-4 bg-[#111622] rounded-none w-20" />
                <div className="h-5 bg-[#111622] rounded-none w-3/4" />
                <div className="h-4 bg-[#111622] rounded-none w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center bg-[#0B0E14] rounded-none border border-white/15 px-6">
            <p className="text-gray-200 font-medium mb-2">포트폴리오를 불러올 수 없습니다.</p>
            <p className="text-sm text-gray-400">{error}</p>
          </div>
        ) : filteredPortfolio.length === 0 ? (
          <div className="py-20 text-center bg-[#0B0E14] rounded-none border border-white/15 px-6">
            <p className="text-gray-400 font-medium">조건에 맞는 수행실적이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group relative"
                >
                  <Link
                    to={`/case/${encodeURIComponent(item.slug)}`}
                    className="block h-full rounded-none overflow-hidden border border-white/15 bg-[#0B0E14] hover:border-[#D4AF37]/60 transition-all duration-300 shadow-xl"
                  >
                    <div
                      className="relative w-full aspect-square rounded-none overflow-hidden bg-[#111622]"
                      style={{ aspectRatio: '1 / 1' }}
                    >
                      <img
                        src={item.thumbnail_url || DEFAULT_PORTFOLIO_THUMBNAIL}
                        alt={`에이스가드 ${item.category ? `${item.category} ` : ''}수행실적 - ${
                          item.title || '대표 경호 현장'
                        }`}
                        className="w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/90 via-transparent to-black/20" />
                      <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-none font-bold text-xs tracking-wider uppercase transform translate-y-3 group-hover:translate-y-0 transition-transform shadow-lg">
                          자세히 보기
                        </div>
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      {item.category && (
                        <div>
                          <span className="inline-block px-2.5 py-1 bg-white/[0.03] border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37] rounded-none uppercase tracking-wider">
                            {item.category}
                          </span>
                        </div>
                      )}
                      <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                      <p className="text-xs text-gray-500 pt-2 border-t border-white/10 line-clamp-1">
                        {item.client_name ? `${item.client_name} · ` : ''}
                        {formatDisplayDate(item.created_at)}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Footer />
      <KakaoFloatingButton />
    </div>
  );
};

export default PortfolioPage;
