import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: '¿Ofrecen instalación y mantenimiento de Starlink?',
      a: 'Sí. Realizamos montaje profesional en altura, sellado estanco, configuración de red segura y mantenimiento técnico. Si necesitás adquirir el equipo, te pasamos enlace de afiliado de Mercado Libre o gestionamos compra asistida con comisión por venta.',
    },
    {
      q: '¿Cómo instalan una red segura para distribuir Starlink?',
      a: 'Configuramos la infraestructura de red (cableado, routers y puntos de acceso Wi-Fi) con parámetros de seguridad, contraseñas y segmentación para llevar conexión estable a casas, comercios y fincas.',
    },
    {
      q: '¿Cómo funcionan las cámaras inalámbricas Wi-Fi con panel solar o alimentación eléctrica?',
      a: 'Instalamos cámaras Wi-Fi con cableado eléctrico convencional o modelos con panel solar y batería de litio que operan incluso varios días nublados, siempre con monitoreo remoto en vivo desde tu celular.',
    },
    {
      q: '¿Puedo pedir mantenimiento si ya tengo un equipo instalado?',
      a: 'Sí. Realizamos revisiones técnicas, reubicación de antenas, mejora de fijaciones y optimización de señal tanto para Starlink como para sistemas de seguridad solares.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white text-black border-t border-primary-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-brand-700 uppercase bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
            Preguntas Frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Dudas habituales
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl bg-primary-50 border overflow-hidden transition-all ${
                  isOpen ? 'border-secondary-500/45 shadow-sm' : 'border-primary-200/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-black flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-secondary-600' : 'text-brand-600'}`} />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-secondary-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-sm text-primary-600 leading-relaxed border-t border-primary-200/60 bg-white">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
