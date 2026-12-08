import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-black text-white min-h-[720px] sm:min-h-[760px] md:min-h-[640px] lg:min-h-[700px] flex items-start md:items-center pb-80 sm:pb-96 md:py-24">
      {/* Imagen de fondo Desktop */}
      <img
        src="/hero_desktop.jpeg"
        alt="Técnico de Solink instalando Starlink y cámaras de seguridad solares"
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-[72%_center] scale-[1.01] select-none pointer-events-none"
      />

      {/* Imagen de fondo Mobile (encuadrada para dejar visible al técnico y equipos debajo del texto) */}
      <img
        src="/hero_movil.jpeg"
        alt="Técnico de Solink con antena Starlink y cámara de seguridad solar"
        className="block md:hidden absolute inset-0 w-full h-full object-cover object-[center_78%] select-none pointer-events-none"
      />

      {/* Capa base gris/oscura muy suave solo en desktop */}
      <div className="hidden md:block absolute inset-0 bg-primary-900/25 pointer-events-none" />

      {/* Degradado direccional Desktop (oscurece izquierda para texto, deja nítida la derecha) */}
      <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/90 via-primary-950/60 via-35% to-transparent pointer-events-none" />

      {/* Degradado superior Mobile (compacto arriba para mostrar mucho más la imagen) */}
      <div className="block md:hidden absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-black/95 via-black/70 via-55% to-transparent pointer-events-none" />

      {/* Degradado inferior muy sutil para transición limpia */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />

      {/* Halos ambientales sutiles de marca (amarillo y verde) */}
      <div className="absolute -left-24 top-1/4 w-[360px] h-[360px] bg-brand-500/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-1/4 top-12 md:top-auto md:bottom-0 w-[300px] h-[220px] bg-secondary-500/12 rounded-full blur-3xl pointer-events-none" />

      {/* Contenido principal */}
      <div className="relative z-10 w-full pt-6 pb-4 md:py-0">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto md:mx-0 md:rounded-3xl md:bg-black/45 md:backdrop-blur-md md:border md:border-white/10 md:p-8 lg:p-10 md:shadow-2xl md:shadow-black/70 text-center md:text-left space-y-3.5 md:space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-500/15 backdrop-blur-sm border border-secondary-500/35 text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-secondary-300">
              <span className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-400" />
              <span>Internet & Seguridad</span>
            </div>

            {/* Título corto */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-md">
              Starlink y{' '}
              <span className="text-brand-400">Cámaras Solares</span>
            </h1>

            {/* Subtítulo conciso */}
            <p className="text-xs sm:text-base lg:text-lg text-primary-100/95 leading-relaxed drop-shadow-sm">
              Instalación y mantenimiento de internet satelital y cámaras de seguridad.
              Redes seguras para casas, edificios y fincas.
            </p>

            {/* Botones de acción con transparencia y desenfoque */}
            <div className="flex flex-row items-center md:items-start justify-center md:justify-start gap-2.5 sm:gap-3 pt-1">
              <a
                href="#solicitar-presupuesto"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-base font-bold text-black bg-brand-400/75 hover:bg-brand-400/95 backdrop-blur-md border border-brand-300/60 shadow-lg shadow-brand-500/20 transition-all"
              >
                <span>Presupuesto</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>

              <a
                href="#servicios"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-base font-semibold text-white bg-black/30 hover:bg-secondary-500/25 backdrop-blur-md border border-white/25 hover:border-secondary-400/60 transition-all"
              >
                <span>Ver servicios</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
