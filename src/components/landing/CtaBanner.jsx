import React from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/constants.js';

export const CtaBanner = () => {
  return (
    <section className="py-16 bg-black text-white relative overflow-hidden border-t border-white/10">
      <div className="absolute -right-24 -bottom-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -top-24 w-72 h-72 bg-secondary-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2.5 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Conectividad Starlink y seguridad solar a medida
            </h3>
            <p className="text-sm sm:text-base text-primary-300">
              Solicitá tu presupuesto sin cargo para casas, comercios y fincas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
            <a
              href="#solicitar-presupuesto"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-black bg-brand-400 hover:bg-brand-300 shadow-lg shadow-brand-500/20 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-black" />
              <span>Pedir presupuesto</span>
            </a>

            <a
              href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-secondary-600 hover:bg-secondary-500 shadow-lg shadow-secondary-950/40 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
