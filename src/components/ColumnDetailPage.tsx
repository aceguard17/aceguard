import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { ArrowLeft, Calendar, ChevronDown, Share2, User } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import RichContent from './RichContent';
import KakaoFloatingButton from './KakaoFloatingButton';
import { fetchColumnBySlug } from '../lib/api';
import { SAMPLE_GUIDES } from '../data/sampleContent';
import {
  ColumnItem,
  formatDisplayDate,
  parseFaqList,
  toIsoDateTime,
} from '../types/content';

const ColumnDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [column, setColumn] = useState<ColumnItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError('잘못된 칼럼 경로입니다.');
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchColumnBySlug(slug)
      .then((item) => {
        if (!cancelled) {
          setColumn(item);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const fallback = SAMPLE_GUIDES.find((sample) => sample.slug === slug);
          if (fallback) {
            setColumn(fallback);
          } else {
            setError(err instanceof Error ? err.message : '칼럼을 찾을 수 없습니다.');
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
          <div className="space-y-3">
            <div className="h-4 bg-[#111622] rounded-none w-full" />
            <div className="h-4 bg-[#111622] rounded-none w-5/6" />
            <div className="h-4 bg-[#111622] rounded-none w-4/5" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !column) {
    return (
      <div className="min-h-screen bg-[#00050D] font-sans text-white flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-20">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-white">가이드 칼럼을 찾을 수 없습니다.</h1>
            <p className="text-sm text-gray-400">{error}</p>
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-black rounded-none text-sm font-bold hover:brightness-110 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              가이드 목록으로 돌아가기
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const faqs = parseFaqList(column.faq_json);
  const canonicalPath = `/guide/${encodeURIComponent(column.slug)}`;
  const canonicalUrl = `https://www.aceguard.kr${canonicalPath}`;
  const seoTitle = column.meta_title?.trim() || column.title;
  const seoDescription = column.meta_description?.trim() || column.excerpt;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: column.title,
    description: seoDescription,
    ...(column.tags ? { keywords: column.tags } : {}),
    ...(column.image_url ? { image: [column.image_url] } : {}),
    datePublished: toIsoDateTime(column.created_at),
    dateModified: toIsoDateTime(column.updated_at || column.created_at),
    author: {
      '@type': 'Organization',
      name: column.author || '에이스가드',
    },
    publisher: {
      '@type': 'Organization',
      name: '에이스가드',
      logo: {
        '@type': 'ImageObject',
        url: 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const jsonLdList = faqSchema ? [articleSchema, faqSchema] : [articleSchema];

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={column.tags || undefined}
        ogType="article"
        ogImage={column.image_url || undefined}
        canonical={canonicalPath}
        jsonLd={jsonLdList}
      />
      <Navbar />

      <main className="pt-32 pb-28">
        <article className="max-w-4xl mx-auto px-6">
          <button
            type="button"
            onClick={() => navigate('/guide')}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF37] mb-10 transition-colors group cursor-pointer text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>목록으로</span>
          </button>

          <header className="space-y-6 mb-12">
            <div>
              <span className="px-3 py-1 bg-white/[0.03] border border-[#D4AF37]/30 text-[11px] font-bold text-[#D4AF37] rounded-none uppercase tracking-wider">
                {column.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
              {column.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">{column.excerpt}</p>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#D4AF37]" />
                <span>{column.author || '에이스가드'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <time dateTime={toIsoDateTime(column.created_at)}>
                  {formatDisplayDate(column.created_at)}
                </time>
              </div>
            </div>
          </header>

          {column.image_url && (
            <figure className="rounded-none overflow-hidden shadow-2xl bg-[#0B0E14] border border-white/15 mb-14">
              <img
                src={column.image_url}
                alt={`에이스가드 ${column.category ? `${column.category} ` : ''}경호·보안 가이드 - ${
                  column.title || '경호 현장'
                }`}
                className="w-full h-auto max-h-[540px] object-cover block"
              />
            </figure>
          )}

          <section aria-label="칼럼 본문" className="mb-20">
            <RichContent
              content={column.content}
              fallbackAlt={`에이스가드 ${column.category ? `${column.category} ` : ''}가이드 - ${
                column.title || '경호·보안 가이드'
              } 본문 이미지`}
            />
          </section>

          {faqs.length > 0 && (
            <section
              aria-label="자주 묻는 질문"
              className="mt-16 pt-12 border-t border-white/10 space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  AEO · FAQ
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  자주 묻는 질문
                </h2>
              </div>

              <Accordion.Root type="multiple" className="space-y-3">
                {faqs.map((faq, idx) => (
                  <Accordion.Item
                    key={idx}
                    value={`faq-${idx}`}
                    className="border border-white/15 rounded-none overflow-hidden bg-[#0B0E14] data-[state=open]:border-[#D4AF37]/45 transition-colors"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-white hover:bg-white/[0.03] transition-colors group cursor-pointer">
                        <span className="pr-4">
                          <span className="text-[#D4AF37] mr-1.5">Q.</span>
                          {faq.question}
                        </span>
                        <ChevronDown className="w-5 h-5 shrink-0 text-[#D4AF37] transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="px-6 pb-5 pt-3 text-sm md:text-base text-[#E5E7EB] leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </section>
          )}

          <footer className="mt-20 pt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/guide')}
              className="px-7 py-3 bg-white/[0.03] border border-white/20 text-white rounded-none font-bold hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center gap-2 text-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              목록으로
            </button>
            <div className="flex flex-wrap items-center gap-3">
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

export default ColumnDetailPage;
