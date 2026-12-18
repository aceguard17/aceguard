import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Handshake,
  Lock,
  Newspaper,
  Shield,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';

export type AboutSectionKey =
  | 'overview'
  | 'greeting'
  | 'brand-philosophy'
  | 'certifications'
  | 'media-mou'
  | 'history';

interface CoreFactItem {
  label: string;
  value: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface CertificationItem {
  badge: string;
  title: string;
  issuer: string;
  referenceNo: string;
  dateLabel: string;
  description: string;
  imageUrl?: string;
}

interface MediaMouItem {
  date: string;
  category: '언론보도' | '업무협약(MOU)' | '표창·수상';
  source: string;
  title: string;
  summary: string;
}

interface HistoryItem {
  year: string;
  highlight: string;
  items: string[];
}

const R2_BASE = 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev';

const ABOUT_SUB_NAV: { key: AboutSectionKey; label: string; path: string }[] = [
  { key: 'overview', label: '회사 개요', path: '/about' },
  { key: 'greeting', label: '대표 인사말', path: '/about/greeting' },
  { key: 'brand-philosophy', label: '브랜드 철학', path: '/about/brand-philosophy' },
  { key: 'certifications', label: '경찰청 허가 및 인증', path: '/about/certifications' },
  { key: 'media-mou', label: '언론보도 · 협약 · 수상', path: '/about/media-mou' },
  { key: 'history', label: '회사 연혁', path: '/about/history' },
];

const ABOUT_META: Record<
  AboutSectionKey,
  { title: string; subtitle: string; canonical: string }
> = {
  overview: {
    title: '회사 개요 | 주식회사 에이스가드',
    subtitle:
      '2017년 1월 19일 설립, 경찰청 허가 제 2088호 경호전문법인 주식회사 에이스가드의 조직과 신뢰 기반을 소개합니다.',
    canonical: '/about',
  },
  greeting: {
    title: '대표 인사말 | 주식회사 에이스가드',
    subtitle:
      '현장 경력 25년 이현석 대표이사가 전하는 에이스가드의 보안 철학과 고객에 대한 약속입니다.',
    canonical: '/about/greeting',
  },
  'brand-philosophy': {
    title: '브랜드 철학 | 주식회사 에이스가드',
    subtitle:
      '용(龍)과 방패(Guardians of Your Security)에 담긴 의미, 그리고 선제적 예방·민원 최소화·비밀유지(NDA) 3대 원칙.',
    canonical: '/about/brand-philosophy',
  },
  certifications: {
    title: '경찰청 허가 및 인증 | 주식회사 에이스가드',
    subtitle:
      '경찰청 경비업 허가증(제 2088호), 영업배상책임공제, 한국경비협회 경기지방협회장 임명장 및 국회 표창장을 확인하세요.',
    canonical: '/about/certifications',
  },
  'media-mou': {
    title: '언론보도 및 협약·수상 | 주식회사 에이스가드',
    subtitle:
      'SBS·채널A 보도, 전국교사노조·경찰전직지원 경기센터 MOU, 국회 행정안전위원장 표창 등 공식 대외 활동 기록.',
    canonical: '/about/media-mou',
  },
  history: {
    title: '회사 연혁 | 주식회사 에이스가드',
    subtitle:
      '2017년 법인 설립부터 평창동계올림픽, BTS 콘서트, 2025 APEC 정상회의, 2026 삼성·LG·한진칼 수행까지 이어진 연혁입니다.',
    canonical: '/about/history',
  },
};

const CORE_TRUST_FACTS: CoreFactItem[] = [
  {
    label: 'ESTABLISHED',
    value: '2017.01.19 설립 법인',
    description: '주식회사 에이스가드 · 경찰청 허가 제 2088호 정식 경호전문법인',
    icon: ShieldCheck,
  },
  {
    label: 'DUAL DIVISION',
    value: '경호사업부 · 전시보안사업부',
    description: 'VIP 수행·행사 경호와 전시·컨벤션 보안을 분리한 이원화 전문 조직',
    icon: Building2,
  },
  {
    label: 'LIABILITY COVERED',
    value: '영업배상책임공제 가입',
    description: '현장 안전사고 및 배상 책임에 대비한 공식 공제 보증 체계 확보',
    icon: FileCheck2,
  },
  {
    label: 'COMMAND & ELITE',
    value: '25년 경력 대표 총괄 · 정예 요원',
    description: '용인대 경호학과·특수전 출신 정예 요원 및 전국 24시간 긴급 출동',
    icon: Users,
  },
];

const COMPANY_DIVISIONS = [
  {
    name: '경호사업부',
    eng: 'SECURITY & VIP PROTECTION',
    desc: 'VIP 수행경호, 개인 신변보호(스토킹·법정동행), 대규모 콘서트·스포츠 행사, 기업 주주총회 및 국제정상회의 의전 경호를 전담합니다.',
  },
  {
    name: '전시보안사업부',
    eng: 'EXHIBITION & CONVENTION',
    desc: '송도컨벤시아·코엑스 등 대형 전시장과 국제 박람회, 브랜드 팝업스토어의 출입 통제, 고가 전시물 보호 및 관람객 안전 동선을 전담합니다.',
  },
];

const GREETING_PARAGRAPHS = [
  '안녕하십니까. 주식회사 에이스가드 대표이사 이현석입니다.',
  '지난 25년간 국가 주요 국제행사, 대기업 주주총회, 대형 공연장, 그리고 절박한 위기에 놓인 개인의 곁까지 수많은 현장을 직접 지휘하며 확신하게 된 원칙이 있습니다. 최고의 경호는 사건이 발생하지 않도록 만드는 것입니다.',
  '주식회사 에이스가드는 2017년 1월 19일 설립 이래 경찰청 허가 제 2088호 정식 경호전문법인으로서 경비업법과 윤리 원칙을 철저히 준수해 왔습니다. 경호사업부와 전시보안사업부로 특화된 전문 조직과 용인대 경호학과 및 특수전 출신 정예 요원들을 중심으로, 단순한 물리적 통제를 넘어 의뢰인의 품격과 브랜드 가치까지 보호하는 하이엔드 프로토콜을 지향합니다.',
  '고객이 맡겨주신 생명과 안전, 그리고 기밀에 대한 무게를 한시도 잊지 않겠습니다. 어떠한 현장에서도 흔들리지 않는 가장 든든한 방패가 되어 드리겠습니다.',
];

const PHILOSOPHY_PRINCIPLES = [
  {
    code: '01',
    icon: Shield,
    title: '선제적 예방 (Proactive Prevention)',
    desc: '사전 현장 답사와 취약 지점 분석을 통해 위험 요소를 발현 이전에 원천 차단합니다. 사고가 발생하지 않는 무결점 현장을 만드는 것이 최우선 목표입니다.',
  },
  {
    code: '02',
    icon: Users,
    title: '민원 최소화 (Minimal Friction)',
    desc: '불필요한 위압감이나 고압적 통제를 지양합니다. 정중하고 절제된 프로토콜로 관람객·주주·VIP 모두의 편의를 존중하며 마찰 없는 안전을 구현합니다.',
  },
  {
    code: '03',
    icon: Lock,
    title: '철저한 비밀유지 (Strict NDA)',
    desc: '의뢰인의 신원, 이동 동선, 개인 사생활 및 기업 내부 기밀은 계약 단계부터 종료 이후까지 완벽히 비공개로 보호합니다.',
  },
];

const CERTIFICATIONS_AND_LICENSES: CertificationItem[] = [
  {
    badge: 'OFFICIAL LICENSE',
    title: '경찰청 경비업 허가증',
    issuer: '대한민국 경찰청',
    referenceNo: '허가 제 2088호',
    dateLabel: '정식 인가 법인',
    description:
      '신변보호업·시설경비업 등 경비업법상 인력·자본·시설 요건을 모두 충족한 정식 경호전문법인 허가증입니다.',
  },
  {
    badge: 'OFFICIAL REGISTRATION',
    title: '법인 사업자등록증',
    issuer: '대한민국 국세청',
    referenceNo: '684-81-00576',
    dateLabel: '2017년 1월 19일',
    description:
      '주식회사 에이스가드(대표이사 이현석)의 정식 법인 사업자등록증입니다.',
    imageUrl: `${R2_BASE}/aceguard_business_registration.webp`,
  },
  {
    badge: 'BUSINESS REPORT',
    title: '영업신고증',
    issuer: '관할 행정청',
    referenceNo: '정식 영업신고 완료',
    dateLabel: '공식 인가',
    description:
      '관련 법령 기준에 따라 적법하게 신고·수리된 공식 영업신고증입니다.',
    imageUrl: `${R2_BASE}/aceguard_business_report_certificate.webp`,
  },
  {
    badge: 'INSURANCE GUARANTEE',
    title: '영업배상책임 공제증권',
    issuer: '한국경비협회 공제사업단',
    referenceNo: '공제 가입 완료',
    dateLabel: '현장 배상 보증',
    description:
      '경호·경비 수행 중 발생할 수 있는 제3자 신체·재물 손해에 대비해 영업배상책임공제에 가입되어 있습니다.',
    imageUrl: `${R2_BASE}/aceguard_deduction_certificate.webp`,
  },
  {
    badge: 'DIRECT PRODUCTION · SECURITY',
    title: '직접생산확인증명서 (시설물경비)',
    issuer: '중소기업유통센터',
    referenceNo: '시설물경비서비스',
    dateLabel: '공공조달 인증',
    description:
      '시설물경비서비스 분야의 직접생산 수행 역량과 인력·장비 기준을 충족한 공식 증명서입니다.',
    imageUrl: `${R2_BASE}/aceguard_direct_production_security.webp`,
  },
  {
    badge: 'DIRECT PRODUCTION · SANITATION',
    title: '직접생산확인증명서 (위생관리)',
    issuer: '중소기업유통센터',
    referenceNo: '건물위생관리서비스',
    dateLabel: '공공조달 인증',
    description:
      '건물 및 시설 위생관리서비스 분야의 직접생산 자격을 인증받은 공식 증명서입니다.',
    imageUrl: `${R2_BASE}/aceguard_direct_production_cleaning.webp`,
  },
  {
    badge: 'EXECUTIVE TRAINING',
    title: '경비업 책임자 교육 수료증',
    issuer: '경비업 법정 교육기관',
    referenceNo: '책임자 교육 수료',
    dateLabel: '법정 이수 완료',
    description:
      '경비업법 기준에 따른 책임자 전문 직무·현장 통제 교육 과정을 이수한 공식 수료증입니다.',
    imageUrl: `${R2_BASE}/aceguard_manager_training_certificate.webp`,
  },
  {
    badge: 'ASSOCIATION & APPOINTMENT',
    title: '한국경비협회 경기지방협회 임명장',
    issuer: '사단법인 한국경비협회',
    referenceNo: '경기지방협회 임명',
    dateLabel: '2025년 4월 3일',
    description:
      '사단법인 한국경비협회 정회원 자격과 함께 이현석 대표이사가 경기지방협회장으로 공식 임명되었습니다.',
    imageUrl: `${R2_BASE}/aceguard_security_assoc_appointment.webp`,
  },
  {
    badge: 'NATIONAL ASSEMBLY AWARD',
    title: '국회 행정안전위원장 표창장',
    issuer: '대한민국 국회 행정안전위원회',
    referenceNo: '위원장 표창',
    dateLabel: '2023년 11월 22일',
    description:
      '투철한 사명감으로 건전한 민간경비 발전과 국민 안전 수호에 기여한 공로를 인정받아 2023년 11월 22일 국회 행정안전위원장 표창을 수상했습니다.',
  },
];

const MEDIA_AND_MOU_ITEMS: MediaMouItem[] = [
  {
    date: '언론 보도',
    category: '언론보도',
    source: 'SBS · 채널A',
    title: '스토킹 피해자 민간경호 현장 및 신변보호 실태 인터뷰 보도',
    summary:
      '스토킹·보복 범죄 위협에 노출된 피해자를 보호하는 민간경호의 역할과 법정 동행·안심 귀가 실무에 대해 SBS·채널A 뉴스 인터뷰로 보도되었습니다.',
  },
  {
    date: '2022 ~ 지속 협력',
    category: '업무협약(MOU)',
    source: '전국교사노동조합연맹 및 산하 노조',
    title: '교권침해 피해 교원 긴급 신변보호 업무협약(MOU) 체결',
    summary:
      '2022년 서울교사노조 협약을 시작으로 전국교사노동조합연맹 및 산하 노조와 연계해 교권침해·위협 피해 교원을 위한 긴급 신변보호 지원 체계를 구축했습니다.',
  },
  {
    date: '공공·전직 협력',
    category: '업무협약(MOU)',
    source: '경찰전직지원 경기센터',
    title: '퇴직 경찰 전문 인력 연계 및 민간보안 역량 강화 MOU 체결',
    summary:
      '경찰전직지원 경기센터와의 협약을 통해 현장 경험이 풍부한 전직 경찰·보안 전문 인력과 협력하여 치안 보조 및 민간경호 수준을 한층 높였습니다.',
  },
  {
    date: '2023.11.22',
    category: '표창·수상',
    source: '국회 행정안전위원회',
    title: '국회 행정안전위원장 표창장 수상',
    summary:
      '민간경비 산업의 건전한 발전과 사회적 약자 보호·대규모 현장 안전 관리에 기여한 공로로 국회 행정안전위원장 표창을 수여받았습니다.',
  },
];

const COMPANY_HISTORY: HistoryItem[] = [
  {
    year: '2026',
    highlight: '글로벌 기업 컨퍼런스 · 주요 상장사 정기주주총회',
    items: [
      '삼성 Global Investors Conference 보안 및 VIP 의전 수행',
      'LG전자·한진칼 정기주주총회 VIP 의전 및 회의장 질서 유지 수행',
    ],
  },
  {
    year: '2025',
    highlight: '2025 APEC 정상회의 보안 · 한국경비협회 경기지방협회장 임명',
    items: [
      '2025 APEC 정상회의 본행사 및 고위관리회의(SOM1·SOM2·SOM3, 인천 송도컨벤시아 등) 보안 수행',
      '한국경비협회 경기지방협회장 임명 (2025.04.03)',
      '가수 송가인 전국투어 팬미팅, 혼다 코리아 신차 런칭쇼 경호',
    ],
  },
  {
    year: '2024',
    highlight: '글로벌 하이엔드 브랜드 · 포럼 보안 총괄',
    items: [
      '프라다(PRADA) 111주년 기념 익스클루시브 파티 VIP 보안',
      'SK 인촌포럼 및 MBN Y 포럼 주요 인사 의전 경호',
      '파리올림픽 양궁팀 금메달 축하 만찬 · 한국영화평론가협회상 시상식',
    ],
  },
  {
    year: '2023',
    highlight: '국회 행정안전위원장 표창 · 글로벌 아티스트 의전',
    items: [
      '국회 행정안전위원장 표창장 수상 (2023.11.22)',
      '걸그룹 에스파(aespa) 공항 의전 경호 및 팬텀싱어4 전국투어 콘서트',
      '로보월드(ROBOWORLD) 전시 보안 · 삼성 갤럭시 언팩 서울 세이프티',
    ],
  },
  {
    year: '2022',
    highlight: 'BTS 잠실 주경기장 · 서울교사노조 긴급경호 MOU',
    items: [
      'BTS 잠실 주경기장 콘서트 VIP 안전팀장 수행',
      '서울교사노조 교권침해 피해 교원 긴급경호 업무협약(MOU) 체결',
      '지스타(G-STAR) 메인 부스 안전 관리 및 넷플릭스 촬영 현장 보안',
    ],
  },
  {
    year: '2018',
    highlight: '평창 동계올림픽 국가 단위 행사 보안',
    items: [
      '평창 동계올림픽 전 구역 보안 및 프레스센터 안전 질서 유지',
      '국제올림픽위원회(IOC) 위원 및 해외 귀빈 의전 수행',
    ],
  },
  {
    year: '2017',
    highlight: '주식회사 에이스가드 법인 설립',
    items: [
      '2017년 1월 19일 주식회사 에이스가드 설립 및 경찰청 경비업 허가(제 2088호) 기반 출범',
    ],
  },
];

const AboutPage = ({ section = 'overview' }: { section?: AboutSectionKey }) => {
  const meta = ABOUT_META[section];

  useEffect(() => {
    if (section === 'overview') return;
    const target = document.getElementById(`about-${section}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [section]);

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      <SEO title={meta.title} description={meta.subtitle} canonical={meta.canonical} />
      <Navbar />

      {/* Header Section */}
      <div className="relative h-[420px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src={`${R2_BASE}/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png`}
          alt="에이스가드 회사소개 APEC 국제정상회의 의전경호 현장"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70" />
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-gold mb-5 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>메인으로</span>
          </Link>
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase mb-3 block">
            ABOUT ACE GUARD
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {meta.title.split(' | ')[0]}
          </h1>
          <p className="text-sm md:text-base text-gray-300 max-w-3xl leading-relaxed">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Subpage Navigation Tabs */}
      <div className="bg-black border-y border-white/10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 py-4">
          {ABOUT_SUB_NAV.map((tab) => {
            const active = tab.key === section;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`px-4 py-2 rounded-none text-xs font-bold transition-colors ${
                  active
                    ? 'bg-gold text-black border border-gold'
                    : 'bg-[#0B0E14] text-gray-300 border border-white/15 hover:border-gold/60 hover:text-gold'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 상단 핵심 팩트 요약 바 */}
      <section className="bg-neutral-950 border-b border-white/10 px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_TRUST_FACTS.map((fact) => (
            <div
              key={fact.value}
              className="p-6 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/60 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold tracking-widest uppercase text-gold">
                  {fact.label}
                </span>
                <div className="w-9 h-9 rounded-none bg-gold/10 border border-gold/25 text-gold flex items-center justify-center">
                  <fact.icon className="w-5 h-5" />
                </div>
              </div>
              <h2 className="text-lg font-bold text-white mb-3">{fact.value}</h2>
              <p className="text-xs text-gray-400 leading-relaxed pt-3 mt-auto border-t border-white/10">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* /about 회사 개요 섹션 */}
      <section id="about-overview" className="max-w-7xl mx-auto py-24 px-6 scroll-mt-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-4 text-left">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-gold block">
              COMPANY OVERVIEW
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              주식회사 에이스가드 회사 개요
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-3xl">
              2017년 1월 19일 설립된 경찰청 허가 제 2088호 경호전문법인으로, 경호사업부와 전시보안사업부의 이원화 조직 및 영업배상책임공제를 갖춘 신뢰 파트너입니다.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-none overflow-hidden border border-white/15 shadow-2xl"
            >
              <img
                src={`${R2_BASE}/05-01-에이스가드-KICCOF-행사-VIP경호.jpg`}
                alt="에이스가드 경호사업부 및 전시보안사업부 KICCOF 행사 VIP 의전경호 현장"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-none bg-white/[0.03] border border-white/15">
                <span className="text-gray-500 block mb-1">법인 설립일</span>
                <span className="text-white font-bold text-sm">2017년 1월 19일</span>
              </div>
              <div className="p-4 rounded-none bg-white/[0.03] border border-white/15">
                <span className="text-gray-500 block mb-1">공식 인허가 · 보증</span>
                <span className="text-gold font-bold text-sm">
                  경찰청 허가 제 2088호 · 영업배상책임공제
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {COMPANY_DIVISIONS.map((div) => (
                <div
                  key={div.name}
                  className="p-6 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/50 transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{div.name}</h3>
                    <span className="font-cinzel text-[10px] tracking-widest text-gold uppercase">
                      {div.eng}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed pt-3 border-t border-white/10">
                    {div.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* /about/greeting 대표이사 인사말 섹션 */}
      <section
        id="about-greeting"
        className="bg-neutral-950 border-t border-white/10 py-24 px-6 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-gold block">
              CEO GREETING
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              대표이사 인사말
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 p-8 rounded-none bg-[#0B0E14] border border-gold/35 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-none bg-gold/15 border border-gold/40 text-gold flex items-center justify-center shrink-0">
                  <UserCheck className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-gold block">
                    대표이사 / 총괄 경호책임자
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">이현석</h3>
                </div>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-gray-300">
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>경호·보안 실무 현장 경력 25년 총괄 지휘</span>
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>사단법인 한국경비협회 경기지방협회장 (2025.04.03 임명)</span>
                </li>
                <li className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>국회 행정안전위원장 표창장 수상 (2023.11.22)</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-8 p-8 md:p-10 rounded-none bg-white/[0.03] border border-white/15 space-y-5">
              <blockquote className="p-5 rounded-none bg-[#0B0E14] border border-white/10 border-l-2 border-l-gold text-sm md:text-base text-gold-light italic leading-relaxed">
                &ldquo;최고의 경호는 사건이 발생하지 않도록 만드는 것입니다.&rdquo;
              </blockquote>
              <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
                {GREETING_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10 text-right">
                <span className="text-xs text-gray-400 block">주식회사 에이스가드</span>
                <span className="text-lg font-bold text-gold">대표이사 이현석</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* /about/brand-philosophy 브랜드 철학 섹션 */}
      <section
        id="about-brand-philosophy"
        className="bg-black border-t border-white/10 py-24 px-6 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 p-8 rounded-none bg-[#0B0E14] border border-gold/35 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-none bg-gold/15 border border-gold/40 text-gold flex items-center justify-center">
                <Shield className="w-8 h-8" />
              </div>
              <span className="font-cinzel text-xs tracking-[0.25em] text-gold uppercase block">
                GUARDIANS OF YOUR SECURITY
              </span>
              <h3 className="text-2xl font-bold text-white">용(龍)과 방패의 상징</h3>
              <p className="text-sm text-gray-400 leading-relaxed pt-4 border-t border-white/10">
                동양의 수호와 권위를 상징하는 <strong className="text-white">용(龍)</strong>의 기민한 통찰력과, 어떠한 위협도 막아내는 견고한 <strong className="text-white">방패(Shield)</strong>를 결합한 에이스가드 엠블럼은 고객의 생명·재산·명예를 지키는 수호자(&ldquo;Guardians of Your Security&rdquo;)로서의 사명을 의미합니다.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold tracking-widest uppercase text-gold block">
                BRAND PHILOSOPHY
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                에이스가드 현장 경호 3대 원칙
              </h2>
              <p className="text-sm text-gray-400">
                모든 임무는 아래 3가지 핵심 원칙을 기준으로 설계되고 집행됩니다.
              </p>

              <div className="grid gap-4 pt-2">
                {PHILOSOPHY_PRINCIPLES.map((item) => (
                  <div
                    key={item.code}
                    className="p-6 rounded-none bg-white/[0.03] border border-white/15 flex items-start gap-5 hover:border-gold/50 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-none bg-gold/15 border border-gold/25 text-gold flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-cinzel text-xs font-bold text-gold">{item.code}</span>
                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* /about/certifications 경찰청 허가 및 인증 섹션 */}
      <section
        id="about-certifications"
        className="bg-neutral-950 border-t border-white/10 py-24 px-6 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-gold block">
              LICENSES &amp; CERTIFICATIONS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              경찰청 허가 및 공식 인증
            </h2>
            <p className="text-sm text-gray-400">
              법적 인허가, 배상책임 보증, 협회 임명 및 국회 표창까지 공신력 있는 공식 자격을 보유하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS_AND_LICENSES.map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/60 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-gold">
                      {cert.badge}
                    </span>
                    <FileCheck2 className="w-5 h-5 text-gold" />
                  </div>

                  {cert.imageUrl ? (
                    <div className="aspect-[4/3] rounded-none overflow-hidden border border-white/15 bg-black">
                      <img
                        src={cert.imageUrl}
                        alt={`에이스가드 ${cert.title} (${cert.referenceNo}) 공식 인증 스캔본`}
                        className="w-full h-full object-contain bg-black p-2"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] rounded-none border border-dashed border-white/20 bg-white/[0.03] flex flex-col items-center justify-center text-center p-4">
                      <Award className="w-8 h-8 text-gold/80 mb-2" />
                      <span className="text-xs font-bold text-white">{cert.referenceNo}</span>
                      <span className="text-[11px] text-gold mt-1">{cert.dateLabel}</span>
                      <span className="text-[10px] text-gray-500 mt-2">
                        스캔본 이미지 삽입 영역
                      </span>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5">{cert.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{cert.description}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-gray-500">{cert.issuer}</span>
                  <span className="font-bold text-gold">{cert.dateLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* /about/media-mou 언론보도 및 협약·수상 섹션 */}
      <section
        id="about-media-mou"
        className="bg-black border-t border-white/10 py-24 px-6 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-gold block">
                MEDIA · MOU · AWARDS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                언론보도 및 협약·수상
              </h2>
              <p className="text-sm text-gray-400">
                주요 방송 보도, 교원·전직경찰 단체 업무협약(MOU), 국회 표창까지 공인된 사회적 신뢰 기록입니다.
              </p>
            </div>
            <Link
              to="/case"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-none border border-gold/50 text-gold text-xs font-bold hover:bg-gold hover:text-black transition-colors self-start md:self-auto"
            >
              수행실적 아카이브 보기
            </Link>
          </div>

          <div className="divide-y divide-white/10 rounded-none border border-white/15 bg-[#0B0E14] overflow-hidden">
            {MEDIA_AND_MOU_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 md:p-8 flex flex-col gap-3 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-none border border-gold/30 bg-gold/15 text-gold font-bold">
                    {item.category === '언론보도' ? (
                      <Newspaper className="w-3.5 h-3.5" />
                    ) : item.category === '업무협약(MOU)' ? (
                      <Handshake className="w-3.5 h-3.5" />
                    ) : (
                      <Award className="w-3.5 h-3.5" />
                    )}
                    {item.category}
                  </span>
                  <span className="text-white font-semibold">{item.source}</span>
                  <span className="text-gray-600">|</span>
                  <span className="text-gray-400">{item.date}</span>
                </div>
                <h3 className="text-base md:text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* /about/history 회사 연혁 섹션 */}
      <section
        id="about-history"
        className="bg-neutral-950 border-t border-white/10 py-24 px-6 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-gold block">
              CORPORATE HISTORY
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              회사 연혁 (2017 — 2026)
            </h2>
            <p className="text-sm text-gray-400">
              법인 설립부터 올림픽, 글로벌 정상회의, 대기업 정기주주총회까지 이어진 발자취입니다.
            </p>
          </div>

          <div className="relative pl-6 border-l border-white/15 space-y-6">
            {COMPANY_HISTORY.map((group) => (
              <div
                key={group.year}
                className="relative p-6 md:p-8 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/50 transition-colors"
              >
                <span className="absolute -left-[31px] top-8 w-3 h-3 rounded-none bg-gold ring-4 ring-neutral-950" />
                <div className="flex flex-wrap items-center gap-3 mb-4 pb-3 border-b border-white/10">
                  <span className="font-cinzel text-2xl font-black text-gold">{group.year}</span>
                  <span className="text-xs font-bold px-3 py-1 rounded-none border border-gold/25 bg-gold/10 text-gold-light">
                    {group.highlight}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((entry) => (
                    <li key={entry} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <KakaoFloatingButton />
      <Footer />
    </div>
  );
};

export default AboutPage;
