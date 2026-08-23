import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { BackToTop } from './components/common/BackToTop';
import { WhatsAppWidget } from './components/common/WhatsAppWidget';
import { MobileStickyBar } from './components/common/MobileStickyBar';
import { LoadingScreen } from './components/common/LoadingScreen';
import { ProjectModal } from './components/common/ProjectModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PricingPage } from './pages/PricingPage';
import { ProcessPage } from './pages/ProcessPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';
import { AdminPage } from './pages/AdminPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';
import { PaymentDeliveryPolicyPage } from './pages/PaymentDeliveryPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { ProjectItem } from './types';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function MainLayout({ onSelectProject }: { onSelectProject: (p: ProjectItem) => void }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-500/20 selection:text-blue-900 relative font-sans antialiased">
      <ScrollProgress />
      <ScrollToTopOnNavigate />
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage onSelectProject={onSelectProject} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/portfolio"
            element={<PortfolioPage onSelectProject={onSelectProject} />}
          />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-quote" element={<QuotePage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order" element={<CheckoutPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/track" element={<TrackOrderPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/payment-delivery-policy" element={<PaymentDeliveryPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
      <WhatsAppWidget />
      <MobileStickyBar />
    </div>
  );
}

export default function App() {
  const [initialLoading, setInitialLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SiteProvider>
      <BrowserRouter>
        {initialLoading && <LoadingScreen />}
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<MainLayout onSelectProject={setSelectedProject} />} />
        </Routes>

        {/* Global Case Study Lightbox Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </BrowserRouter>
    </SiteProvider>
  );
}
