import React from 'react';
import { ClipboardList, Search, FileCheck, CheckCircle2 } from 'lucide-react';

export const ProcessSection = () => {
  const steps = [
    {
      number: '01',
      icon: ClipboardList,
      title: 'Consulta',
      description: 'Nos indicás si buscás Starlink, antenas solares o una red segura.',
    },
    {
      number: '02',
      icon: Search,
      title: 'Evaluación',
      description: 'Revisamos ubicación, línea de vista satelital y alcance requerido.',
    },
    {
      number: '03',
      icon: FileCheck,
      title: 'Presupuesto',
      description: 'Recibís una cotización clara con equipamiento y tiempos de entrega.',
    },
    {
      number: '04',
      icon: CheckCircle2,
      title: 'Instalación y Soporte',
      description: 'Montamos, configuramos tu red segura y brindamos mantenimiento.',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-primary-50 text-black border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-brand-700 uppercase bg-white px-3.5 py-1.5 rounded-full border border-primary-200">
            Proceso
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Cómo trabajamos
          </h2>
          <p className="text-base text-primary-500">
            Simple, rápido y con seguimiento técnico en cada etapa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isFinal = idx === steps.length - 1;
            return (
              <div
                key={step.number}
                className={`p-6 rounded-2xl bg-white border hover:shadow-md transition-all space-y-4 ${
                  isFinal
                    ? 'border-secondary-200 hover:border-secondary-500/60'
                    : 'border-primary-200/80 hover:border-brand-500/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-3xl font-black font-mono ${isFinal ? 'text-secondary-200' : 'text-primary-200'}`}>
                    {step.number}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
                      isFinal ? 'bg-secondary-500 text-black' : 'bg-brand-400 text-black'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black">{step.title}</h3>
                  <p className="text-xs text-primary-500 mt-1.5 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
