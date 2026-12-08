import React from 'react';
import {
  ClipboardList,
  Search,
  FileCheck,
  CheckCircle2,
  Check,
  Clock,
  ArrowRight,
} from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: ClipboardList,
    estimate: 'Respuesta rápida',
    title: 'Relevamiento y Consulta',
    description:
      'Nos contás qué necesitás proteger o conectar (casa, finca, comercio u obra) y nos compartís ubicación o fotos del lugar.',
    deliverable: 'Definición inicial de cobertura y alcance',
  },
  {
    number: '02',
    icon: Search,
    estimate: '24 hs',
    title: 'Diagnóstico Técnico',
    description:
      'Evaluamos obstrucciones satelitales para Starlink, puntos ciegos de vigilancia, señal 4G/Wi-Fi y exposición solar del predio.',
    deliverable: 'Visita técnica en sitio si el proyecto lo requiere',
  },
  {
    number: '03',
    icon: FileCheck,
    estimate: 'Sin cargos ocultos',
    title: 'Propuesta Llave en Mano',
    description:
      'Recibís un presupuesto cerrado con el detalle exacto de antenas, cámaras solares, soportes, cableado estructurado y plazos.',
    deliverable: 'Opciones escalables según presupuesto y autonomía',
  },
  {
    number: '04',
    icon: CheckCircle2,
    estimate: 'Garantía y soporte',
    title: 'Instalación y Puesta en Marcha',
    description:
      'Realizamos el montaje en altura, fijación segura, configuración de apps en tu celular y pruebas de rendimiento en vivo.',
    deliverable: 'Capacitación de uso y soporte técnico post-instalación',
  },
];

export const ProcessSection = () => {
  const handleScrollToQuote = (e) => {
    e.preventDefault();
    const target = document.getElementById('solicitar-presupuesto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="como-funciona"
      aria-labelledby="process-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFA] text-[#0B0B0B] border-t border-neutral-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-12 lg:mb-16">

          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0B] tracking-tight"
          >
            Cómo trabajamos
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Un proceso claro y sin sorpresas: desde el relevamiento técnico hasta dejar tu red y cámaras operando al 100%.
          </p>
        </div>

        {/* Timeline + Grilla de 4 Pasos */}
        <div className="relative">
          {/* Conector horizontal de progreso (Desktop lg+) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-1 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FACC15] via-70% to-[#22C55E] opacity-90"
          />

          {/* Conector vertical de progreso (Mobile / Tablet < lg) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-[19px] w-0.5 rounded-full bg-gradient-to-b from-[#FACC15] via-[#FACC15] via-75% to-[#22C55E]"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isFinal = idx === STEPS.length - 1;

              return (
                <li
                  key={step.number}
                  className="relative pl-12 lg:pl-0 flex flex-col"
                >
                  {/* Nodo indicador sobre el timeline */}
                  <div className="absolute left-0 top-5 lg:static lg:flex lg:justify-center lg:mb-6">
                    <div
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-extrabold border-4 border-[#FAFAFA] shadow-md transition-transform duration-300 ${isFinal
                          ? 'bg-[#22C55E] text-[#0B0B0B] ring-4 ring-[#22C55E]/20'
                          : 'bg-[#FACC15] text-[#0B0B0B] ring-4 ring-[#FACC15]/20'
                        }`}
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Tarjeta del paso */}
                  <article
                    className={`relative flex-1 flex flex-col justify-between p-6 rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden ${isFinal
                        ? 'border-emerald-500/40 shadow-[0_12px_32px_-12px_rgba(34,197,94,0.28)] hover:border-emerald-500/70'
                        : 'border-neutral-200/80 shadow-sm hover:border-[#FACC15]/80'
                      }`}
                  >
                    {/* Brillo sutil verde en el paso final */}
                    {isFinal && (
                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#22C55E]/15 blur-2xl pointer-events-none"
                      />
                    )}

                    <div className="relative space-y-4">
                      {/* Fila superior: badge número + tiempo estimado + ícono */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${isFinal
                                ? 'bg-emerald-500/15 text-emerald-700'
                                : 'bg-[#0B0B0B] text-[#FACC15]'
                              }`}
                          >
                            {step.number}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${isFinal
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200/80'
                              }`}
                          >
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>{step.estimate}</span>
                          </span>
                        </div>

                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${isFinal
                              ? 'bg-[#22C55E] text-[#0B0B0B]'
                              : 'bg-[#FACC15] text-[#0B0B0B]'
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Título y descripción */}
                      <div className="space-y-2">
                        <h3 className="text-lg font-extrabold text-[#0B0B0B] leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Entregable / detalle clave */}
                    <div
                      className={`relative mt-5 pt-4 border-t flex items-start gap-2.5 text-xs font-semibold ${isFinal
                          ? 'border-emerald-100 text-emerald-900'
                          : 'border-neutral-100 text-neutral-800'
                        }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isFinal
                            ? 'bg-[#22C55E]/20 text-emerald-700'
                            : 'bg-amber-400/20 text-amber-700'
                          }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span className="leading-snug">{step.deliverable}</span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Cierre con CTA integrado */}
        <div className="mt-10 lg:mt-14 rounded-2xl bg-[#0B0B0B] text-white p-6 sm:p-7 border border-neutral-800 shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#FACC15]/15 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -left-12 -bottom-12 w-44 h-44 rounded-full bg-[#22C55E]/15 blur-3xl pointer-events-none"
          />

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <div className="space-y-1">
              <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                ¿Listo para dar el primer paso?
              </p>
              <p className="text-xs sm:text-sm text-neutral-400">
                Seleccioná los servicios que necesitás y recibí asesoramiento técnico sin compromiso.
              </p>
            </div>

            <a
              href="#solicitar-presupuesto"
              onClick={handleScrollToQuote}
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-[#0B0B0B] bg-[#FACC15] hover:bg-[#fde047] shadow-lg shadow-[#FACC15]/20 transition-all hover:-translate-y-0.5"
            >
              <span>Solicitar presupuesto</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
