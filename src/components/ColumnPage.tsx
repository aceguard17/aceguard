import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Search, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';
import { fetchColumns } from '../lib/api';
import { SAMPLE_GUIDES } from '../data/sampleContent';
import { ColumnItem, formatDisplayDate, toIsoDateTime } from '../types/content';

const DEFAULT_COLUMN_IMAGE =
  'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg';

const ColumnPage = () => {
  const [columns, setColumns] = useState<ColumnItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('전체보기');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchColumns()
      .then((items) => {
        if (!cancelled) {
          setColumns(items.length > 0 ? items : SAMPLE_GUIDES);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setColumns(SAMPLE_GUIDES);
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
    const unique = Array.from(new Set(columns.map((col) => col.category).filter(Boolean)));
    return ['전체보기', ...unique];
  }, [columns]);

  const filteredColumns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return columns.filter((col) => {
      const matchesCategory = activeCategory === '전체보기' || col.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        col.title.toLowerCase().includes(q) ||
        col.excerpt.toLowerCase().includes(q) ||
        (col.tags ?? '').toLowerCase().includes(q)
      );
    });
  }, [columns, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO
        title="경호·보안 가이드 | 주식회사 에이스가드"
        description="스토킹 민간경호 신청 절차, 법정동행, 행사·주주총회 안전관리 등 에이스가드의 실무 경호·보안 가이드를 확인하세요."
        canonical="/guide"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: '경호·보안 가이드 | 에이스가드',
          description: '에이스가드의 경호·보안 실무 인사이트와 가이드를 공유합니다.',
          publisher: {
            '@type': 'Organization',
            name: '에이스가드',
            logo: {
              '@type': 'ImageObject',
              url: 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png',
            },
          },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: columns.map((col, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'BlogPosting',
                headline: col.title,
                description: col.excerpt,
                ...(col.image_url ? { image: col.image_url } : {}),
                url: `https://www.aceguard.kr/guide/${encodeURIComponent(col.slug)}`,
                author: {
                  '@type': 'Organization',
                  name: col.author || '에이스가드',
                },
                datePublished: toIsoDateTime(col.created_at),
              },
            })),
          },
        }}
      />
      <Navbar />

      {/* Header Section */}
      <div className="relative h-[400px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src="https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png"
          alt="에이스가드 경호·보안 가이드 MBN Y 포럼 VIP 의전경호 현장"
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
            SECURITY GUIDE · COLUMN
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">경호·보안 가이드</h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl">
            VIP 신변보호, 행사·공연 경호, 기업 의전 실무 기준을 에이스가드의 전문 시선으로 전합니다.
          </p>
        </div>
      </div>

      {/* Column Content */}
      <div className="max-w-7xl mx-auto py-20 px-6 space-y-12">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-[#D4AF37]">
              EXPERT INSIGHTS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Security Insights
            </h2>
            <p className="text-sm text-gray-400">
              VIP 신변보호, 행사·공연 경호, 기업 의전을 위한 에이스가드의 실무 인사이트.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="가이드 제목, 키워드 검색"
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
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="animate-pulse space-y-4 p-4 rounded-none bg-[#0B0E14] border border-white/15"
              >
                <div className="aspect-[16/10] bg-[#111622] rounded-none" />
                <div className="h-4 bg-[#111622] rounded-none w-1/3" />
                <div className="h-6 bg-[#111622] rounded-none w-3/4" />
                <div className="h-4 bg-[#111622] rounded-none w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center bg-[#0B0E14] rounded-none border border-white/15 px-6">
            <p className="text-gray-200 font-medium mb-2">칼럼 목록을 불러올 수 없습니다.</p>
            <p className="text-sm text-gray-400">{error}</p>
          </div>
        ) : filteredColumns.length === 0 ? (
          <div className="py-20 text-center bg-[#0B0E14] rounded-none border border-white/15 px-6">
            <p className="text-gray-400 font-medium">조건에 맞는 가이드 칼럼이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {filteredColumns.map((column, i) => (
              <motion.article
                key={column.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group"
              >
                <Link
                  to={`/guide/${encodeURIComponent(column.slug)}`}
                  className="block h-full rounded-none border border-white/15 bg-[#0B0E14] hover:border-[#D4AF37]/60 overflow-hidden transition-all duration-300 shadow-xl"
                >
                  <header>
                    <div className="aspect-[16/10] bg-[#111622] rounded-none overflow-hidden relative">
                      <img
                        src={column.image_url || DEFAULT_COLUMN_IMAGE}
                        alt={`에이스가드 ${column.category ? `${column.category} ` : ''}가이드 - ${
                          column.title || '경호·보안 가이드'
                        }`}
                        className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/85 via-transparent to-black/20" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37] rounded-none uppercase tracking-wider">
                          {column.category}
                        </span>
                      </div>
                    </div>
                  </header>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
                      <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {column.author || '에이스가드'}
                      </span>
                      <time
                        className="flex items-center gap-1.5"
                        dateTime={toIsoDateTime(column.created_at)}
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {formatDisplayDate(column.created_at)}
                      </time>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                      {column.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                      {column.excerpt}
                    </p>
                    <div className="pt-2 border-t border-white/10 flex items-center text-xs font-bold text-[#D4AF37] gap-1.5">
                      <span>자세히 보기</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <Footer />
      <KakaoFloatingButton />
    </div>
  );
};

export default ColumnPage;
