import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Phone } from 'lucide-react';

const KakaoFloatingButton: React.FC = () => {
  const navigate = useNavigate();

  const handleConsultClick = () => {
    const contactEl = document.getElementById('contact-section');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact-section');
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      <button
        type="button"
        onClick={handleConsultClick}
        aria-label="문자 상담"
        className="flex items-center justify-center w-12 h-12 bg-[#D4AF37] text-black rounded-full font-bold shadow-lg shadow-[#D4AF37]/20 hover:scale-110 transition-transform group relative cursor-pointer"
      >
        <Phone size={20} />
        <span className="absolute right-14 bg-black/80 text-[#D4AF37] text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          문자 상담
        </span>
      </button>
      <a
        href="http://pf.kakao.com/_jDrEG/chat"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="카톡 상담"
        className="flex items-center justify-center w-12 h-12 bg-[#FEE500] text-black rounded-full font-bold shadow-lg hover:scale-110 transition-transform group relative"
      >
        <MessageSquare size={20} fill="currentColor" />
        <span className="absolute right-14 bg-black/80 text-[#FEE500] text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          카톡 상담
        </span>
      </a>
    </div>
  );
};

export default KakaoFloatingButton;
