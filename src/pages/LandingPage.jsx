import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageSquare } from 'lucide-react';
import { Navbar } from '../components/common/Navbar.jsx';
import { Hero } from '../components/landing/Hero.jsx';
import { ServicesCatalog } from '../components/landing/ServicesCatalog.jsx';
import { TargetClients } from '../components/landing/TargetClients.jsx';
import { LeadCaptureForm } from '../components/landing/LeadCaptureForm.jsx';
import { ProcessSection } from '../components/landing/ProcessSection.jsx';
import { FaqSection } from '../components/landing/FaqSection.jsx';
import { CtaBanner } from '../components/landing/CtaBanner.jsx';
import { Footer } from '../components/common/Footer.jsx';
import { PrivacyPolicyModal } from '../components/common/PrivacyPolicyModal.jsx';
import { COMPANY_CONFIG } from '../config/constants.js';

export const LandingPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 380);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectServiceFromCatalog = (serviceCode) => {
    setSelectedService(serviceCode);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-brand-400 selection:text-black">
      {/* Barra fina de progreso de navegación */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-brand-400 to-secondary-400 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Header público */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Principal */}
        <Hero />

        {/* Catálogo de Servicios */}
        <ServicesCatalog onSelectService={handleSelectServiceFromCatalog} />

        {/* Casas, Comercios y Fincas */}
        <TargetClients />

        {/* Asistente Rápido de Cotización */}
        <LeadCaptureForm
          preselectedService={selectedService}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
        />

        {/* Proceso en 4 Pasos */}
        <ProcessSection />

        {/* Preguntas Frecuentes */}
        <FaqSection />

        {/* Banner CTA Final */}
        <CtaBanner />
      </main>

      {/* Footer comercial con datos configurables */}
      <Footer onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Accesos rápidos flotantes (Subir + WhatsApp) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Volver arriba"
          className={`w-10 h-10 rounded-full bg-black/85 hover:bg-black text-brand-400 border border-white/15 hover:border-brand-400/60 shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-300 ${
            showScrollTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <a
          href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chatear por WhatsApp"
          className="group relative w-12 h-12 rounded-full bg-secondary-600 hover:bg-secondary-500 text-white shadow-xl shadow-black/50 flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-secondary-400/40 animate-ping pointer-events-none"
            style={{ animationDuration: '2.6s' }}
          />
          <MessageSquare className="relative w-5 h-5" />
        </a>
      </div>

      {/* Modal de Política de Privacidad */}
      <PrivacyPolicyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
};
