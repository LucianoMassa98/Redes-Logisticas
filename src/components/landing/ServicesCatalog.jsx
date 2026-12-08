import React from 'react';
import { Camera, SunMedium, Wifi, Check, ArrowRight, Info, ShoppingBag, ExternalLink } from 'lucide-react';
import { INITIAL_SERVICES, SERVICE_CODES } from '../../config/constants.js';

const StarlinkMark = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Trayectoria satelital minimalista estilo Starlink */}
    <path
      d="M10 48C17 27 33 15 54 12"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M18 52C26 36 39 26 56 22"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeOpacity="0.45"
    />
    <circle cx="52" cy="12.5" r="3" fill="currentColor" />
  </svg>
);

export const ServicesCatalog = ({ onSelectService }) => {
  const handleSelect = (serviceCode) => {
    if (onSelectService) {
      onSelectService(serviceCode);
    }
    const element = document.getElementById('solicitar-presupuesto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicios" className="py-20 lg:py-24 bg-white text-black border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-brand-700 uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
            Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Instalación, mantenimiento y compra asistida
          </h2>
          <p className="text-base text-primary-500 leading-relaxed">
            Instalación profesional de Starlink y cámaras inalámbricas Wi-Fi, más asistencia para adquirir tus equipos si los necesitás.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {INITIAL_SERVICES.map((service) => {
            const isStarlink = service.code === SERVICE_CODES.STARLINK;
            const isCamera = service.code === SERVICE_CODES.CAMARAS_SOLARES;
            const isSales = service.code === SERVICE_CODES.REDES_CONECTIVIDAD;

            return (
              <div
                key={service.code}
                className="flex flex-col justify-between rounded-3xl bg-white border border-primary-200/80 shadow-sm hover:shadow-xl hover:border-secondary-500/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                {/* Header Banner (Negro + acento Amarillo / Verde) */}
                <div className="p-6 bg-black text-white relative overflow-hidden">
                  <div
                    className={`absolute -right-8 -top-8 w-28 h-28 rounded-full blur-2xl pointer-events-none ${
                      isCamera ? 'bg-secondary-500/25' : 'bg-brand-400/25'
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-5">
                    {isStarlink && (
                      <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/15">
                        <StarlinkMark className="w-5 h-5 text-brand-400" />
                        <span className="text-[11px] font-bold tracking-[0.24em] text-white uppercase">
                          STARLINK
                        </span>
                      </div>
                    )}

                    {isCamera && (
                      <div className="inline-flex items-center gap-1.5">
                        <div className="w-10 h-10 rounded-xl bg-secondary-500/15 border border-secondary-500/35 text-secondary-400 flex items-center justify-center">
                          <Camera className="w-5 h-5" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-brand-400/15 border border-brand-400/30 text-brand-400 flex items-center justify-center">
                          <SunMedium className="w-4 h-4" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/15 text-primary-200 flex items-center justify-center">
                          <Wifi className="w-4 h-4" />
                        </div>
                      </div>
                    )}

                    {isSales && (
                      <div className="inline-flex items-center gap-1.5">
                        <div className="w-10 h-10 rounded-xl bg-brand-400/20 border border-brand-400/40 text-brand-400 flex items-center justify-center">
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-secondary-500/15 border border-secondary-500/35 text-secondary-400 flex items-center justify-center">
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      </div>
                    )}

                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-secondary-500/15 text-secondary-300 border border-secondary-500/30 shrink-0">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {service.name}
                  </h3>
                  <p className="text-xs text-primary-300 mt-1.5 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <p className="text-sm text-primary-600 leading-relaxed">
                      {service.longDescription}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-primary-100">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-primary-700 font-medium">
                          <span className="w-4 h-4 rounded-full bg-secondary-100 text-secondary-600 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    {isStarlink && (
                      <div className="p-3 rounded-xl bg-primary-50 border border-primary-200/80 text-primary-600 text-[11px] flex items-start gap-2">
                        <Info className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                        <span>
                          La activación del plan mensual de Starlink se realiza según condiciones y cobertura del proveedor oficial.
                        </span>
                      </div>
                    )}

                    {isSales && (
                      <div className="p-3 rounded-xl bg-brand-50 border border-brand-200 text-primary-800 text-[11px] flex items-start gap-2 leading-relaxed">
                        <ShoppingBag className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
                        <span>
                          Modalidad transparente: te compartimos el enlace de compra (afiliado de Mercado Libre) o gestionamos la compra asistida con comisión por venta.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Button Action */}
                  <div className="pt-4 border-t border-primary-100">
                    <button
                      onClick={() => handleSelect(service.code)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-black hover:bg-brand-400 hover:text-black transition-colors"
                    >
                      <span>{isSales ? 'Consultar compra asistida' : 'Solicitar información'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
