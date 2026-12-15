import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SubMenuItem {
  name: string;
  path: string;
}

interface NavMenuItem {
  id: string;
  name: string;
  eng: string;
  path: string;
  children?: SubMenuItem[];
}

const MENU_ITEMS: NavMenuItem[] = [
  {
    id: 'about',
    name: '회사소개',
    eng: 'ABOUT',
    path: '/about',
    children: [
      { name: '회사소개 전체', path: '/about' },
      { name: '대표이사 인사말', path: '/about/greeting' },
      { name: '브랜드 철학', path: '/about/brand-philosophy' },
      { name: '공식 인허가 · 인증', path: '/about/certifications' },
      { name: '언론보도 · MOU', path: '/about/media-mou' },
      { name: '주요 연혁', path: '/about/history' },
    ],
  },
  {
    id: 'services',
    name: '경호서비스',
    eng: 'SERVICES',
    path: '/services',
    children: [
      { name: '서비스 전체 안내', path: '/services' },
      { name: '개인 신변보호', path: '/services/personal-protection' },
      { name: '행사·공연 경호', path: '/services/event-security' },
      { name: '전시·박람회 보안', path: '/services/exhibition-security' },
      { name: '국제행사·VIP 의전', path: '/services/international-security' },
      { name: '기업 보안·주주총회', path: '/services/corporate-security' },
      { name: '경호 진행 프로세스', path: '/services/process' },
      { name: '비용·견적 안내', path: '/services/pricing' },
    ],
  },
  {
    id: 'case',
    name: '수행실적',
    eng: 'ARCHIVE',
    path: '/case',
  },
  {
    id: 'expertise',
    name: '경호 전문성',
    eng: 'EXPERTISE',
    path: '/expertise',
    children: [
      { name: '전문성 개요', path: '/expertise' },
      { name: '정예 요원 교육·훈련', path: '/expertise/training' },
      { name: '현장 안전관리 시스템', path: '/expertise/management' },
    ],
  },
  {
    id: 'faq',
    name: 'FAQ',
    eng: 'FAQ',
    path: '/faq',
  },
  {
    id: 'guide',
    name: '가이드',
    eng: 'GUIDE',
    path: '/guide',
  },
];

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { pathname } = useLocation();

  const isRouteActive = (path: string) =>
    pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const currentGroup = MENU_ITEMS.find((item) => isRouteActive(item.path) && item.children);
    if (currentGroup) {
      setExpandedId(currentGroup.id);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, pathname]);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] h-16 md:h-auto px-5 md:px-8 py-0 md:py-6 flex justify-between items-center bg-[#00050D]/95 md:bg-transparent md:bg-gradient-to-b md:from-black/80 md:to-transparent backdrop-blur-md md:backdrop-blur-[2px] border-b border-white/10 md:border-b-0 font-sans">
        <Link to="/" className="flex flex-col shrink-0 group">
          <div className="font-cinzel text-lg md:text-3xl font-black text-gold-gradient tracking-[0.15em] leading-none uppercase">
            ACE GUARD
          </div>
          <div className="text-white/90 text-[10px] md:text-base tracking-normal mt-0.5 md:mt-1 font-bold whitespace-nowrap group-hover:text-[#D4AF37] transition-colors">
            경호전문업체 경찰청허가 제2088호
          </div>
        </Link>

        <button
          type="button"
          aria-label="전체 메뉴 열기"
          aria-expanded={isDrawerOpen}
          onClick={() => setIsDrawerOpen(true)}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all flex items-center justify-center cursor-pointer"
        >
          <Menu className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </nav>

      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[1200] bg-black/75 backdrop-blur-sm flex justify-end"
            onClick={() => setIsDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              role="dialog"
              aria-modal="true"
              aria-label="에이스가드 전체 내비게이션"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#00050D] border-l border-gold/25 flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="px-6 md:px-8 py-6 border-b border-white/10 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex flex-col"
                >
                  <span className="font-cinzel text-xl font-black text-gold-gradient tracking-[0.15em] uppercase">
                    ACE GUARD
                  </span>
                  <span className="text-[11px] text-white/60 mt-1">
                    경찰청 허가 제2088호 경호전문법인
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label="메뉴 닫기"
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-gold hover:border-gold transition-colors flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Accordion Menu List */}
              <div className="flex-1 overflow-y-auto custom-scrollbar px-6 md:px-8 py-6 divide-y divide-white/10">
                {MENU_ITEMS.map((item) => {
                  const active = isRouteActive(item.path);
                  const isExpanded = expandedId === item.id;

                  if (!item.children) {
                    return (
                      <div key={item.id} className="py-4">
                        <Link
                          to={item.path}
                          onClick={() => setIsDrawerOpen(false)}
                          className={`flex items-center justify-between group ${
                            active ? 'text-gold' : 'text-white hover:text-gold'
                          } transition-colors`}
                        >
                          <div>
                            <span className="block font-cinzel text-[10px] tracking-[0.25em] text-gold/70 uppercase">
                              {item.eng}
                            </span>
                            <span className="text-lg font-bold tracking-tight">{item.name}</span>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div key={item.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => toggleAccordion(item.id)}
                        aria-expanded={isExpanded}
                        className={`w-full flex items-center justify-between text-left cursor-pointer group ${
                          active || isExpanded ? 'text-gold' : 'text-white hover:text-gold'
                        } transition-colors`}
                      >
                        <div>
                          <span className="block font-cinzel text-[10px] tracking-[0.25em] text-gold/70 uppercase">
                            {item.eng}
                          </span>
                          <span className="text-lg font-bold tracking-tight">{item.name}</span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180 text-gold' : 'text-white/40 group-hover:text-gold'
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 pl-3 border-l border-gold/30 space-y-1.5">
                              {item.children.map((sub) => {
                                const subActive = pathname === sub.path;
                                return (
                                  <li key={sub.path}>
                                    <Link
                                      to={sub.path}
                                      onClick={() => setIsDrawerOpen(false)}
                                      className={`block py-1.5 px-2.5 rounded-lg text-sm transition-colors ${
                                        subActive
                                          ? 'text-gold bg-gold/10 font-bold'
                                          : 'text-white/70 hover:text-white hover:bg-white/5'
                                      }`}
                                    >
                                      {sub.name}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div className="px-6 md:px-8 py-5 border-t border-white/10 bg-black/60 text-xs text-white/60 space-y-1">
                <p className="text-gold font-bold">24시간 긴급 경호 상담</p>
                <p>대표전화 02-3018-9400 | 긴급상담 010-2276-0258</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
