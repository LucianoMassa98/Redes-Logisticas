/**
 * Configuración comercial y constantes del Frontend
 */

export const COMPANY_CONFIG = {
  name: import.meta.env.VITE_COMPANY_NAME || 'TechConnect Seguridad & Redes',
  slogan: import.meta.env.VITE_COMPANY_SLOGAN || 'Instalación profesional de seguridad electrónica, Starlink y conectividad de alta velocidad',
  phone: import.meta.env.VITE_COMPANY_PHONE || '+54 9 11 0000-0000',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '5491100000000',
  email: import.meta.env.VITE_COMPANY_EMAIL || 'contacto@serviciostecnologicos.com',
  address: import.meta.env.VITE_COMPANY_ADDRESS || 'Atención personalizada en toda la región',
  defaultLocality: import.meta.env.VITE_DEFAULT_LOCALITY || 'Córdoba',
};

export const SERVICE_CODES = {
  CAMARAS_CABLEADAS: 'CAMARAS_CABLEADAS',
  CAMARAS_SOLARES: 'CAMARAS_SOLARES',
  STARLINK: 'STARLINK',
  TV_STREAMING: 'TV_STREAMING',
  REDES_CONECTIVIDAD: 'REDES_CONECTIVIDAD',
};

export const INITIAL_SERVICES = [
  {
    code: SERVICE_CODES.STARLINK,
    name: 'Instalación de Internet Satelital Starlink',
    badge: 'Instalación · Mantenimiento',
    shortDescription: 'Montaje profesional de antenas Starlink, cableado prolijo, red segura y mantenimiento técnico.',
    longDescription: 'Instalación técnica de antenas satelitales Starlink en casas, comercios, edificios y fincas. Incluye anclajes firmes en altura, pasamuros sellados y configuración de red segura para máxima estabilidad.',
    benefits: [
      'Montaje profesional en techos, mástiles o torres.',
      'Cableado oculto y sellado contra filtraciones.',
      'Configuración de red segura y cobertura Wi-Fi.',
      'Mantenimiento técnico y pruebas de velocidad.',
    ],
    icon: 'Starlink',
    gradient: 'from-black to-primary-900',
  },
  {
    code: SERVICE_CODES.CAMARAS_SOLARES,
    name: 'Cámaras de Seguridad Inalámbricas Wi-Fi',
    badge: 'Eléctricas o Solares',
    shortDescription: 'Instalación y mantenimiento de cámaras inalámbricas Wi-Fi con cableado eléctrico o con paneles solares.',
    longDescription: 'Sistemas de videovigilancia inalámbrica Wi-Fi adaptados a cada espacio: con alimentación eléctrica tradicional o 100% autónomos con paneles solares para zonas sin tendido, con monitoreo desde tu celular.',
    benefits: [
      'Opción con cableado eléctrico o paneles solares autónomos.',
      'Cámaras inalámbricas Wi-Fi con acceso en vivo desde el celular.',
      'Alertas inteligentes de movimiento 24/7.',
      'Instalación prolija, configuración y mantenimiento.',
    ],
    icon: 'Camera',
    gradient: 'from-black to-primary-900',
  },
  {
    code: SERVICE_CODES.REDES_CONECTIVIDAD,
    name: 'Venta y Compra Asistida de Equipos',
    badge: 'Afiliado Mercado Libre',
    shortDescription: 'Venta de productos en caso de necesitarlos mediante enlace de afiliado de Mercado Libre o compra asistida.',
    longDescription: 'Si todavía no contás con los equipos (Starlink, cámaras Wi-Fi eléctricas o solares, soportes o routers), te asesoramos en el modelo adecuado y te facilitamos la adquisición segura.',
    benefits: [
      'Venta de afiliado de Mercado Libre con enlace de compra directo.',
      'Opción de compra asistida con comisión por venta.',
      'Asesoramiento técnico previo para elegir equipos compatibles.',
      'Coordinación directa para recibir e instalar sin demoras.',
    ],
    icon: 'ShoppingBag',
    gradient: 'from-black to-primary-900',
  },
];

export const LEAD_STATUS_CONFIG = {
  NEW: {
    label: 'Nuevo',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    dotColor: 'bg-blue-500',
    description: 'Solicitud recién recibida desde la web.',
  },
  CONTACTED: {
    label: 'Contactado',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    dotColor: 'bg-yellow-500',
    description: 'Primer contacto telefónico o por WhatsApp realizado.',
  },
  QUALIFIED: {
    label: 'Calificado',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    dotColor: 'bg-indigo-500',
    description: 'Necesidad y factibilidad técnica confirmadas.',
  },
  VISIT_SCHEDULED: {
    label: 'Visita Programada',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    dotColor: 'bg-purple-500',
    description: 'Relevamiento o instalación acordada en fecha específica.',
  },
  QUOTE_SENT: {
    label: 'Presupuesto Enviado',
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    dotColor: 'bg-cyan-500',
    description: 'Cotización comercial formal entregada al cliente.',
  },
  WON: {
    label: 'Convertido',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    dotColor: 'bg-emerald-500',
    description: 'Instalación concretada con éxito.',
  },
  LOST: {
    label: 'Descartado',
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    dotColor: 'bg-slate-400',
    description: 'Oportunidad desestimada o fuera de alcance.',
  },
};

export const CUSTOMER_TYPE_OPTIONS = [
  { value: 'HOGAR', label: 'Hogar / Particular' },
  { value: 'LOCAL_COMERCIAL', label: 'Local Comercial' },
  { value: 'OFICINA', label: 'Oficina / Corporativo' },
  { value: 'HOTEL_ALOJAMIENTO', label: 'Hotel / Alojamiento Turístico' },
  { value: 'EMPRESA_RURAL', label: 'Establecimiento Rural / Galpón' },
  { value: 'OTRO', label: 'Otro' },
];

export const PREFERRED_CONTACT_OPTIONS = [
  { value: 'WHATSAPP', label: 'WhatsApp' },
  { value: 'LLAMADA', label: 'Llamada Telefónica' },
  { value: 'EMAIL', label: 'Correo Electrónico' },
];

export const SAN_JUAN_DEPARTMENTS = [
  'Capital',
  'Rawson',
  'Chimbas',
  'Rivadavia',
  'Pocito',
  'Santa Lucía',
  'Caucete',
  'Albardón',
  'Sarmiento',
  'Jáchal',
];

export const INSTALLATION_STATUS_CONFIG = {
  PENDING: {
    label: 'Pendiente',
    badge: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300',
    dot: 'bg-amber-500',
    chip: 'bg-amber-50 text-amber-700 border-l-4 border-amber-500 hover:bg-amber-100',
  },
  CONFIRMED: {
    label: 'Confirmada',
    badge: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300',
    dot: 'bg-blue-500',
    chip: 'bg-blue-50 text-blue-800 border-l-4 border-blue-500 hover:bg-blue-100',
  },
  IN_PROGRESS: {
    label: 'En Curso',
    badge: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/40 dark:text-purple-300',
    dot: 'bg-purple-500',
    chip: 'bg-purple-50 text-purple-800 border-l-4 border-purple-500 hover:bg-purple-100',
  },
  COMPLETED: {
    label: 'Completada',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    chip: 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 hover:bg-emerald-100',
  },
  RESCHEDULED: {
    label: 'Reprogramada',
    badge: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/40 dark:text-sky-300',
    dot: 'bg-sky-500',
    chip: 'bg-sky-50 text-sky-800 border-l-4 border-sky-500 hover:bg-sky-100',
  },
  CANCELLED: {
    label: 'Cancelada',
    badge: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300',
    dot: 'bg-rose-500',
    chip: 'bg-rose-50 text-rose-800 border-l-4 border-rose-400 opacity-60 line-through hover:opacity-100',
  },
};

export const INSTALLATION_PRIORITY_CONFIG = {
  LOW: { label: 'Baja', color: 'text-slate-500 bg-slate-100' },
  NORMAL: { label: 'Normal', color: 'text-blue-600 bg-blue-50' },
  HIGH: { label: 'Alta', color: 'text-orange-600 bg-orange-50 font-semibold' },
  URGENT: { label: 'Urgente', color: 'text-rose-700 bg-rose-50 font-bold animate-pulse' },
};

