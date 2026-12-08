import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Send,
  CheckCircle,
  MapPin,
  Phone,
  User,
  Mail,
  Home,
  FileText,
  AlertCircle,
  ShieldCheck,
  MessageSquare,
  Navigation,
  RotateCcw,
  ExternalLink,
  X,
} from 'lucide-react';
import { leadService } from '../../services/lead.service.js';
import { getApiErrorMessage } from '../../services/api.js';
import { LoadingSpinner } from '../common/LoadingSpinner.jsx';
import {
  CUSTOMER_TYPE_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  SAN_JUAN_DEPARTMENTS,
  INITIAL_SERVICES,
  COMPANY_CONFIG,
} from '../../config/constants.js';

export const LeadCaptureForm = ({ preselectedService = null, onOpenPrivacy }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);
  const [globalError, setGlobalError] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoNotice, setGeoNotice] = useState('');
  const [geoError, setGeoError] = useState(false);
  const [mapType, setMapType] = useState('h'); // 'h' = Satélite con etiquetas, 'm' = Mapa callejero

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      address: '',
      locality: SAN_JUAN_DEPARTMENTS.includes(COMPANY_CONFIG.defaultLocality)
        ? COMPANY_CONFIG.defaultLocality
        : '',
      province: 'San Juan',
      customerType: 'HOGAR',
      services: preselectedService ? [preselectedService] : ['STARLINK'],
      latitude: null,
      longitude: null,
      locationReference: '',
      description: '',
      preferredContactMethod: 'WHATSAPP',
      privacyAccepted: false,
    },
  });

  const selectedServices = watch('services') || [];
  const coordsLat = watch('latitude');
  const coordsLng = watch('longitude');
  const hasCoords = coordsLat !== null && coordsLat !== undefined && coordsLng !== null && coordsLng !== undefined;

  // Si cambia el preselectedService desde el catálogo, actualizar el formulario
  useEffect(() => {
    if (preselectedService && !selectedServices.includes(preselectedService)) {
      setValue('services', [...selectedServices, preselectedService]);
    }
  }, [preselectedService, setValue]);

  // Manejador para togglear servicios en el multi-select
  const toggleService = (code) => {
    if (selectedServices.includes(code)) {
      if (selectedServices.length === 1) return; // Mínimo 1
      setValue(
        'services',
        selectedServices.filter((s) => s !== code),
        { shouldValidate: true }
      );
    } else {
      setValue('services', [...selectedServices, code], { shouldValidate: true });
    }
  };

  // Geolocalización voluntaria
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError(true);
      setGeoNotice('La geolocalización no está soportada por su navegador.');
      return;
    }
    setGeoLoading(true);
    setGeoError(false);
    setGeoNotice('');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setValue('latitude', pos.coords.latitude);
        setValue('longitude', pos.coords.longitude);
        setGeoError(false);
        setGeoNotice(`Ubicación detectada: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`);
        setGeoLoading(false);
      },
      () => {
        setGeoLoading(false);
        setGeoError(true);
        setGeoNotice('No se pudo obtener la ubicación o se denegó el permiso en el navegador.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleClearLocation = () => {
    setValue('latitude', null);
    setValue('longitude', null);
    setGeoNotice('');
    setGeoError(false);
  };

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setGlobalError(null);

    try {
      const payload = {
        fullName: data.fullName.trim(),
        phone: data.phone.trim(),
        email: data.email ? data.email.trim() : null,
        address: data.address.trim(),
        locality: data.locality.trim(),
        province: data.province ? data.province.trim() : 'San Juan',
        customerType: data.customerType,
        services: data.services,
        latitude: data.latitude ? Number(data.latitude) : null,
        longitude: data.longitude ? Number(data.longitude) : null,
        locationReference: data.locationReference ? data.locationReference.trim() : null,
        description: data.description ? data.description.trim() : null,
        preferredContactMethod: data.preferredContactMethod,
        privacyAccepted: !!data.privacyAccepted,
      };

      const result = await leadService.submitPublicLead(payload);
      setSubmitSuccess(result.data);
    } catch (err) {
      const msg = getApiErrorMessage(err, 'No se pudo enviar la solicitud. Por favor verifique los campos.');
      setGlobalError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset();
    setSubmitSuccess(null);
    setGlobalError(null);
  };

  // Pantalla de Confirmación de Éxito
  if (submitSuccess) {
    const whatsappText = encodeURIComponent(
      `Hola! Acabo de enviar una solicitud de presupuesto para ${submitSuccess.fullName} (ID de Solicitud: ${submitSuccess.id}). Me gustaría recibir más información.`
    );

    return (
      <section id="solicitar-presupuesto" className="py-20 bg-black text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-primary-900 border border-white/10 p-8 sm:p-12 text-center shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-full bg-secondary-500/15 text-secondary-400 mx-auto flex items-center justify-center border border-secondary-500/30">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Solicitud registrada
              </h3>
              <p className="text-primary-300 text-sm sm:text-base">
                Gracias, <strong className="text-white">{submitSuccess.fullName}</strong>. Nuestro equipo técnico se pondrá en contacto a la brevedad.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black border border-white/10 max-w-md mx-auto text-left space-y-1">
              <p className="text-xs uppercase font-mono tracking-wider text-primary-400">
                Identificador de Solicitud (Lead ID):
              </p>
              <p className="font-mono text-sm sm:text-base font-bold text-brand-400 break-all select-all">
                {submitSuccess.id}
              </p>
              <p className="text-[11px] text-primary-400">
                Guardá este código para agilizar cualquier consulta.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-secondary-600 hover:bg-secondary-500 shadow-lg shadow-secondary-950/30 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Continuar por WhatsApp</span>
              </a>

              <button
                onClick={handleReset}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-primary-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Nueva solicitud</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="solicitar-presupuesto" className="py-20 lg:py-24 bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Title & Introduction */}
        <div className="text-center space-y-3 mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-secondary-300 uppercase bg-secondary-500/10 px-3.5 py-1.5 rounded-full border border-secondary-500/30">
            <ShieldCheck className="w-4 h-4 text-secondary-400" /> Presupuesto sin cargo
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Solicitá tu cotización técnica
          </h2>
          <p className="text-sm sm:text-base text-primary-300 max-w-xl mx-auto">
            Completá tus datos y un especialista evaluará tu instalación para casa, comercio o finca.
          </p>
        </div>

        {/* Card Form */}
        <div className="rounded-3xl bg-primary-900 border border-white/10 p-6 sm:p-10 shadow-2xl">
          {globalError && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span>{globalError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
            {/* Paso 1: Servicios de Interés */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-white uppercase tracking-wider">
                  1. Servicios de Interés <span className="text-brand-400">*</span>
                </label>
                <span className="text-xs text-primary-400">Podés elegir más de uno</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {INITIAL_SERVICES.map((s) => {
                  const isChecked = selectedServices.includes(s.code);
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => toggleService(s.code)}
                      className={`p-3.5 rounded-2xl text-left border text-sm font-semibold transition-all flex items-start justify-between gap-2 ${
                        isChecked
                          ? 'bg-secondary-500/15 border-secondary-500 text-white shadow-md shadow-secondary-500/10'
                          : 'bg-black/60 border-white/10 text-primary-300 hover:border-white/25'
                      }`}
                    >
                      <span>{s.name}</span>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isChecked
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
              {errors.services && (
                <p className="text-xs text-red-400 mt-1">{errors.services.message}</p>
              )}
            </div>

            {/* Paso 2: Datos del Contacto */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                2. Datos de Contacto
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nombre y Apellido */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Nombre y Apellido <span className="text-brand-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-primary-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Ej. Juan Pérez"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black border text-white placeholder-primary-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                        errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-white/15'
                      }`}
                      {...register('fullName', {
                        required: 'El nombre y apellido son obligatorios',
                        minLength: { value: 3, message: 'El nombre debe tener al menos 3 caracteres' },
                      })}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-red-400 mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Teléfono */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Teléfono / WhatsApp <span className="text-brand-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-primary-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Ej. 264 445-6677 o +54 9 264..."
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black border text-white placeholder-primary-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-white/15'
                      }`}
                      {...register('phone', {
                        required: 'El teléfono es obligatorio para contactarte',
                        minLength: { value: 6, message: 'Ingresá un número de teléfono válido' },
                      })}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Correo Electrónico */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Correo Electrónico <span className="text-primary-400 font-normal">(Opcional)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-primary-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="email"
                      type="email"
                      placeholder="nombre@ejemplo.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-primary-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      {...register('email')}
                    />
                  </div>
                </div>

                {/* Preferencia de Contacto */}
                <div>
                  <label htmlFor="preferredContactMethod" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Preferencia de contacto
                  </label>
                  <select
                    id="preferredContactMethod"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    {...register('preferredContactMethod')}
                  >
                    {PREFERRED_CONTACT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-black">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Paso 3: Ubicación y Propiedad */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                3. Ubicación e Inmueble
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Tipo de Cliente */}
                <div>
                  <label htmlFor="customerType" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Tipo de Inmueble <span className="text-brand-400">*</span>
                  </label>
                  <div className="relative">
                    <Home className="w-4 h-4 text-primary-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="customerType"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                      {...register('customerType', { required: true })}
                    >
                      {CUSTOMER_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-black">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Departamento (San Juan) */}
                <div>
                  <label htmlFor="locality" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Departamento <span className="text-brand-400">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-primary-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="locality"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-black border text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                        errors.locality ? 'border-red-500' : 'border-white/15'
                      }`}
                      {...register('locality', { required: 'El departamento es obligatorio' })}
                    >
                      <option value="" className="bg-black text-primary-400">
                        Seleccionar departamento
                      </option>
                      {SAN_JUAN_DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept} className="bg-black text-white">
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.locality && (
                    <p className="text-xs text-red-400 mt-1">{errors.locality.message}</p>
                  )}
                </div>

                {/* Dirección */}
                <div>
                  <label htmlFor="address" className="block text-xs font-semibold text-primary-200 mb-1.5">
                    Dirección o Paraje <span className="text-brand-400">*</span>
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="Ej. San Martín 450 o Ruta 5 Km 12"
                    className={`w-full px-4 py-3 rounded-xl bg-black border text-white placeholder-primary-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                      errors.address ? 'border-red-500' : 'border-white/15'
                    }`}
                    {...register('address', { required: 'La dirección es obligatoria' })}
                  />
                  {errors.address && (
                    <p className="text-xs text-red-400 mt-1">{errors.address.message}</p>
                  )}
                </div>
              </div>

              {/* Geolocalización Voluntaria */}
              <div className="p-4 rounded-2xl bg-black/70 border border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Coordenadas geográficas (Opcional)
                    </span>
                    <span className="text-[11px] text-primary-400 block">
                      Útil para validar línea de vista Starlink en fincas o zonas rurales.
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      disabled={geoLoading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-secondary-300 bg-secondary-500/15 hover:bg-secondary-500/25 border border-secondary-500/35 transition-colors"
                    >
                      {geoLoading ? <LoadingSpinner size="sm" /> : <Navigation className="w-3.5 h-3.5" />}
                      <span>{hasCoords ? 'Actualizar ubicación' : 'Compartir ubicación'}</span>
                    </button>

                    {hasCoords && (
                      <button
                        type="button"
                        onClick={handleClearLocation}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-primary-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                        title="Quitar ubicación"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Quitar</span>
                      </button>
                    )}
                  </div>
                </div>

                {geoNotice && (
                  <p className={`text-xs ${geoError ? 'text-red-400' : 'text-secondary-400'}`}>
                    {geoNotice}
                  </p>
                )}

                {/* Vista previa interactiva de Google Maps para confirmar ubicación */}
                {hasCoords && (
                  <div className="rounded-xl overflow-hidden border border-secondary-500/35 bg-primary-900 space-y-0">
                    <div className="px-3 py-2 bg-black/80 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-primary-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-secondary-400" />
                        Confirmá tu ubicación en el mapa
                      </span>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex rounded-lg bg-white/5 p-0.5 border border-white/10 text-[11px]">
                          <button
                            type="button"
                            onClick={() => setMapType('h')}
                            className={`px-2 py-0.5 rounded-md font-medium transition-colors ${
                              mapType === 'h'
                                ? 'bg-brand-400 text-black'
                                : 'text-primary-300 hover:text-white'
                            }`}
                          >
                            Satélite
                          </button>
                          <button
                            type="button"
                            onClick={() => setMapType('m')}
                            className={`px-2 py-0.5 rounded-md font-medium transition-colors ${
                              mapType === 'm'
                                ? 'bg-brand-400 text-black'
                                : 'text-primary-300 hover:text-white'
                            }`}
                          >
                            Mapa
                          </button>
                        </div>

                        <a
                          href={`https://www.google.com/maps?q=${coordsLat},${coordsLng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                        >
                          <span>Abrir</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="relative w-full h-56 sm:h-64 bg-black">
                      <iframe
                        title="Confirmación de ubicación en Google Maps"
                        src={`https://maps.google.com/maps?q=${coordsLat},${coordsLng}&t=${mapType}&z=16&ie=UTF8&iwloc=&output=embed`}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="locationReference" className="block text-xs text-primary-400 mb-1">
                    Referencias de acceso (Opcional):
                  </label>
                  <input
                    id="locationReference"
                    type="text"
                    placeholder="Ej. Portón blanco, a 300m de la ruta"
                    className="w-full px-3.5 py-2 rounded-xl bg-primary-900 border border-white/10 text-white placeholder-primary-500 text-xs focus:outline-none focus:border-brand-500"
                    {...register('locationReference')}
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label htmlFor="description" className="block text-xs font-semibold text-primary-200 mb-1.5">
                  Detalles adicionales <span className="text-primary-400 font-normal">(Opcional)</span>
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-primary-400 absolute left-3.5 top-3.5" />
                  <textarea
                    id="description"
                    rows={3}
                    placeholder="Contanos qué necesitás cubrir o si ya contás con equipamiento..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-primary-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    {...register('description')}
                  />
                </div>
              </div>
            </div>

            {/* Checkbox de Política de Privacidad */}
            <div className="space-y-2 pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 mt-0.5 rounded border-white/20 bg-black text-brand-500 focus:ring-brand-500 focus:ring-offset-black"
                  {...register('privacyAccepted', {
                    required: 'Debes aceptar la política de privacidad para enviar la solicitud',
                  })}
                />
                <span className="text-xs text-primary-300 leading-snug">
                  Acepto la{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-brand-400 hover:text-brand-300 underline font-medium"
                  >
                    política de privacidad y protección de datos
                  </button>
                  .
                </span>
              </label>
              {errors.privacyAccepted && (
                <p className="text-xs text-red-400">{errors.privacyAccepted.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl text-base font-bold text-black bg-brand-400 hover:bg-brand-300 shadow-lg shadow-brand-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner size="md" />
                    <span>Procesando solicitud...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar solicitud de presupuesto</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
