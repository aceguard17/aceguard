import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Compass,
  FileCheck2,
  Lock,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import KakaoFloatingButton from './KakaoFloatingButton';

export type ExpertiseSectionKey = 'overview' | 'training' | 'management';

interface LeaderProfile {
  name: string;
  role: string;
  career: string;
  specialty: string;
  qualifications: string[];
  scanMosaicUrl?: string;
}

const R2_BASE = 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev';

const EXPERTISE_TABS: { key: ExpertiseSectionKey; label: string; path: string }[] = [
  { key: 'overview', label: '경호 책임자 및 전문 인력', path: '/expertise' },
  { key: 'training', label: '교육 및 훈련 체계', path: '/expertise/training' },
  { key: 'management', label: '현장 운영·보안 체계', path: '/expertise/management' },
];

const EXPERTISE_META: Record<
  ExpertiseSectionKey,
  { title: string; desc: string; canonical: string }
> = {
  overview: {
    title: '경호 책임자 및 전문 인력 | 주식회사 에이스가드',
    desc: '이현석 대표이사(25년), 길용기 이사(18년), 김기형 이사(25년 이상), 윤용원 팀장(25년 이상), 김상민 팀장(8년 이상) 등 베테랑 지휘진과 정예 요원.',
    canonical: '/expertise',
  },
  training: {
    title: '교육 및 훈련 체계 | 주식회사 에이스가드',
    desc: '법정 의무 교육 100%, 실전 전술·방어 훈련, 응급·소통 교육으로 완성되는 에이스가드 교육 시스템.',
    canonical: '/expertise/training',
  },
  management: {
    title: '현장 운영·보안 체계 | 주식회사 에이스가드',
    desc: '선제적 예방 6대 원칙과 지휘관 책임 통제제를 기반으로 한 에이스가드 현장 운영·보안 체계.',
    canonical: '/expertise/management',
  },
};

/**
 * 경호 책임자 및 주요 팀장 프로필 (추후 scanMosaicUrl에 모자이크된 자격증 스캔 이미지 연결 가능)
 */
const KEY_LEADERS: LeaderProfile[] = [
  {
    name: '이현석 대표이사',
    role: '총괄 경호책임자',
    career: '현장 경력 25년',
    specialty: '국제정상회의·대기업 VIP 의전 총괄 / 한국경비협회 경기지방협회장',
    qualifications: [
      '경비지도사 자격 보유',
      '경찰청 허가 경호법인 총괄 지휘 (25년 실무)',
      '국회 행정안전위원장 표창 수상 (2023.11.22)',
    ],
  },
  {
    name: '길용기 이사',
    role: '경호사업부 총괄 이사',
    career: '현장 경력 18년',
    specialty: '대규모 콘서트·스포츠·공공 페스티벌 현장 안전 총괄',
    qualifications: [
      '경비지도사 · 현장 안전관리 책임자',
      '대형 공연·페스티벌 18년 실무 지휘',
      '무도 공인 단증 및 응급처치 자격 보유',
    ],
  },
  {
    name: '김기형 이사',
    role: '특수경비·의전 본부 이사',
    career: '현장 경력 25년 이상',
    specialty: '기업 주주총회·분쟁 현장 질서 유지 및 국제 의전 프로토콜',
    qualifications: [
      '25년 이상 베테랑 경호·의전 지휘 경력',
      '기업 보안 및 VIP 에스코트 전문 교육관',
      '다수 상장사 정기주주총회 현장 통제 총괄',
    ],
  },
  {
    name: '윤용원 팀장',
    role: '선임 현장 지휘 팀장',
    career: '현장 경력 25년 이상',
    specialty: '국가 주요 행사 구역 통제 및 고위험 신변보호 지휘',
    qualifications: [
      '25년 이상 VIP 신변보호·특수경비 경력',
      '특수임무·위기 제압 전술 교관 이력',
      '무도 유단자 및 심폐소생술(CPR) 자격 보유',
    ],
  },
  {
    name: '김상민 팀장',
    role: '전담 수행·신변보호 팀장',
    career: '현장 경력 8년 이상',
    specialty: '1:1 신변보호, 법정 동행, 아티스트 밀착 경호 및 전시 보안',
    qualifications: [
      '경호학 전공 및 8년 이상 실무 수행 경력',
      '스토킹·교권침해 긴급 신변보호 전담 팀장',
      '무도 공인 유단자 및 신임경비교육 이수',
    ],
  },
];

const TRAINING_PILLARS = [
  {
    step: '01',
    title: '법정 의무 교육 100% 이수',
    badge: 'LEGAL COMPLIANCE',
    points: [
      '경비업법 기준 신임경비교육 및 매월 직무교육 전원 100% 이수',
      '신원조회·결격사유 검증 통과자만 현장 배치 승인',
      '경비지도사의 정기 현장 순회 점검 및 근무 태도 평가',
    ],
  },
  {
    step: '02',
    title: '실전 전술·방어 훈련',
    badge: 'TACTICAL DRILL',
    points: [
      'VIP 근접 360도 방어 대형 및 차량 승하차 에스코트 훈련',
      '돌발 침입자·무단 접촉 제압 및 물리적 마찰 최소화 방어술',
      '암행 경호(비노출 수행) 및 사각지대 동선 차단 시뮬레이션',
    ],
  },
  {
    step: '03',
    title: '응급·소통·의전 교육',
    badge: 'EMERGENCY & PROTOCOL',
    points: [
      '심폐소생술(CPR), 자동심장충격기(AED) 사용 및 비상 대피 유도 교육',
      '관객·주주 민원을 최소화하는 정중하고 일관된 안내 화법 훈련',
      '비밀유지(NDA) 윤리 서약 및 국제행사 의전 에티켓 숙달',
    ],
  },
];

const PREVENTION_SIX_PRINCIPLES = [
  {
    no: '01',
    icon: Compass,
    title: '사전 현장 답사 철저화',
    desc: '임무 투입 전 출입구, 비상구, 사각지대, 차량 회차로를 실측해 위험 지점을 사전 제거합니다.',
  },
  {
    no: '02',
    icon: Users,
    title: '동선 분리 및 출입 통제',
    desc: '일반 동선과 VIP·관계자 동선을 물리적으로 분리하고 비표(Badge) 등급별로 출입을 통제합니다.',
  },
  {
    no: '03',
    icon: Radio,
    title: '실시간 다채널 무전 관제',
    desc: '구역별 요원과 지휘본부 간 무전 네트워크를 상시 가동해 이상 징후를 초 단위로 공유합니다.',
  },
  {
    no: '04',
    icon: ShieldAlert,
    title: '유관기관 핫라인 공조',
    desc: '관할 경찰·소방·응급의료기관과 사전 연락망을 구축해 긴급 상황 시 즉각 협조합니다.',
  },
  {
    no: '05',
    icon: Target,
    title: '유연한 대응과 민원 최소화',
    desc: '불필요한 물리력이나 고압적 언행을 배제하고, 절제된 안내로 현장 마찰을 원천 예방합니다.',
  },
  {
    no: '06',
    icon: Lock,
    title: '현장 기밀·개인정보 보호',
    desc: '현장 촬영·유출을 엄격히 금지하고 모든 동선·참석자 정보를 NDA 기준으로 보호합니다.',
  },
];

const ExpertisePage = ({ section = 'overview' }: { section?: ExpertiseSectionKey }) => {
  const meta = EXPERTISE_META[section];

  return (
    <div className="min-h-screen bg-[#00050D] font-sans text-white">
      <SEO title={meta.title} description={meta.desc} canonical={meta.canonical} />
      <Navbar />

      {/* Header */}
      <div className="relative h-[380px] flex items-center px-6 overflow-hidden bg-black">
        <img
          src={`${R2_BASE}/04-09-에이스가드-평창올림픽-행사경호.jpg`}
          alt={`에이스가드 ${meta.title.split(' | ')[0]} 평창동계올림픽 경호 현장`}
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
            ACE GUARD EXPERTISE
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
          {EXPERTISE_TABS.map((tab) => (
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
        {/* /expertise 경호 책임자 및 전문 인력 */}
        {section === 'overview' && (
          <>
            <section className="space-y-10">
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest uppercase text-gold">
                  COMMAND &amp; KEY LEADERS
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  경호 책임자 및 핵심 지휘진
                </h2>
                <p className="text-sm text-gray-400">
                  용인대 경호학과·특수전 출신 정예 요원과 8년~25년 이상 베테랑 지휘진이 현장을 직접 책임집니다.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {KEY_LEADERS.map((leader) => (
                  <div
                    key={leader.name}
                    className="p-7 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/60 transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-none bg-gold/15 border border-gold/30 text-gold flex items-center justify-center shrink-0">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white">{leader.name}</h3>
                            <p className="text-xs text-gray-400">{leader.role}</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-none border border-gold/30 bg-gold/15 text-gold text-[11px] font-bold shrink-0">
                          {leader.career}
                        </span>
                      </div>

                      <p className="text-xs text-gold-light leading-relaxed font-medium">
                        {leader.specialty}
                      </p>

                      <ul className="space-y-2 pt-3 border-t border-white/10">
                        {leader.qualifications.map((qual) => (
                          <li key={qual} className="flex items-start gap-2 text-xs text-gray-300">
                            <BadgeCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                            <span>{qual}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 추후 개인 자격증 스캔본 모자이크 이미지 삽입 영역 */}
                    {leader.scanMosaicUrl ? (
                      <div className="aspect-[16/9] rounded-none overflow-hidden border border-white/15 bg-black">
                        <img
                          src={leader.scanMosaicUrl}
                          alt={`에이스가드 ${leader.name} 보유 경호 자격증 스캔본`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-none border border-dashed border-white/20 bg-white/[0.03] flex items-center justify-between text-[11px] text-gray-500">
                        <span className="inline-flex items-center gap-1.5">
                          <FileCheck2 className="w-4 h-4 text-gold/70" />
                          보유 자격증 스캔본(모자이크 처리)
                        </span>
                        <span className="text-gold/80 font-semibold">등록 예정</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* /expertise/training 교육 및 훈련 체계 */}
        {(section === 'overview' || section === 'training') && (
          <section className="space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-gold">
                TRAINING &amp; EDUCATION
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white">교육 및 훈련 체계</h2>
              <p className="text-sm text-gray-400">
                법정 의무 교육 100% 이수는 기본, 실전 전술과 응급·의전 소통까지 반복 훈련합니다.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {TRAINING_PILLARS.map((pillar) => (
                <div
                  key={pillar.step}
                  className="p-8 rounded-none bg-[#0B0E14] border border-white/15 hover:border-gold/50 transition-colors space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-3xl font-black text-gold">{pillar.step}</span>
                    <span className="text-[10px] font-bold tracking-widest text-gold uppercase">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                  <ul className="space-y-3 pt-4 border-t border-white/10">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <ShieldCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* /expertise/management 현장 운영·보안 체계 */}
        {(section === 'overview' || section === 'management') && (
          <section className="space-y-12">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-gold">
                FIELD OPERATION &amp; COMMAND
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                선제적 예방 6대 원칙 및 지휘관 책임 통제제
              </h2>
              <p className="text-sm text-gray-400">
                모든 현장은 6대 예방 원칙과 명확한 단일 지휘 계통 아래 통제됩니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PREVENTION_SIX_PRINCIPLES.map((item) => (
                <div
                  key={item.no}
                  className="p-7 rounded-none bg-white/[0.03] border border-white/15 hover:border-gold/50 transition-colors flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel text-2xl font-black text-gold">{item.no}</span>
                    <div className="w-10 h-10 rounded-none bg-gold/10 border border-gold/25 text-gold flex items-center justify-center">
                      <item.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed pt-3 mt-auto border-t border-white/10">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* 지휘관 책임 통제제 블록 */}
            <div className="p-8 md:p-10 rounded-none bg-[#0B0E14] border border-gold/35 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gold uppercase tracking-widest">
                    COMMANDER ACCOUNTABILITY SYSTEM
                  </span>
                  <h3 className="text-2xl font-bold text-white">지휘관 책임 통제제</h3>
                </div>
                <Award className="w-8 h-8 text-gold" />
              </div>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed pt-4 border-t border-white/10">
                에이스가드는 현장 규모와 무관하게 모든 투입 건에 <strong className="text-white">현장 총괄 지휘관(임원·선임 팀장)</strong>을 지정합니다. 사전 답사부터 인력 배치, 실시간 무전 지휘, 유관기관 공조, 종료 결과 보고까지 지휘관이 단일 책임 하에 전 과정을 통제하여 지휘 공백을 원천 차단합니다.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-none bg-white/[0.03] border border-white/15">
                  <span className="text-gold font-bold block mb-1">1단계 · 총괄 지휘관</span>
                  <span className="text-gray-400">현장 계획 승인 및 대외 기관·클라이언트 직통 조율</span>
                </div>
                <div className="p-4 rounded-none bg-white/[0.03] border border-white/15">
                  <span className="text-gold font-bold block mb-1">2단계 · 구역별 팀장</span>
                  <span className="text-gray-400">VIP·출입구·무대·외곽 구역별 실시간 무전 통제</span>
                </div>
                <div className="p-4 rounded-none bg-white/[0.03] border border-white/15">
                  <span className="text-gold font-bold block mb-1">3단계 · 정예 요원</span>
                  <span className="text-gray-400">지침 준수 및 돌발 상황 즉각 보고·초동 차단</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <KakaoFloatingButton />
      <Footer />
    </div>
  );
};

export default ExpertisePage;
