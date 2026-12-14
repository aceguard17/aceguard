/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import PortfolioPage from './components/PortfolioPage';
import PortfolioDetailPage from './components/PortfolioDetailPage';
import ExpertisePage from './components/ExpertisePage';
import FaqPage from './components/FaqPage';
import ColumnPage from './components/ColumnPage';
import ColumnDetailPage from './components/ColumnDetailPage';
import AdminPage from './components/AdminPage';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* 회사소개 및 하위 페이지 */}
          <Route path="/about" element={<AboutPage section="overview" />} />
          <Route path="/about/greeting" element={<AboutPage section="greeting" />} />
          <Route path="/about/brand-philosophy" element={<AboutPage section="brand-philosophy" />} />
          <Route path="/about/certifications" element={<AboutPage section="certifications" />} />
          <Route path="/about/media-mou" element={<AboutPage section="media-mou" />} />
          <Route path="/about/history" element={<AboutPage section="history" />} />

          {/* 경호서비스 및 하위 페이지 */}
          <Route path="/services" element={<ServicesPage section="overview" />} />
          <Route
            path="/services/personal-protection"
            element={<ServicesPage section="personal-protection" />}
          />
          <Route path="/services/event-security" element={<ServicesPage section="event-security" />} />
          <Route
            path="/services/exhibition-security"
            element={<ServicesPage section="exhibition-security" />}
          />
          <Route
            path="/services/international-security"
            element={<ServicesPage section="international-security" />}
          />
          <Route
            path="/services/corporate-security"
            element={<ServicesPage section="corporate-security" />}
          />
          <Route path="/services/process" element={<ServicesPage section="process" />} />
          <Route path="/services/pricing" element={<ServicesPage section="pricing" />} />

          {/* 수행실적 (/case) */}
          <Route path="/case" element={<PortfolioPage />} />
          <Route path="/case/:slug" element={<PortfolioDetailPage />} />

          {/* 경호 전문성 (/expertise) */}
          <Route path="/expertise" element={<ExpertisePage section="overview" />} />
          <Route path="/expertise/training" element={<ExpertisePage section="training" />} />
          <Route path="/expertise/management" element={<ExpertisePage section="management" />} />

          {/* FAQ (/faq) */}
          <Route path="/faq" element={<FaqPage />} />

          {/* 가이드 칼럼 (/guide) */}
          <Route path="/guide" element={<ColumnPage />} />
          <Route path="/guide/:slug" element={<ColumnDetailPage />} />

          {/* 관리자 (/admin) */}
          <Route path="/admin" element={<AdminPage />} />

          {/* 폴백 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
