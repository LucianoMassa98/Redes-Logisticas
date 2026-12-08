import React, { useState, useRef } from 'react';
import { Check, ArrowRight, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { INITIAL_SERVICES, SERVICE_CODES } from '../../config/constants.js';

const getLogoFilterClass = (url) => {
  // Limpia el fondo cuadriculado claro de starlink-logo.webp y hik-logo.png sobre blanco
  if (url.includes('starlink-logo') || url.includes('hik-logo')) {
    return 'brightness-[1.09] contrast-[1.24] mix-blend-multiply';
  }
  return 'mix-blend-multiply';
};

const getLogoAlt = (url, fallback) => {
  if (url.includes('starlink')) return 'Starlink';
  if (url.includes('ezviz')) return 'EZVIZ';
  if (url.includes('hik')) return 'Hikvision';
  if (url.includes('gadnic')) return 'Gadnic';
  if (url.includes('ml-logo')) return 'Mercado Libre';
  return fallback;
};

const ServiceCard = ({ service, onSelect }) => {
  const isStarlink = service.code === SERVICE_CODES.STARLINK;
  const isCamera = service.code === SERVICE_CODES.CAMARAS_SOLARES;
  const isSales = service.code === SERVICE_CODES.REDES_CONECTIVIDAD;
  const logos = (service.urls || []).filter(Boolean);

  return (
    <div className="h-full flex flex-col justify-between rounded-3xl bg-white border border-primary-200/90 shadow-sm hover:shadow-xl hover:border-secondary-500/50 transition-all duration-300 overflow-hidden">
      {/* Parte superior con imágenes de marca */}
      <div className="relative h-24 sm:h-28 bg-white px-5 flex items-center justify-center border-b border-primary-100 overflow-hidden">
        {logos.length === 1 ? (
          <img
            src={logos[0]}
            alt={getLogoAlt(logos[0], service.name)}
            loading="lazy"
            className={`max-h-16 sm:max-h-20 max-w-[78%] w-auto object-contain ${getLogoFilterClass(logos[0])}`}
          />
        ) : (
          <div className="grid grid-cols-3 gap-3 items-center justify-items-center w-full">
            {logos.map((url) => (
              <img
                key={url}
                src={url}
                alt={getLogoAlt(url, service.name)}
                loading="lazy"
                className={`max-h-12 sm:max-h-14 w-full object-contain ${getLogoFilterClass(url)}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Banda de título negra con acento amarillo / verde */}
      <div className="px-5 py-3.5 bg-black text-white relative overflow-hidden">
        <div
          className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-2xl pointer-events-none ${
            isCamera ? 'bg-secondary-500/30' : 'bg-brand-400/25'
          }`}
        />
        <h3 className="text-lg font-bold tracking-tight text-white leading-snug relative">
          {service.name}
        </h3>
        <p className="text-[11px] sm:text-xs text-primary-300 mt-1 leading-snug relative line-clamp-2">
          {service.shortDescription}
        </p>
      </div>

      {/* Cuerpo compacto ajustado a una pantalla */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-3">
          <p className="text-xs sm:text-[13px] text-primary-600 leading-relaxed">
            {service.longDescription}
          </p>

          <ul className="space-y-1.5 pt-2.5 border-t border-primary-100">
            {service.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-primary-700 font-medium leading-snug">
                <span className="w-4 h-4 rounded-full bg-secondary-100 text-secondary-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {isStarlink && (
            <div className="px-2.5 py-2 rounded-xl bg-primary-50 border border-primary-200/80 text-primary-600 text-[10.5px] leading-snug flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />
              <span>
                El abono mensual de Starlink se activa según condiciones del proveedor oficial.
              </span>
            </div>
          )}
        </div>

        {/* Botón de acción */}
        <div className="pt-2.5 border-t border-primary-100">
          <button
            type="button"
            onClick={() => onSelect(service.code)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-black hover:bg-brand-400 hover:text-black transition-colors"
          >
            <span>{isSales ? 'Consultar compra asistida' : 'Solicitar información'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const ServicesCatalog = ({ onSelectService }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(null);

  const totalSlides = INITIAL_SERVICES.length;

  const handleSelect = (serviceCode) => {
    if (onSelectService) {
      onSelectService(serviceCode);
    }
    const element = document.getElementById('solicitar-presupuesto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="servicios" className="py-10 sm:py-12 lg:py-14 bg-white text-black border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado compacto */}
        <div className="text-center max-w-2xl mx-auto space-y-1.5 mb-5 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black tracking-tight">
            Nuestros servicios
          </h2>
          <p className="text-xs sm:text-sm text-primary-500 leading-relaxed">
            Instalación profesional de internet satelital y cámaras en entornos de red seguras para el hogar o trabajo.
          </p>
        </div>

        {/* Versión Móvil (< md): Carrusel táctil con pestañas sin scroll vertical */}
        <div className="md:hidden space-y-3">
          {/* Pestañas rápidas superiores */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-primary-50 border border-primary-200/80">
            {INITIAL_SERVICES.map((service, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={service.code}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all truncate ${
                    isActive
                      ? 'bg-black text-brand-400 shadow-sm'
                      : 'text-primary-600 hover:text-black'
                  }`}
                >
                  {service.shortLabel || service.name}
                </button>
              );
            })}
          </div>

          {/* Pista deslizable del carrusel */}
          <div
            className="overflow-hidden rounded-3xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {INITIAL_SERVICES.map((service) => (
                <div key={service.code} className="w-full shrink-0 px-0.5">
                  <ServiceCard service={service} onSelect={handleSelect} />
                </div>
              ))}
            </div>
          </div>

          {/* Controles inferiores del carrusel */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Servicio anterior"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-primary-50 border border-primary-200 text-black active:scale-95 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-2">
              {INITIAL_SERVICES.map((s, idx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Ver ${s.name}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSlide
                      ? 'w-7 bg-black'
                      : 'w-2 bg-primary-300'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente servicio"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-black text-brand-400 active:scale-95 transition-all"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Versión Escritorio / Tablet (>= md): 3 cards simultáneas en una sola pantalla */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {INITIAL_SERVICES.map((service) => (
            <ServiceCard key={service.code} service={service} onSelect={handleSelect} />
          ))}
        </div>
      </div>
    </section>
  );
};
