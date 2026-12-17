import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import RichContent from './RichContent';
import KakaoFloatingButton from './KakaoFloatingButton';
import {
  ArrowLeft,
  Calendar,
  User,
  Tag,
  Share2,
  MapPin,
  Clock,
  Users,
} from 'lucide-react';
import { fetchPortfolioBySlug } from '../lib/api';
import { SAMPLE_PORTFOLIOS } from '../data/sampleContent';
import {
  PortfolioItem,
  formatDisplayDate,
  parseGalleryList,
  toIsoDateTime,
} from '../types/content';

const PortfolioDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError('잘못된 포트폴리오 경로입니다.');
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchPortfolioBySlug(slug)
      .then((data) => {
        if (!cancelled) {
          setItem(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const fallback = SAMPLE_PORTFOLIOS.find((sample) => sample.slug === slug);
          if (fallback) {
            setItem(fallback);
          } else {
            setError(err instanceof Error ? err.message : '포트폴리오를 찾을 수 없습니다.');
          }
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
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#00050D] font-sans text-white">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 pt-32 pb-24 animate-pulse space-y-6">
          <div className="h-5 bg-[#111622] rounded-none w-24" />
          <div className="h-12 bg-[#111622] rounded-none w-3/4" />
          <div className="aspect-[16/9] bg-[#0B0E14] border border-white/15 rounded-none" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen bg-[#00050D] font-sans text-white flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-20">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-white">수행실적을 찾을 수 없습니다.</h1>
            <p className="text-sm text-gray-400">{error}</p>
            <Link
              to="/case"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#D4AF37] text-black font-bold text-sm hover:brightness-110 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              목록으로 돌아가기
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const galleryImages = parseGalleryList(item.gallery_urls);
  const displayImages =
    galleryImages.length > 0
      ? galleryImages
      : item.thumbnail_url
        ? [item.thumbnail_url]
        : [];
  const canonicalPath = `/case/${encodeURIComponent(item.slug)}`;

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO
        title={`${item.title} | 주식회사 에이스가드`}
        description={item.summary}
        ogType="article"
        ogImage={item.thumbnail_url || undefined}
        canonical={canonicalPath}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: item.title,
          description: item.summary,
          ...(displayImages.length > 0 ? { image: displayImages } : {}),
          datePublished: toIsoDateTime(item.created_at),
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
        }}
      />
      <Navbar />

      <main className="pt-32 pb-28">
        <article className="max-w-4xl mx-auto px-6">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate('/case')}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF37] mb-10 transition-colors group cursor-pointer text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>목록으로</span>
          </button>

          {/* Header */}
          <header className="space-y-6 mb-12">
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-white/[0.03] border border-[#D4AF37]/30 text-[11px] font-bold text-[#D4AF37] rounded-none uppercase tracking-wider">
                {item.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              {item.title}
            </h1>

            {/* Project Overview Box */}
            <div className="p-6 rounded-none bg-[#0B0E14] border border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {item.client_name && (
                <div className="flex items-center gap-2.5 text-sm text-gray-300">
                  <User className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-gray-400">Client:</span>
                  <span className="text-white">{item.client_name}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5 text-sm text-gray-300">
                <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="font-medium text-gray-400">Date:</span>
                <time dateTime={toIsoDateTime(item.created_at)} className="text-white">
                  {formatDisplayDate(item.created_at)}
                </time>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-300">
                <Tag className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="font-medium text-gray-400">Category:</span>
                <span className="text-white">{item.category}</span>
              </div>
              {item.location && (
                <div className="flex items-center gap-2.5 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-gray-400">Location:</span>
                  <span className="text-white">{item.location}</span>
                </div>
              )}
              {item.service_period && (
                <div className="flex items-center gap-2.5 text-sm text-gray-300">
                  <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-gray-400">Period:</span>
                  <span className="text-white">{item.service_period}</span>
                </div>
              )}
              {item.personnel_count && (
                <div className="flex items-center gap-2.5 text-sm text-gray-300">
                  <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-medium text-gray-400">Scale:</span>
                  <span className="text-white">{item.personnel_count}</span>
                </div>
              )}
            </div>
          </header>

          {/* Content Description */}
          <section className="mb-20 space-y-8">
            <div className="p-6 rounded-none bg-white/[0.03] border border-white/15 border-l-4 border-l-[#D4AF37]">
              <p className="text-lg md:text-xl text-[#E5E7EB] font-medium leading-relaxed">
                {item.summary}
              </p>
            </div>
            <RichContent
              content={item.content}
              fallbackAlt={`에이스가드 ${item.category ? `${item.category} ` : ''}수행실적 - ${
                item.title || '경호 현장'
              } 상세 이미지`}
            />
          </section>

          {/* Images Grid */}
          {displayImages.length > 0 && (
            <section className="space-y-10">
              {displayImages.map((img, idx) => (
                <motion.figure
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-none overflow-hidden shadow-2xl bg-[#0B0E14] border border-white/15"
                >
                  <img
                    src={img}
                    alt={`에이스가드 ${item.category ? `${item.category} ` : ''}수행실적 - ${
                      item.title || '경호 현장'
                    } 현장 사진 ${idx + 1}`}
                    className="w-full h-auto block"
                  />
                </motion.figure>
              ))}
            </section>
          )}

          {/* Bottom Actions */}
          <footer className="mt-20 pt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/case')}
              className="px-7 py-3 bg-white/[0.03] border border-white/20 text-white rounded-none font-bold hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center gap-2 text-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              목록으로
            </button>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="px-5 py-3 bg-[#0B0E14] border border-white/20 rounded-none hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center gap-2 text-sm font-medium text-gray-300 cursor-pointer"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
                {copied ? '링크 복사됨' : '공유'}
              </button>
              <Link
                to="/about"
                className="px-7 py-3 bg-[#D4AF37] text-black rounded-none font-bold hover:brightness-110 transition-all text-center text-sm"
              >
                에이스가드 소개 보기
              </Link>
            </div>
          </footer>
        </article>
      </main>

      <Footer />
      <KakaoFloatingButton />
    </div>
  );
};

export default PortfolioDetailPage;
