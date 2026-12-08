import React from 'react';
import { Award, Wrench, Shield, Headphones } from 'lucide-react';

export const BenefitsSection = () => {
  const benefits = [
    {
      icon: Award,
      title: 'Equipamiento Confiable',
      description: 'Antenas de seguridad solares, soportes reforzados para Starlink y equipamiento de red preparado para exterior.',
    },
    {
      icon: Wrench,
      title: 'Instalación Prolija',
      description: 'Fijaciones firmes en altura, cableado ordenado y pasamuros sellados contra filtraciones y tormentas.',
    },
    {
      icon: Shield,
      title: 'Red Segura',
      description: 'Configuración protegida de tu red para distribuir Starlink con estabilidad y control de accesos.',
    },
    {
      icon: Headphones,
      title: 'Mantenimiento Técnico',
      description: 'Soporte post-instalación, ajustes preventivos y asistencia directa para que todo funcione sin cortes.',
    },
  ];

  return (
    <section id="beneficios" className="py-20 bg-white text-black border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-secondary-700 uppercase bg-secondary-50 px-3.5 py-1.5 rounded-full border border-secondary-200">
            Ventajas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Servicio técnico directo y confiable
          </h2>
          <p className="text-base text-primary-500">
            Cuidamos cada detalle desde el asesoramiento inicial hasta el mantenimiento periódico.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            const isGreen = idx % 2 === 1;
            return (
              <div
                key={b.title}
                className="p-6 rounded-2xl bg-primary-50 border border-primary-200/70 hover:border-secondary-500/40 hover:bg-white hover:shadow-md transition-all space-y-3"
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-black flex items-center justify-center ${
                    isGreen ? 'text-secondary-400' : 'text-brand-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-black">{b.title}</h3>
                <p className="text-xs text-primary-500 leading-relaxed">{b.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
