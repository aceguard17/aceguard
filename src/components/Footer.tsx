import React, { useEffect, useState } from 'react';
import { Instagram, Youtube, X } from 'lucide-react';

type LegalModalType = 'terms' | 'privacy' | null;

const LEGAL_MODAL_CONTENT: Record<
  Exclude<LegalModalType, null>,
  { title: string; paragraphs: string[] }
> = {
  terms: {
    title: '이용약관 안내',
    paragraphs: [
      '본 웹사이트는 경찰청 허가 제 2088호 경호전문법인 주식회사 에이스가드(Ace Guard)의 회사 소개, 수행실적, 경호·보안 가이드 정보 제공을 목적으로 운영됩니다.',
      '사이트에 게시된 모든 텍스트, 이미지 및 아카이브 자료의 저작권은 주식회사 에이스가드에 있으며, 사전 서면 동의 없는 무단 복제·배포 및 상업적 이용을 금합니다.',
      '경호·의전·보안 용역의 세부 계약 조건 및 투입 범위는 현장 사전 진단 후 별도 서면 계약에 따릅니다.',
    ],
  },
  privacy: {
    title: '개인정보처리방침 안내',
    paragraphs: [
      '주식회사 에이스가드(Ace Guard)는 경호·보안 상담 및 계약 이행을 위해 필요한 최소한의 범위 내에서만 개인정보를 처리하며, 관련 법령(개인정보 보호법 및 경비업법)을 준수합니다.',
      '상담 문의 시 수집될 수 있는 성명, 연락처, 행사·의전 관련 정보는 상담 회신 및 서비스 제공 목적 달성 후 지체 없이 파기하며, 법령상 의무가 없는 한 제3자에게 제공하지 않습니다.',
      '개인정보 열람·정정·삭제 요청 및 문의는 대표전화(02-3018-9400)를 통해 접수하실 수 있습니다.',
    ],
  },
};

const Footer = () => {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalModal(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [legalModal]);

  const activeContent = legalModal ? LEGAL_MODAL_CONTENT[legalModal] : null;

  return (
    <>
      <footer className="py-12 px-4 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
              <h2 className="font-cinzel text-2xl font-bold text-gold-gradient">
                ACE GUARD
              </h2>
            </div>
            <div className="text-white/40 text-[11px] leading-relaxed max-w-2xl space-y-1">
              <p>
                주식회사 에이스가드 | 대표이사 : 이현석 | 사업자등록번호 : 684-81-00576 | 경찰청 허가 : 제 2088호
              </p>
              <p>
                본사 주소 : 경기도 하남시 미사대로 550, 217호 (덕풍동, 현대지식산업센터 한강미사 1차)
              </p>
              <p>
                전화번호 : 02-3018-9400 | 긴급상담 : 010-2276-0258 | 이메일 : ssaura98@naver.com
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span>Copyright 2026 ACE GUARD Security Service. All Rights Reserved.</span>
                <span className="text-white/20">|</span>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  이용약관
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  개인정보처리방침
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/ace._.guard"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="에이스가드 인스타그램"
              className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.youtube.com/channel/UCEYQhbuqHRtzSl-l-NKhF2Q"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="에이스가드 유튜브"
              className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
            >
              <Youtube size={20} />
            </a>
            <a
              href="https://blog.naver.com/ssaura98"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="에이스가드 네이버 블로그"
              className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727v12.845z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {activeContent && (
        <div
          className="fixed inset-0 z-[1500] bg-black/75 backdrop-blur-xs flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-neutral-950 border border-white/15 p-8 text-white shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <h3 id="legal-modal-title" className="text-xl font-bold text-[#D4AF37]">
                {activeContent.title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="닫기"
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
              {activeContent.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-black text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
