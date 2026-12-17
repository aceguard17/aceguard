import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';

export type ServiceSectionKey =
  | 'overview'
  | 'personal-protection'
  | 'event-security'
  | 'exhibition-security'
  | 'international-security'
  | 'corporate-security'
  | 'process'
  | 'pricing';

interface FourStageServiceDetail {
  key: Exclude<ServiceSectionKey, 'process' | 'pricing'>;
  title: string;
  eng: string;
  subtitle: string;
  image: string;
  overview: string;
  targets: string[];
  scopes: string[];
  strengths: string[];
}

const R2_BASE = 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev';

const SERVICE_TABS: { key: ServiceSectionKey; label: string; path: string }[] = [
  { key: 'overview', label: 'VIP 수행경호', path: '/services' },
  { key: 'personal-protection', label: '개인 신변보호', path: '/services/personal-protection' },
  { key: 'event-security', label: '행사·콘서트 경호', path: '/services/event-security' },
  { key: 'exhibition-security', label: '전시·컨벤션 보안', path: '/services/exhibition-security' },
  { key: 'international-security', label: '국제행사·의전경호', path: '/services/international-security' },
  { key: 'corporate-security', label: '기업·시설 보안', path: '/services/corporate-security' },
  { key: 'process', label: '진행 절차', path: '/services/process' },
  { key: 'pricing', label: '가격·견적 기준', path: '/services/pricing' },
];

const FOUR_STAGE_SERVICES: FourStageServiceDetail[] = [
  {
    key: 'overview',
    title: 'VIP 수행경호',
    eng: 'VIP EXECUTIVE PROTECTION',
    subtitle: '국내외 주요 인사, 기업 경영진, 아티스트를 위한 1% 프리미엄 근접 의전 경호',
    image: `${R2_BASE}/05-01-에이스가드-KICCOF-행사-VIP경호.jpg`,
    overview:
      'VIP 수행경호는 단순한 동행이 아니라 의뢰인의 일정·이동 수단·체류 공간 전반의 리스크를 선제적으로 제거하고, 품격 있는 의전 매너로 최상의 안정을 보장하는 에이스가드의 핵심 서비스입니다.',
    targets: [
      '대기업 회장·임원진 및 주요 의사결정자',
      '내한 해외 VIP, 글로벌 파트너사 경영진 및 외교 사절',
      '국내외 정상급 아티스트, 방송인 및 공항·공식 일정 수행 대상자',
    ],
    scopes: [
      '공항 입출국 영접부터 호텔·회의장·행사장 간 전 구간 차량 및 도보 에스코트',
      '행사장 사전 답사 및 비상 대피로·대기실 보안 구역 설정',
      '포토월·팬 접촉 구간 근접 차단 및 이동 동선 확보',
      '일정 전체 비밀유지(NDA) 및 실시간 상황 관제',
    ],
    strengths: [
      '현장 경력 25년 이현석 대표이사가 총괄 설계하는 VIP 맞춤형 프로토콜',
      '용인대 경호학과·특수전 출신의 의전 매너와 실전 대응력을 겸비한 정예 요원',
      '2025 APEC 정상회의 및 삼성·LG·프라다 등 다수의 하이엔드 VIP 수행 검증',
    ],
  },
  {
    key: 'personal-protection',
    title: '개인 신변보호',
    eng: 'PRIVATE PROTECTION',
    subtitle: '스토킹·데이트폭력 안심 동행, 법정 동행, 1:1 전담 밀착 보호',
    image: `${R2_BASE}/06-01-에이스가드-1대1-전담-신변보호.jpg`,
    overview:
      '스토킹, 데이트폭력, 보복 위협, 채권·가사 분쟁 등으로 일상이 위협받는 개인을 위해 경찰청 허가 전담 요원이 1:1 또는 2인 1조로 밀착 보호하여 안전한 일상과 법적 절차 진행을 돕습니다.',
    targets: [
      '스토킹·데이트폭력·협박 피해로 출퇴근 및 귀가 보호가 필요한 분',
      '재판·조사·합의 현장 등 법정 동행 신변보호가 필요한 의뢰인',
      '전국교사노조 협약 연계 등 교권침해 및 직무 위협 노출 대상자',
    ],
    scopes: [
      '주거지·직장·학교 이동 구간 안심 동행 및 미행·잠복 감시',
      '법정 출석, 경찰 조사, 분쟁 합의 현장 근접 차단 및 신변 보호',
      '위협 인물 접근 시 적법한 경고·분리 조치 및 관할 경찰 핫라인 연계',
      '긴급 출동 요청 시 신속 대응 및 일일 보호 보고',
    ],
    strengths: [
      'SBS·채널A 뉴스 인터뷰로 입증된 스토킹 피해자 민간경호 실전 경험',
      '전국교사노조 및 산하 노조 교권침해 긴급경호 MOU 수행 노하우',
      '의뢰인 신원 및 이동 동선을 100% 보호하는 철저한 비밀유지(NDA) 시스템',
    ],
  },
  {
    key: 'event-security',
    title: '행사 및 콘서트 경호',
    eng: 'EVENT & CONCERT SECURITY',
    subtitle: '대규모 콘서트, 팬미팅, 지역 축제, 스포츠 대회 현장 안전·인파 통제',
    image: `${R2_BASE}/03-02-에이스가드-에일리-콘서트-행사경호.jpg`,
    overview:
      '수천~수만 명이 동시에 운집하는 콘서트, 팬미팅, 지자체 페스티벌, 스포츠 대회에서 관객 안전사고 예방과 출연진·VIP 보호, 무대·객석 질서 유지를 통합 수행합니다.',
    targets: [
      '대형 콘서트·월드투어·팬미팅 기획사 및 엔터테인먼트사',
      '지자체 문화 축제(과천·안산·전주·노원 등) 및 대규모 야외 페스티벌 주최사',
      'LPGA·신한동해오픈 등 국내외 스포츠 대회 및 방송 공개녹화 현장',
    ],
    scopes: [
      '공연장 출입구 티켓 검표·소지품 검문 및 위험물 반입 차단',
      '무대 전면 펜스·백스테이지·대기실 출입 통제 및 출연진 밀착 경호',
      '관객 병목 구간 분산 유도 및 비상 대피로 상시 개방 관리',
      '관할 경찰·소방·의료진 연계 응급 환자 및 돌발 상황 즉각 대응',
    ],
    strengths: [
      'BTS 잠실 주경기장, 에스파, 송가인, 팬텀싱어 등 초대형 공연 무사고 수행',
      '민원을 최소화하는 정중하고 일관된 관람객 안내 프로토콜',
      '지휘관 책임 통제제 기반의 다채널 무전 관제로 사각지대 없는 현장 운영',
    ],
  },
  {
    key: 'exhibition-security',
    title: '전시·컨벤션 보안',
    eng: 'EXHIBITION & CONVENTION',
    subtitle: '전시장·박람회 출입 통제, 하이엔드 브랜드 팝업, 고가 전시물 보안',
    image: `${R2_BASE}/05-05-에이스가드-전시장-박람회-VIP경호.jpg`,
    overview:
      '에이스가드 전시보안사업부가 전담하여 송도컨벤시아·코엑스 등 대형 컨벤션 센터와 명품 브랜드 팝업스토어, 산업 박람회에서 출입 보안과 전시 자산 보호, VIP 동선 관리를 수행합니다.',
    targets: [
      '국제 박람회·컨벤션(로보월드, 지스타, 갤럭시 언팩 등) 주최·운영 기관',
      '명품 브랜드(프라다·샤넬·스와치 등) 팝업스토어 및 프라이빗 전시',
      '고가 시제품·보석·예술품 등 상시 감시가 필요한 전시 부스',
    ],
    scopes: [
      '전시장 개·폐장 시간 및 야간 전시물 도난·파손 예방 순찰',
      'VIP 라운지·프레스존·관계자 전용 구역 비표 확인 및 출입 통제',
      '포토존·오프닝 행사 대기열 관리 및 미디어 취재 동선 정돈',
      '전시 기간 중 긴급 보안 이벤트 보고 및 현장 시설 보안 연계',
    ],
    strengths: [
      '전시보안사업부 이원화 운영을 통한 전시·컨벤션 특화 전문 노하우',
      '브랜드 이미지에 어울리는 정장 복장과 세련된 VIP 응대 매너',
      '영업배상책임공제 가입을 통한 전시 자산·현장 안전 리스크 보증',
    ],
  },
  {
    key: 'international-security',
    title: '국제행사 및 의전경호',
    eng: 'INTERNATIONAL PROTOCOL',
    subtitle: 'APEC 정상회의·고위관리회의(SOM), 글로벌 포럼 국가급 보안 프로토콜',
    image: `${R2_BASE}/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png`,
    overview:
      '평창 동계올림픽부터 2025 APEC 정상회의(본행사 및 SOM1·2·3), 글로벌 투자자 컨퍼런스까지 국가급 국제행사의 엄격한 의전 규격과 다층 보안 통제 시스템을 완벽히 수행합니다.',
    targets: [
      '국가 정상회의·고위관리회의(SOM)·장관급 국제 포럼 운영단',
      '다국적 기업 글로벌 컨퍼런스(삼성 Global Investors Conference 등) 주최사',
      '해외 국빈·IOC 위원·글로벌 연사 초청 국제 행사 주관 기관',
    ],
    scopes: [
      '국제 의전(Protocol) 기준에 따른 회의장·만찬장 보안 등급별 구역 통제',
      '해외 대표단 공항 영접, 차량 에스코트 및 숙소·행사장 연계 의전',
      '공식 수행단·취재진·일반 참관객 출입 비표 검증 및 동선 분리',
      '정부·경호처·경찰 등 유관 기관과의 공조 보안 체계 운영',
    ],
    strengths: [
      '인천 송도컨벤시아 2025 APEC 고위관리회의(SOM) 및 본행사 실전 수행 경험',
      '국빈·글로벌 VIP 응대에 최적화된 의전 전문 요원 및 지휘관 투입',
      '돌발 시위·무단 침입 등 국제행사 특유의 변수에 대비한 선제적 예방 시나리오',
    ],
  },
  {
    key: 'corporate-security',
    title: '기업 및 시설 보안',
    eng: 'CORPORATE & FACILITY SECURITY',
    subtitle: '상장사 정기주주총회 질서 유지, 기업 분쟁 현장, 주요 사옥 특수 경비',
    image: `${R2_BASE}/05-02-에이스가드-LG-주주총회-VIP경호.jpg`,
    overview:
      'LG전자·한진칼 등 국내 주요 대기업 정기주주총회와 기업 이사회, 사옥·연구시설 특수 경비, 경영권 분쟁 현장에서 법과 원칙에 따른 안정적인 질서 유지를 수행합니다.',
    targets: [
      '정기·임시 주주총회 및 이사회 개최를 앞둔 상장법인 및 금융기관',
      '경영권 분쟁·임대차 분쟁 등 적법한 질서 유지가 필요한 기업 현장',
      '본사 사옥, 데이터센터, 연구소 등 상주 보안이 필요한 주요 시설',
    ],
    scopes: [
      '주주총회 입장 주주 확인, 위임장 접수 구역 질서 유지 및 회의장 방호',
      '대표이사·이사진 회의장 입퇴장 및 대기 동선 근접 보호',
      '시설 출입 통제, 외곽 순찰, 외부 무단 점거 및 업무 방해 사전 예방',
      '현장 채증·상황 기록 및 종료 후 상세 결과 보고서 제출',
    ],
    strengths: [
      '경비업법을 엄격히 준수하는 합법적·비폭력적 질서 유지 원칙',
      'LG·한진칼 등 다수 대기업 정기주주총회 연속 무사고 수행 실적',
      '민원을 최소화하면서도 의사진행을 보호하는 베테랑 기업보안 팀장 지휘',
    ],
  },
];

const SIX_STEP_PROCESS = [
  {
    step: '01',
    title: '상담 접수',
    desc: '대표전화(02-3018-9400)·긴급상담(010-2276-0258)·이메일을 통해 의뢰 목적, 일정, 장소, 예상 규모와 긴급 여부를 신속히 파악합니다.',
  },
  {
    step: '02',
    title: '현장 답사 및 위험 분석',
    desc: '전문 지휘관이 현장을 직접 답사하여 출입구, 사각지대, 비상 대피로, VIP 차량 동선 및 잠재적 위협 요인을 정밀 진단합니다.',
  },
  {
    step: '03',
    title: '맞춤형 경호 계획 수립',
    desc: '현장 특성에 맞춘 보안 등급 구역 설정, 투입 인원 규모, 시간대별 근무표 및 비상 상황 시나리오별 대응 매뉴얼을 수립합니다.',
  },
  {
    step: '04',
    title: '정예 인력 편성 및 사전 브리핑',
    desc: '용인대 경호학과·특수전 출신 정예 요원을 임무에 맞게 선발·배정하고, 현장 배치 전 전원 사전 브리핑과 보안 서약(NDA)을 진행합니다.',
  },
  {
    step: '05',
    title: '현장 배치 및 실시간 관제·수행',
    desc: '지휘관 책임 통제제 하에 다채널 무전망을 가동하여 VIP 의전, 출입 통제, 인파 분산, 돌발 상황 차단을 빈틈없이 수행합니다.',
  },
  {
    step: '06',
    title: '업무 종료 및 결과 보고',
    desc: 'VIP 귀가 및 행사장 완전 해산까지 최종 안전을 확인한 뒤 철수하며, 주요 특이사항과 조치 내역을 정리해 결과 보고를 완료합니다.',
  },
];

const PRICING_BASE_RATES = [
  {
    title: '개인 신변보호',
    badge: '1일 기준',
    price: '1일 30만 원~',
    desc: '1:1 전담 수행경호, 스토킹·데이트폭력 안심 동행, 법정 동행 등 (투입 시간·위험도·인원 수에 따라 협의)',
  },
  {
    title: '행사·공연·기업 경호',
    badge: '8시간 기준',
    price: '8시간 25만 원~',
    desc: '콘서트, 전시·박람회, 주주총회, 분쟁 경호 등 1인 8시간 기준 (숙식은 의뢰인 측 제공 원칙, 규모에 따라 협의)',
  },
];

const PRICING_FACTORS = [
  {
    no: '01',
    title: '기본 인원 · 시간',
    desc: '현장 규모와 출입 동선 수에 따른 기본 투입 인원 규모 및 기본 근무 시간(신변보호 1일 / 행사경호 8시간 기준)에 따라 산정됩니다.',
  },
  {
    no: '02',
    title: '야간 · 긴급 출동',
    desc: '심야 시간대(22:00~06:00) 근무, 공휴일 투입 또는 당일 즉각 배치가 필요한 긴급 출동 여부가 반영됩니다.',
  },
  {
    no: '03',
    title: '지방 출장 교통 · 숙박비',
    desc: '수도권 외 지방 현장 출동 시 이동 거리와 일정에 따른 왕복 교통비 및 숙박·식대 지원 기준(의뢰인 측 제공 원칙)이 적용됩니다.',
  },
  {
    no: '04',
    title: '추가 인원 · 특수 장비',
    desc: '현장 위험도 상승에 따른 예비·추가 인원 증원 및 다채널 무전기·검문 장비·의전 차량 등 특수 장비 운용 여부에 따라 협의됩니다.',
  },
];

const PAGE_META: Record<ServiceSectionKey, { title: string; desc: string; canonical: string }> = {
  overview: {
    title: 'VIP 수행경호 | 주식회사 에이스가드',
    desc: '국내외 VIP, 기업 임원, 아티스트를 위한 경찰청 허가 제 2088호 에이스가드 VIP 수행경호 서비스 안내.',
    canonical: '/services',
  },
  'personal-protection': {
    title: '개인 신변보호 | 주식회사 에이스가드',
    desc: '스토킹·데이트폭력 안심 동행, 법정 동행, 1:1 전담 밀착 신변보호 서비스.',
    canonical: '/services/personal-protection',
  },
  'event-security': {
    title: '행사 및 콘서트 경호 | 주식회사 에이스가드',
    desc: '대규모 콘서트, 팬미팅, 페스티벌, 스포츠 대회 안전 관리 및 인파 통제 경호 서비스.',
    canonical: '/services/event-security',
  },
  'exhibition-security': {
    title: '전시·컨벤션 보안 | 주식회사 에이스가드',
    desc: '송도컨벤시아·코엑스 등 대형 전시장·박람회·팝업스토어 출입 통제 및 전시 자산 보안.',
    canonical: '/services/exhibition-security',
  },
  'international-security': {
    title: '국제행사 및 의전경호 | 주식회사 에이스가드',
    desc: 'APEC 정상회의·고위관리회의(SOM), 글로벌 포럼 등 국가급 국제행사 의전 및 보안 프로토콜.',
    canonical: '/services/international-security',
  },
  'corporate-security': {
    title: '기업 및 시설 보안 | 주식회사 에이스가드',
    desc: '상장사 정기주주총회 질서 유지, 기업 분쟁 현장 및 사옥 특수 경비 서비스.',
    canonical: '/services/corporate-security',
  },
  process: {
    title: '경호 진행 절차 | 주식회사 에이스가드',
    desc: '1.상담 접수부터 6.업무 종료 및 결과 보고까지 에이스가드 6단계 표준 경호 프로세스.',
    canonical: '/services/process',
  },
  pricing: {
    title: '가격 및 견적 기준 | 주식회사 에이스가드',
    desc: '신변보호 1일 30만 원~, 행사경호 8시간 25만 원~ 기본 안내 및 4가지 투명한 견적 산정 기준.',
    canonical: '/services/pricing',
  },
};

const ServicesPage = ({ section = 'overview' }: { section?: ServiceSectionKey }) => {
  const meta = PAGE_META[section];
  const fourStageDetail = FOUR_STAGE_SERVICES.find((item) => item.key === section);

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO title={meta.title} description={meta.desc} canonical={meta.canonical} />
      <Navbar />

      {/* Header */}
      <div className="relative h-[380px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src={fourStageDetail?.image || `${R2_BASE}/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png`}
          alt={`에이스가드 ${meta.title.split(' | ')[0]} 경호 현장`}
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
            ACE GUARD SERVICES
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {meta.title.split(' | ')[0]}
          </h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl">{meta.desc}</p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="bg-black border-y border-white/10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 py-4">
          {SERVICE_TABS.map((tab) => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`px-4 py-2 rounded-none text-xs font-bold transition-colors ${
                tab.key === section
                  ? 'bg-gold text-black border border-gold'
                  : 'bg-[#0B0E14] text-gray-300 border border-white/15 hover:border-gold/60 hover:text-gold'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-20 px-6 space-y-24">
        {/* 4단 구조 서비스 상세 (서비스 개요 -> 추천 대상 -> 주요 업무 범위 -> 에이스가드 강점) */}
        {fourStageDetail && (
          <div className="space-y-16">
            {/* 1. 서비스 개요 */}
            <section className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 rounded-none overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={fourStageDetail.image}
                  alt={`에이스가드 ${fourStageDetail.title} - ${fourStageDetail.subtitle}`}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block px-3 py-1 rounded-none border border-gold/30 bg-gold/15 text-gold text-[11px] font-bold tracking-wider uppercase">
                  01 · 서비스 개요
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  {fourStageDetail.title}
                </h2>
                <p className="text-gold-light text-sm font-medium">{fourStageDetail.subtitle}</p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base pt-3 border-t border-white/10">
                  {fourStageDetail.overview}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/services/pricing"
                    className="px-6 py-3 rounded-none bg-gold text-black text-xs font-bold hover:bg-gold-light transition-colors"
                  >
                    가격·견적 기준 보기
                  </Link>
                  <Link
                    to="/services/process"
                    className="px-6 py-3 rounded-none border border-white/20 text-white text-xs font-bold hover:border-gold hover:text-gold transition-colors"
                  >
                    6단계 진행 절차
                  </Link>
                </div>
              </div>
            </section>

            {/* 2. 추천 대상 / 3. 주요 업무 범위 / 4. 에이스가드 강점 */}
            <section className="grid lg:grid-cols-3 gap-6">
              <div className="p-8 rounded-none bg-[#0B0E14] border border-white/15 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold tracking-wider uppercase">
                    02 · 추천 대상
                  </span>
                  <Target className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white">이런 분들께 권장합니다</h3>
                <ul className="space-y-3 pt-4 border-t border-white/10">
                  {fourStageDetail.targets.map((target) => (
                    <li key={target} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <Users className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-none bg-[#0B0E14] border border-white/15 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold tracking-wider uppercase">
                    03 · 주요 업무 범위
                  </span>
                  <ShieldCheck className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white">핵심 수행 내용</h3>
                <ul className="space-y-3 pt-4 border-t border-white/10">
                  {fourStageDetail.scopes.map((scope) => (
                    <li key={scope} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{scope}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-none bg-white/[0.03] border border-gold/35 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold tracking-wider uppercase">
                    04 · 에이스가드 강점
                  </span>
                  <Sparkles className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white">차별화된 보안 경쟁력</h3>
                <ul className="space-y-3 pt-4 border-t border-white/10">
                  {fourStageDetail.strengths.map((strength) => (
                    <li key={strength} className="flex items-start gap-2.5 text-sm text-gray-200">
                      <BadgeCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 다른 경호서비스 바로가기 */}
            <section className="space-y-8 pt-6 border-t border-white/10">
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest uppercase text-gold">
                  OTHER SERVICES
                </span>
                <h2 className="text-2xl font-bold text-white">다른 경호서비스 분야</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FOUR_STAGE_SERVICES.filter((item) => item.key !== section).map((service) => (
                  <Link
                    key={service.key}
                    to={service.key === 'overview' ? '/services' : `/services/${service.key}`}
                    className="group rounded-none overflow-hidden bg-[#0B0E14] border border-white/15 hover:border-gold/60 transition-all flex flex-col"
                  >
                    <div className="aspect-video rounded-none overflow-hidden bg-neutral-900">
                      <img
                        src={service.image}
                        alt={`에이스가드 ${service.title} 경호 서비스 현장`}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="font-cinzel text-[10px] tracking-[0.2em] text-gold uppercase">
                          {service.eng}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-1 group-hover:text-gold transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1.5 line-clamp-2">
                          {service.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-gold pt-3 border-t border-white/10">
                        자세히 보기 →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* /services/process 6단계 진행 절차 */}
        {section === 'process' && (
          <section className="space-y-12">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-gold">
                6-STEP SECURITY WORKFLOW
              </span>
              <h2 className="text-3xl font-bold text-white">경호 진행 절차 (6단계)</h2>
              <p className="text-sm text-gray-400">
                상담 접수부터 현장 답사, 정예 요원 투입, 종료 보고까지 표준화된 6단계 절차로 진행됩니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SIX_STEP_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="p-7 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/50 transition-colors flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-3xl font-black text-gold">{item.step}</span>
                    <span className="text-[11px] font-bold text-gray-500 uppercase">STEP {item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed pt-3 mt-auto border-t border-white/10">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* /services/pricing 가격 및 견적 기준 */}
        {section === 'pricing' && (
          <section className="space-y-14">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-gold">
                PRICING &amp; ESTIMATE CRITERIA
              </span>
              <h2 className="text-3xl font-bold text-white">가격 및 견적 기준</h2>
              <p className="text-sm text-gray-400">
                기본 단가 기준과 4가지 견적 산정 원칙을 투명하게 공개합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {PRICING_BASE_RATES.map((rate) => (
                <div
                  key={rate.title}
                  className="p-8 rounded-none bg-white/[0.03] border border-white/20 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-none border border-gold/30 bg-gold/15 text-gold text-[11px] font-bold">
                      {rate.badge}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{rate.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{rate.desc}</p>
                  </div>
                  <div className="pt-5 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-xs text-gray-500">기본 요금 안내</span>
                    <span className="text-3xl font-black text-gold">{rate.price}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">4가지 견적 산정 기준</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {PRICING_FACTORS.map((factor) => (
                  <div
                    key={factor.no}
                    className="p-6 rounded-none bg-[#0B0E14] border border-white/15 flex items-start gap-4"
                  >
                    <span className="font-cinzel text-2xl font-black text-gold shrink-0">
                      {factor.no}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="text-base font-bold text-white">{factor.title}</h4>
                      <p className="text-sm text-gray-400 leading-relaxed pt-2 border-t border-white/10">
                        {factor.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-none bg-white/[0.03] border border-gold/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>24시간 직통 상담 안내</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  맞춤형 경호 인원 산정 및 긴급 출동 문의
                </h3>
                <p className="text-sm text-gray-400">
                  대표전화 02-3018-9400 | 긴급상담 010-2276-0258 | 이메일 ssaura98@naver.com
                </p>
              </div>
              <a
                href="tel:010-2276-0258"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-gold text-black text-xs font-bold hover:bg-gold-light transition-colors shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>긴급 전화 상담 연결</span>
              </a>
            </div>
          </section>
        )}
      </main>

      <KakaoFloatingButton />
      <Footer />
    </div>
  );
};

export default ServicesPage;
