import React, { useState, useRef } from 'react';
import { Home, Store, Tractor, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

const CLIENTS = [
  {
    id: '01',
    icon: Home,
    title: 'Casas y departamentos',
    shortLabel: 'Hogar',
    description:
      'Red segura para distribuir Starlink en toda la vivienda y cámaras de seguridad para proteger accesos y perímetros.',
    tag: 'Residencial',
    highlights: ['Wi-Fi estable', 'Acceso desde celular'],
    accent: 'brand',
  },
  {
    id: '02',
    icon: Store,
    title: 'Comercios y Empresas',
    shortLabel: 'Comercio',
    description:
      'Conectividad satelital confiable con red protegida para cobros, operación diaria y vigilancia solar continua.',
    tag: 'Comercial',
    highlights: ['Red protegida', 'Monitoreo 24/7'],
    accent: 'brand',
  },
  {
    id: '03',
    icon: Tractor,
    title: 'Fincas y Campos',
    shortLabel: 'Rural',
    description:
      'Internet Starlink y cámaras de seguridad para campos, galpones y zonas rurales.',
    tag: 'Rural',
    highlights: ['Autonomía solar', 'Cobertura remota'],
    accent: 'secondary',
  },
];

const ClientCard = ({ client }) => {
  const Icon = client.icon;
  const isGreen = client.accent === 'secondary';

  return (
    <div className="h-full flex flex-col rounded-3xl bg-white border border-primary-200/90 shadow-sm hover:shadow-2xl hover:border-secondary-500/50 transition-all duration-300 md:hover:-translate-y-1.5 overflow-hidden group">
      {/* Escenario visual moderno con ícono protagonista */}
      <div className="relative h-44 sm:h-48 lg:h-52 bg-black flex items-center justify-center overflow-hidden">
        {/* Retícula técnica sutil */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Halo luminoso detrás del ícono */}
        <div
          className={`absolute w-40 h-40 rounded-full blur-3xl pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-80 ${isGreen ? 'bg-secondary-500/30' : 'bg-brand-400/25'
            }`}
        />

        {/* Silueta gigante decorativa en esquina */}
        <Icon
          className={`absolute -right-6 -bottom-6 w-36 h-36 pointer-events-none opacity-[0.06] ${isGreen ? 'text-secondary-400' : 'text-brand-400'
            }`}
          strokeWidth={1.2}
        />

        {/* Número y etiqueta superior */}
        <div className="absolute inset-x-5 top-4 flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-primary-500 tracking-widest">
            {client.id}
          </span>
          <span
            className={`text-[11px] font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${isGreen
              ? 'bg-secondary-500/15 text-secondary-300 border-secondary-500/35'
              : 'bg-brand-400/15 text-brand-300 border-brand-400/35'
              }`}
          >
            {client.tag}
          </span>
        </div>

        {/* Ícono protagonista central */}
        <div
          className={`relative z-10 w-24 h-24 lg:w-28 lg:h-28 rounded-3xl flex items-center justify-center border shadow-2xl transition-transform duration-300 group-hover:scale-110 ${isGreen
            ? 'bg-secondary-500/15 border-secondary-400/40 text-secondary-400 shadow-secondary-500/20'
            : 'bg-brand-400/15 border-brand-400/40 text-brand-400 shadow-brand-500/20'
            }`}
        >
          <Icon className="w-12 h-12 lg:w-14 lg:h-14" strokeWidth={1.75} />
        </div>
      </div>

      {/* Contenido inferior limpio */}
      <div className="p-5 sm:p-6 lg:p-7 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-xl lg:text-2xl font-extrabold text-black tracking-tight">
            {client.title}
          </h3>
          <p className="text-xs sm:text-sm text-primary-600 leading-relaxed">
            {client.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-primary-100">
          {client.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-primary-50 border border-primary-200/80 text-primary-700"
            >
              <ShieldCheck
                className={`w-3.5 h-3.5 ${isGreen ? 'text-secondary-600' : 'text-brand-600'}`}
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const TargetClients = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(null);
  const totalSlides = CLIENTS.length;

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
    <section
      id="clientes"
      className="min-h-[calc(100svh-5rem)] flex flex-col justify-center py-8 sm:py-12 lg:py-16 bg-primary-50 text-black border-t border-primary-100"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-10 lg:mb-12">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black tracking-tight">
            Servicio técnico seguro y eficiente
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-primary-500 leading-relaxed">
            Adaptamos cada instalación al entorno y nivel de cobertura y seguridad que necesitás.
          </p>
        </div>

        {/* Versión Móvil (< md): selector por pestañas + carrusel táctil en una pantalla */}
        <div className="md:hidden space-y-3.5">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white border border-primary-200/80 shadow-sm">
            {CLIENTS.map((client, idx) => {
              const Icon = client.icon;
              const isActive = idx === activeSlide;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${isActive
                    ? 'bg-black text-brand-400 shadow-sm'
                    : 'text-primary-600 hover:text-black'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{client.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div
            className="overflow-hidden rounded-3xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {CLIENTS.map((client) => (
                <div key={client.id} className="w-full shrink-0 px-0.5">
                  <ClientCard client={client} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Anterior"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-primary-200 text-black active:scale-95 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-2">
              {CLIENTS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Ver ${c.title}`}
                  className={`h-2 rounded-full transition-all ${idx === activeSlide ? 'w-7 bg-black' : 'w-2 bg-primary-300'
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-black text-brand-400 active:scale-95 transition-all"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Versión Escritorio / Tablet (>= md): 3 cards modernas en una pantalla */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {CLIENTS.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
};
