import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactSection } from './components/ContactSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const handleRequestServiceInquiry = useCallback((serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const target = document.getElementById('uzklausa');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClearPreselected = useCallback(() => {
    setPreselectedService(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#181716] flex flex-col">
      <a
        href="#pagrindinis-turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#181716] focus:text-[#FAF7F1] focus:text-sm"
      >
        Pereiti prie turinio
      </a>

      <Header />

      <main id="pagrindinis-turinys" className="flex-1">
        <HeroSection />
        <ServicesSection onRequestServiceInquiry={handleRequestServiceInquiry} />
        <AboutSection />
        <CraftsmanshipSection />
        <WhyUsSection />
        <ProcessSection />
        <GallerySection />
        <BeforeAfterSection />
        <ReviewsSection />
        <InquirySection
          preselectedService={preselectedService}
          onClearPreselected={handleClearPreselected}
        />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
