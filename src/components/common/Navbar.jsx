import React, { useState } from 'react';
import { Menu, X, MessageSquare, PhoneCall } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/constants.js';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Aplicaciones', href: '#clientes' },
    { label: 'Ventajas', href: '#beneficios' },
    { label: 'Proceso', href: '#como-funciona' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-dark border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            aria-label={COMPANY_CONFIG.name}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="h-[68px] w-24 sm:w-28 overflow-hidden flex items-center justify-center">
              <img
                src="/logotipo.jpeg"
                alt={COMPANY_CONFIG.name}
                className="h-[155%] w-auto max-w-none object-contain mix-blend-lighten group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <span className="sr-only">{COMPANY_CONFIG.name}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-medium text-primary-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-secondary-300 bg-secondary-500/15 hover:bg-secondary-600 hover:text-white border border-secondary-500/35 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#solicitar-presupuesto"
              onClick={(e) => handleScroll(e, '#solicitar-presupuesto')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-black bg-brand-400 hover:bg-brand-300 shadow-md shadow-brand-500/20 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Presupuesto</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-secondary-400 bg-secondary-500/15 border border-secondary-500/30"
              aria-label="Contactar por WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-primary-300 hover:text-white hover:bg-white/10"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-primary-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#solicitar-presupuesto"
              onClick={(e) => handleScroll(e, '#solicitar-presupuesto')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-base font-bold text-black bg-brand-400 hover:bg-brand-300 shadow-md"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Solicitar presupuesto</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
