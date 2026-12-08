import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle,
  MessageSquare,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  SunMedium,
  Wifi,
  ShoppingBag,
  Building2,
  Home,
  Store,
  Tractor,
  Sparkles,
  Camera,
  Satellite,
} from 'lucide-react';
import {
  INITIAL_SERVICES,
  SERVICE_CODES,
  COMPANY_CONFIG,
} from '../../config/constants.js';

const PLACE_TYPE_OPTIONS = [
  { id: 'Residencial', label: 'Residencial', subtitle: 'Casa o edificio', icon: Home },
  { id: 'Comercial', label: 'Comercial', subtitle: 'Local u oficina', icon: Store },
  { id: 'Rural', label: 'Rural', subtitle: 'Finca o campo', icon: Tractor },
];

const STARLINK_POWER_OPTIONS = [
  'Cableado eléctrico',
  'Autogestionado con carga solar',
  'Ambas (eléctrico + solar)',
  'Independiente con almacenamiento de carga',
];

const STARLINK_SIGNAL_OPTIONS = [
  'Sí, necesito replicar la señal',
  'No, solo punto principal',
  'Necesito asesoramiento',
];

const CAMERA_POWER_OPTIONS = [
  'Cableado eléctrico',
  'Paneles solares',
  'Ambas opciones',
];

const CAMERA_BRAND_OPTIONS = [
  'Gadnic (Hogar / Comercio simple)',
  'EZVIZ (Comercial Pro)',
  'Hikvision (Industrial)',
  'A definir con asesor',
];

const PURCHASE_MODE_OPTIONS = [
  'Enlace directo (Afiliado Mercado Libre)',
  'Compra asistida (con comisión por venta)',
];

const PURCHASE_ITEM_OPTIONS = [
  'Antena Starlink',
  'Cámaras de seguridad',
  'Soportes / Routers / Accesorios',
];

export const LeadCaptureForm = ({ preselectedService = null }) => {
  const [selectedServices, setSelectedServices] = useState(
    preselectedService ? [preselectedService] : [SERVICE_CODES.STARLINK]
  );
  const [placeTypes, setPlaceTypes] = useState(['Residencial']);
  const [starlinkPower, setStarlinkPower] = useState(STARLINK_POWER_OPTIONS[0]);
  const [starlinkReplicateSignal, setStarlinkReplicateSignal] = useState(STARLINK_SIGNAL_OPTIONS[0]);
  const [cameraPower, setCameraPower] = useState(CAMERA_POWER_OPTIONS[1]);
  const [cameraBrand, setCameraBrand] = useState(CAMERA_BRAND_OPTIONS[3]);
  const [purchaseMode, setPurchaseMode] = useState(PURCHASE_MODE_OPTIONS[0]);
  const [purchaseItems, setPurchaseItems] = useState(['Antena Starlink']);
  const [stepIndex, setStepIndex] = useState(0);

  const isStarlinkSelected = selectedServices.includes(SERVICE_CODES.STARLINK);
  const isCameraSelected = selectedServices.includes(SERVICE_CODES.CAMARAS_SOLARES);
  const isSalesSelected = selectedServices.includes(SERVICE_CODES.REDES_CONECTIVIDAD);

  // Construye dinámicamente la secuencia de pasos según los servicios seleccionados
  const steps = useMemo(() => {
    const list = [
      { id: 'services', shortLabel: 'Servicios', title: '¿Qué servicio necesitás?' },
      { id: 'place', shortLabel: 'Lugar', title: '¿Dónde será la instalación?' },
    ];

    if (isStarlinkSelected) {
      list.push({ id: 'starlink', shortLabel: 'Starlink', title: 'Internet Satelital Starlink' });
    }
    if (isCameraSelected) {
      list.push({ id: 'cameras', shortLabel: 'Cámaras', title: 'Cámaras de Seguridad' });
    }
    if (isSalesSelected) {
      list.push({ id: 'sales', shortLabel: 'Equipos', title: 'Adquisición de Equipos' });
    }

    list.push({ id: 'summary', shortLabel: 'Enviar', title: 'Tu consulta está lista' });
    return list;
  }, [isStarlinkSelected, isCameraSelected, isSalesSelected]);

  // Asegura que stepIndex siempre esté dentro de rango si cambian los servicios
  const safeStepIndex = Math.min(stepIndex, steps.length - 1);
  const currentStep = steps[safeStepIndex];
  const progressPercent = ((safeStepIndex + 1) / steps.length) * 100;
  const isFirstStep = safeStepIndex === 0;
  const isLastStep = safeStepIndex === steps.length - 1;

  // Si llega un servicio preseleccionado desde el catálogo, selecciona ese servicio y posiciona en el paso 1
  useEffect(() => {
    if (preselectedService) {
      setSelectedServices([preselectedService]);
      setStepIndex(0);
    }
  }, [preselectedService]);

  const toggleService = (code) => {
    setSelectedServices((prev) => {
      if (prev.includes(code)) {
        if (prev.length === 1) return prev; // Mínimo 1
        return prev.filter((s) => s !== code);
      }
      return [...prev, code];
    });
  };

  const togglePlaceType = (id) => {
    setPlaceTypes((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Mínimo 1
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const togglePurchaseItem = (item) => {
    setPurchaseItems((prev) => {
      if (prev.includes(item)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== item);
      }
      return [...prev, item];
    });
  };

  const handleNext = () => {
    if (!isLastStep) {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setStepIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  const handleReset = () => {
    setSelectedServices([SERVICE_CODES.STARLINK]);
    setPlaceTypes(['Residencial']);
    setStarlinkPower(STARLINK_POWER_OPTIONS[0]);
    setStarlinkReplicateSignal(STARLINK_SIGNAL_OPTIONS[0]);
    setCameraPower(CAMERA_POWER_OPTIONS[1]);
    setCameraBrand(CAMERA_BRAND_OPTIONS[3]);
    setPurchaseMode(PURCHASE_MODE_OPTIONS[0]);
    setPurchaseItems(['Antena Starlink']);
    setStepIndex(0);
  };

  // Resumen estructurado para WhatsApp
  const requirementsSummary = useMemo(() => {
    const serviceNames = selectedServices
      .map((code) => INITIAL_SERVICES.find((s) => s.code === code)?.name || code)
      .join(', ');

    const lines = [
      `• Servicios: ${serviceNames}`,
      `• Lugar de instalación: ${placeTypes.join(' / ')}`,
    ];

    if (isStarlinkSelected) {
      lines.push(`• Internet Satelital (Starlink):`);
      lines.push(`   - Alimentación: ${starlinkPower}`);
      lines.push(`   - Replicar señal: ${starlinkReplicateSignal}`);
    }

    if (isCameraSelected) {
      lines.push(`• Cámaras de Seguridad:`);
      lines.push(`   - Alimentación: ${cameraPower}`);
      lines.push(`   - Marca / Línea: ${cameraBrand}`);
    }

    if (isSalesSelected) {
      lines.push(`• Adquisición de equipos:`);
      lines.push(`   - Modalidad: ${purchaseMode}`);
      lines.push(`   - Equipos: ${purchaseItems.join(', ')}`);
    }

    return lines.join('\n');
  }, [
    selectedServices,
    placeTypes,
    isStarlinkSelected,
    starlinkPower,
    starlinkReplicateSignal,
    isCameraSelected,
    cameraPower,
    cameraBrand,
    isSalesSelected,
    purchaseMode,
    purchaseItems,
  ]);

  const whatsappHref = useMemo(() => {
    const message = [
      'Hola! Quisiera solicitar información con el siguiente detalle:',
      '',
      requirementsSummary,
    ].join('\n');
    return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [requirementsSummary]);

  const getServiceIcon = (code) => {
    if (code === SERVICE_CODES.STARLINK) return Satellite;
    if (code === SERVICE_CODES.CAMARAS_SOLARES) return Camera;
    return ShoppingBag;
  };

  return (
    <section
      id="solicitar-presupuesto"
      className="py-12 sm:py-16 lg:py-20 bg-black text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/4 w-[380px] h-[380px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[340px] h-[340px] bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado compacto */}
        <div className="text-center space-y-2 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            Cotizá en segundos
          </h2>
          <p className="text-xs sm:text-sm text-primary-300 max-w-lg mx-auto">
            Seleccioná tus requerimientos paso a paso y enviá tu consulta directa por WhatsApp.
          </p>
        </div>

        {/* Tarjeta Wizard fluida sin scroll */}
        <div className="rounded-3xl bg-primary-900 border border-white/10 shadow-2xl overflow-hidden flex flex-col">
          {/* Barra superior de progreso y pasos clickeables */}
          <div className="px-5 sm:px-8 pt-5 pb-4 bg-black/60 border-b border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-brand-400 uppercase tracking-wider">
                Paso {safeStepIndex + 1} de {steps.length}
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {steps.map((step, idx) => {
                  const isCurrent = idx === safeStepIndex;
                  const isCompleted = idx < safeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${isCurrent
                        ? 'bg-brand-400 text-black'
                        : isCompleted
                          ? 'bg-secondary-500/20 text-secondary-300 border border-secondary-500/35 hover:bg-secondary-500/30'
                          : 'bg-white/5 text-primary-400 hover:text-white'
                        }`}
                    >
                      {step.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-400 to-secondary-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Contenido del paso activo (altura equilibrada para evitar saltos/scroll) */}
          <div
            key={currentStep.id}
            className="p-5 sm:p-8 flex-1 min-h-[340px] sm:min-h-[360px] flex flex-col justify-between gap-6"
          >
            {/* PASO 1: SERVICIOS */}
            {currentStep.id === 'services' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {currentStep.title}
                  </h3>
                  <span className="text-xs text-primary-400">Podés elegir más de uno</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {INITIAL_SERVICES.map((s) => {
                    const isChecked = selectedServices.includes(s.code);
                    const Icon = getServiceIcon(s.code);
                    return (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => toggleService(s.code)}
                        className={`p-4 rounded-2xl text-left border transition-all flex sm:flex-col justify-between items-center sm:items-start gap-3 ${isChecked
                          ? 'bg-secondary-500/15 border-secondary-500 text-white shadow-md shadow-secondary-500/10'
                          : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25 hover:text-white'
                          }`}
                      >
                        <div className="flex items-center sm:w-full sm:justify-between gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isChecked
                              ? 'bg-secondary-500 text-black'
                              : 'bg-white/5 text-brand-400 border border-white/10'
                              }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className={`hidden sm:flex w-5 h-5 rounded-md items-center justify-center border ${isChecked
                              ? 'bg-secondary-500 border-secondary-400 text-black'
                              : 'border-white/20 bg-primary-800'
                              }`}
                          >
                            {isChecked && <CheckCircle className="w-3.5 h-3.5" />}
                          </span>
                        </div>

                        <div className="flex-1 sm:flex-none">
                          <span className="text-sm font-bold block leading-snug">{s.name}</span>
                          <span className="text-[11px] text-primary-400 block mt-0.5">{s.badge}</span>
                        </div>

                        <span
                          className={`sm:hidden w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${isChecked
                            ? 'bg-secondary-500 border-secondary-400 text-black'
                            : 'border-white/20 bg-primary-800'
                            }`}
                        >
                          {isChecked && <CheckCircle className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PASO 2: TIPO DE LUGAR */}
            {currentStep.id === 'place' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-brand-400" />
                    <span>{currentStep.title}</span>
                  </h3>
                  <span className="text-xs text-primary-400">Podés marcar más de uno</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PLACE_TYPE_OPTIONS.map((place) => {
                    const active = placeTypes.includes(place.id);
                    const Icon = place.icon;
                    return (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => togglePlaceType(place.id)}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all flex sm:flex-col items-center sm:items-start justify-between gap-3 text-left ${active
                          ? 'bg-brand-400 text-black border-brand-300 shadow-lg shadow-brand-500/15'
                          : 'bg-black/60 border-white/10 text-primary-200 hover:border-white/25 hover:text-white'
                          }`}
                      >
                        <div className="flex items-center gap-3 sm:w-full sm:justify-between">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-black text-brand-400' : 'bg-white/5 text-brand-400 border border-white/10'
                              }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          {active && <CheckCircle className="hidden sm:block w-5 h-5 text-black" />}
                        </div>

                        <div className="flex-1 sm:flex-none">
                          <span className="text-sm sm:text-base font-bold block">{place.label}</span>
                          <span
                            className={`text-xs block ${active ? 'text-black/75 font-medium' : 'text-primary-400'
                              }`}
                          >
                            {place.subtitle}
                          </span>
                        </div>

                        {active && <CheckCircle className="sm:hidden w-5 h-5 text-black shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PASO DINÁMICO: STARLINK */}
            {currentStep.id === 'starlink' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <SunMedium className="w-5 h-5 text-brand-400 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {currentStep.title}
                  </h3>
                </div>

                {/* Alimentación */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider">
                    Alimentación eléctrica
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {STARLINK_POWER_OPTIONS.map((opt) => {
                      const active = starlinkPower === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStarlinkPower(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-left transition-all flex items-center justify-between gap-2 ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          <span>{opt}</span>
                          {active && <CheckCircle className="w-4 h-4 text-secondary-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Replicación de señal */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Wifi className="w-3.5 h-3.5 text-secondary-400" />
                    ¿Necesitás replicar la señal?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {STARLINK_SIGNAL_OPTIONS.map((opt) => {
                      const active = starlinkReplicateSignal === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStarlinkReplicateSignal(opt)}
                          className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left sm:text-center transition-all ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* PASO DINÁMICO: CÁMARAS */}
            {currentStep.id === 'cameras' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-secondary-400 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {currentStep.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider">
                    Alimentación
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CAMERA_POWER_OPTIONS.map((opt) => {
                      const active = cameraPower === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCameraPower(opt)}
                          className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-left sm:text-center transition-all ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/10">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider">
                    Línea de marca preferida
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CAMERA_BRAND_OPTIONS.map((opt) => {
                      const active = cameraBrand === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCameraBrand(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-left transition-all flex items-center justify-between gap-2 ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          <span>{opt}</span>
                          {active && <CheckCircle className="w-4 h-4 text-secondary-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* PASO DINÁMICO: ADQUISICIÓN DE EQUIPOS */}
            {currentStep.id === 'sales' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-400 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {currentStep.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider">
                    Modalidad de compra
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PURCHASE_MODE_OPTIONS.map((opt) => {
                      const active = purchaseMode === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPurchaseMode(opt)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-left transition-all flex items-center justify-between gap-2 ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          <span>{opt}</span>
                          {active && <CheckCircle className="w-4 h-4 text-secondary-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/10">
                  <p className="text-xs font-semibold text-primary-200 uppercase tracking-wider">
                    Equipos de interés
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PURCHASE_ITEM_OPTIONS.map((item) => {
                      const active = purchaseItems.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => togglePurchaseItem(item)}
                          className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left sm:text-center transition-all ${active
                            ? 'bg-secondary-500/15 border-secondary-500 text-white'
                            : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                            }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* PASO FINAL: ENVÍO DIRECTO POR WHATSAPP */}
            {currentStep.id === 'summary' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary-500/15 border border-secondary-500/35 text-secondary-400 flex items-center justify-center">
                  <Sparkles className="w-8 h-8" />
                </div>

                <div className="space-y-1.5 max-w-md">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    {currentStep.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-primary-300 leading-relaxed">
                    Tus requerimientos quedaron listos. Tocá el botón para abrir WhatsApp y enviarnos tu solicitud al instante.
                  </p>
                </div>

                <div className="w-full max-w-md space-y-3 pt-1">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 sm:py-4 px-6 rounded-xl text-sm sm:text-base font-bold text-white bg-secondary-600 hover:bg-secondary-500 shadow-lg shadow-secondary-950/40 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Solicitar información por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-primary-400 hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Volver a empezar</span>
                  </button>
                </div>
              </div>
            )}

            {/* Barra de navegación inferior fija dentro de la tarjeta */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                disabled={isFirstStep}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-primary-200 bg-white/5 hover:bg-white/10 border border-white/15 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              {!isLastStep ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-black bg-brand-400 hover:bg-brand-300 shadow-md shadow-brand-500/20 transition-all"
                >
                  <span>{safeStepIndex === steps.length - 2 ? 'Finalizar' : 'Siguiente'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="text-[11px] text-primary-400">
                  Podés tocar cualquier paso arriba para editar
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
