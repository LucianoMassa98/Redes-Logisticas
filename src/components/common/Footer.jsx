import React from 'react';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/constants.js';

export const Footer = ({ onOpenPrivacy }) => {
  return (
    <footer id="contacto" className="bg-black text-primary-300 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Empresa */}
          <div className="space-y-4">
            <a href="#" aria-label={COMPANY_CONFIG.name} className="inline-block">
              <div className="h-24 w-32 overflow-hidden flex items-center justify-center">
                <img
                  src="/logotipo.jpeg"
                  alt={COMPANY_CONFIG.name}
                  className="h-[158%] w-auto max-w-none object-contain mix-blend-lighten"
                />
              </div>
            </a>
            <p className="text-sm text-primary-400 leading-relaxed">
              Instalación y mantenimiento de internet satelital Starlink, cámaras inalámbricas Wi-Fi (eléctricas o solares) y redes seguras para casas, comercios y fincas.
            </p>
          </div>

          {/* Col 2: Servicios */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-2.5 text-sm text-primary-400">
              <li><a href="#servicios" className="hover:text-brand-400 transition-colors">Instalación de internet satelital Starlink</a></li>
              <li><a href="#servicios" className="hover:text-secondary-400 transition-colors">Cámaras inalámbricas Wi-Fi (eléctricas o solares)</a></li>
              <li><a href="#servicios" className="hover:text-brand-400 transition-colors">Venta y compra asistida (Mercado Libre)</a></li>
            </ul>
          </div>

          {/* Col 3: Contacto */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-3 text-sm text-primary-400">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`tel:${COMPANY_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-secondary-400 shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary-400 transition-colors"
                >
                  Atención por WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.address} ({COMPANY_CONFIG.defaultLocality})</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-wider">Legal</h4>
            <p className="text-xs text-primary-400 leading-relaxed mb-4">
              Equipamiento homologado y soporte técnico calificado. La suscripción al servicio satelital Starlink se rige por las condiciones del proveedor oficial.
            </p>
            <button
              onClick={onOpenPrivacy}
              className="text-xs font-semibold text-secondary-400 hover:text-secondary-300 underline block"
            >
              Política de Privacidad
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-primary-500 gap-4">
          <p>© {new Date().getFullYear()} {COMPANY_CONFIG.name}. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <button onClick={onOpenPrivacy} className="hover:text-white transition-colors">
              Privacidad
            </button>
            <a href="#solicitar-presupuesto" className="hover:text-white transition-colors">
              Presupuesto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
