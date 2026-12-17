import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, HelpCircle, Phone } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';

interface FaqEntry {
  category: string;
  question: string;
  answer: string;
}

const R2_BASE = 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev';

const FAQ_ENTRIES: FaqEntry[] = [
  {
    category: '자격·신뢰',
    question: '주식회사 에이스가드는 정식 경찰청 허가를 받은 경호업체인가요?',
    answer:
      '네, 2017년 1월 19일 설립된 주식회사 에이스가드는 경찰청 경비업 허가 제 2088호를 보유한 정식 경호전문법인입니다. 영업배상책임공제 가입과 한국경비협회 회원 자격을 갖추고 있으며, 경비업법 기준 하에 적법하고 안전한 경호 서비스를 제공합니다.',
  },
  {
    category: '신변보호',
    question: '스토킹·데이트폭력 피해나 법정 동행 시 당일 긴급 신변보호가 가능한가요?',
    answer:
      '네, 가능합니다. 24시간 긴급상담 번호(010-2276-0258)로 연락 주시면 위협 상황과 이동 동선을 파악한 뒤 신속하게 전담 요원을 배정해 출동합니다. 전국교사노조 MOU 및 SBS·채널A 보도로 검증된 실전 경험을 바탕으로 출퇴근·법정 동행을 밀착 수행합니다.',
  },
  {
    category: '비용·견적',
    question: '경호 서비스 비용 기준과 견적 산정 방식이 궁금합니다.',
    answer:
      '개인 신변보호는 1일 30만 원부터, 행사·공연 및 기업 경호는 8시간 기준 1인 25만 원부터 안내하고 있습니다. 최종 견적은 ① 투입 인원 규모·경력 등급, ② 근무 시간·계약 기간, ③ 현장 난이도·위협 수준, ④ 지방 출장·특수 장비 등 4가지 기준을 반영해 투명하게 산정합니다.',
  },
  {
    category: '행사·기업보안',
    question: '대규모 콘서트, 전시·박람회, 주주총회 경호 시 인력은 어떻게 배치되나요?',
    answer:
      '임무 투입 전 현장 지휘관이 직접 사전 현장 답사를 진행하여 출입구·VIP 동선·사각지대를 분석한 뒤 맞춤형 경호 계획을 수립합니다. 선제적 예방 6대 원칙과 지휘관 책임 통제제에 따라 구역별 팀장과 용인대 경호학과·특수전 출신 정예 요원을 체계적으로 배치합니다.',
  },
  {
    category: '비밀보장',
    question: '개인 신변보호나 기업 보안 의뢰 시 비밀 유지가 보장되나요?',
    answer:
      '에이스가드의 핵심 브랜드 철학 중 하나는 철저한 비밀유지(NDA)입니다. 의뢰인의 신원, 가족 정보, 이동 동선, 기업 주주총회·분쟁 관련 내부 사안은 계약 단계부터 종료 후까지 일절 외부에 공개되지 않습니다.',
  },
  {
    category: '인력·교육',
    question: '투입되는 경호 요원의 전문성과 현장 안전사고 대비는 어떻게 관리하나요?',
    answer:
      '모든 요원은 경비업법상 법정 의무 교육을 100% 이수하며, 근접 방호·위기 제압 실전 훈련과 심폐소생술(CPR)·민원 최소화 소통 교육을 정기 수료합니다. 25년 경력 이현석 대표이사 및 베테랑 임원·팀장급 지휘진이 현장을 직접 통제합니다.',
  },
];

const FaqPage = () => {
  const [activeCategory, setActiveCategory] = useState('전체');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = useMemo(
    () => ['전체', ...Array.from(new Set(FAQ_ENTRIES.map((item) => item.category)))],
    []
  );

  const filteredFaqs = useMemo(() => {
    if (activeCategory === '전체') return FAQ_ENTRIES;
    return FAQ_ENTRIES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ENTRIES.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO
        title="자주 묻는 질문 (FAQ) | 주식회사 에이스가드"
        description="경찰청 허가 제 2088호, 신변보호 긴급 출동, 비용 기준(1일 30만 원~/8시간 25만 원~), 비밀유지(NDA), 정예 요원 선발 기준 등 자주 묻는 질문 6문항."
        canonical="/faq"
        jsonLd={faqJsonLd}
      />
      <Navbar />

      {/* Header */}
      <div className="relative h-[360px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src={`${R2_BASE}/05-03-에이스가드-MBN-Y-포럼-VIP경호.png`}
          alt="에이스가드 자주 묻는 질문(FAQ) MBN Y 포럼 VIP 의전경호 현장"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00050D] via-black/50 to-black/75" />
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-gold mb-5 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>메인으로</span>
          </Link>
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase mb-2 block">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">자주 묻는 질문 (FAQ)</h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl">
            경호 의뢰 전 가장 많이 문의하시는 인허가·절차·비용·비밀유지 기준을 정리했습니다.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto py-20 px-6 space-y-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(0);
              }}
              className={`px-4 py-2 rounded-none text-xs font-bold transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gold text-black border border-gold'
                  : 'bg-[#0B0E14] text-gray-300 border border-white/15 hover:border-gold/60 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-none border transition-colors ${
                  isOpen
                    ? 'bg-white/[0.03] border-gold/45'
                    : 'bg-[#0B0E14] border-white/15 hover:border-white/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-gold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h2 className="text-base md:text-lg font-bold text-white">{item.question}</h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-gold' : 'text-gray-400'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-3 text-sm text-gray-300 leading-relaxed border-t border-white/10">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Help Box */}
        <div className="p-8 rounded-none bg-[#0B0E14] border border-gold/35 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-gold text-xs font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>추가 상담이 필요하신가요?</span>
            </div>
            <h3 className="text-xl font-bold text-white">24시간 경호 상담 및 긴급 출동</h3>
            <p className="text-sm text-gray-400">
              대표전화 02-3018-9400 | 긴급상담 010-2276-0258
            </p>
          </div>
          <a
            href="tel:010-2276-0258"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-gold text-black text-xs font-bold hover:bg-gold-light transition-colors shrink-0 self-start md:self-auto"
          >
            <Phone className="w-4 h-4" />
            <span>전화 상담하기</span>
          </a>
        </div>
      </main>

      <KakaoFloatingButton />
      <Footer />
    </div>
  );
};

export default FaqPage;
