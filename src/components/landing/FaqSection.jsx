import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const CATEGORIES = [
  { id: 'ALL', label: 'Todas' },
  { id: 'VENTAS', label: 'Venta y Equipos' },
  { id: 'STARLINK', label: 'Starlink y Redes' },
  { id: 'CAMARAS', label: 'Cámaras y Soporte' },
];

const FAQS = [
  {
    category: 'VENTAS',
    q: '¿Cómo funciona la venta o adquisición de equipos si todavía no los tengo?',
    a: 'Trabajamos con dos modalidades transparentes: te enviamos el enlace de compra directo (afiliado de Mercado Libre o páginas oficiales) con los productos exactos compatibles para que los compres vos mismo, o gestionamos la compra asistida llevando todo el equipamiento y materiales listos para instalar con un porcentaje de recargo acordado sobre el precio de lista.',
  },
  {
    category: 'VENTAS',
    q: '¿Cuál es la diferencia entre comprar por enlace de afiliado y la compra asistida?',
    a: 'Con el enlace de afiliado realizás la compra directamente en Mercado Libre o tienda oficial usando tu medio de pago y cuotas, y coordinamos la instalación apenas llega el pedido. Con la compra asistida nos encargamos nosotros de adquirir, revisar compatibilidad y trasladar antenas, cámaras, soportes y cables con una comisión clara por gestión.',
  },
  {
    category: 'VENTAS',
    q: '¿Qué marca de cámaras me conviene comprar (Gadnic, EZVIZ o Hikvision)?',
    a: 'Te asesoramos antes de comprar según tu necesidad: Gadnic es ideal para hogares y comercios simples con excelente relación precio-calidad; EZVIZ ofrece una experiencia comercial pro con app muy intuitiva; e Hikvision está orientada a entornos exigentes o industriales de alta durabilidad.',
  },
  {
    category: 'VENTAS',
    q: '¿Puedo contratar solo la instalación si ya compré mi antena Starlink o mis cámaras?',
    a: 'Sí, sin problema. Si ya contás con el kit Starlink o con tus cámaras, cotizamos únicamente la mano de obra, soportes o accesorios faltantes, el montaje profesional y la configuración completa.',
  },
  {
    category: 'VENTAS',
    q: '¿Qué garantía tienen los equipos y la instalación?',
    a: 'Los equipos adquiridos vía Mercado Libre o tiendas oficiales cuentan con la garantía y facturación oficial del vendedor o fabricante. Además, todos nuestros trabajos incluyen garantía técnica sobre la instalación, anclajes, sellado y configuración.',
  },
  {
    category: 'STARLINK',
    q: '¿Ofrecen instalación y mantenimiento de Starlink?',
    a: 'Sí. Realizamos montaje profesional en techos, mástiles o torres, pasamuros sellados contra filtraciones, configuración de red segura y mantenimiento técnico preventivo o correctivo.',
  },
  {
    category: 'STARLINK',
    q: '¿Cómo instalan una red segura y cómo replican la señal de Starlink?',
    a: 'Configuramos routers, cableado oculto y puntos de acceso Wi-Fi o repetidores profesionales con red protegida para cubrir casas, comercios, edificios y fincas. También diseñamos esquemas con alimentación eléctrica, carga solar autogestionada o almacenamiento de carga.',
  },
  {
    category: 'STARLINK',
    q: '¿Tengo que pagar algún abono mensual con ustedes?',
    a: 'No. No cobramos abonos mensuales ni costos ocultos. La suscripción del servicio satelital se gestiona directamente con Starlink oficial según tu plan elegido, y las cámaras se visualizan desde tu celular sin cuotas mensuales nuestras.',
  },
  {
    category: 'CAMARAS',
    q: '¿Cómo funcionan las cámaras inalámbricas Wi-Fi con panel solar o cableado eléctrico?',
    a: 'Instalamos cámaras Wi-Fi con alimentación eléctrica convencional o modelos 100% autónomos con panel solar y batería de litio preparados para operar varios días nublados, siempre con alertas inteligentes y monitoreo en vivo desde tu celular.',
  },
  {
    category: 'CAMARAS',
    q: '¿Puedo pedir mantenimiento si ya tengo un equipo instalado?',
    a: 'Sí. Hacemos revisiones técnicas, reubicación de antenas Starlink para eliminar obstrucciones, refuerzo de fijaciones, ampliación de cobertura Wi-Fi y mantenimiento de cámaras eléctricas o solares.',
  },
];

export const FaqSection = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [openIndex, setOpenIndex] = useState(0);

  const visibleFaqs =
    activeCategory === 'ALL'
      ? FAQS
      : FAQS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setOpenIndex(0);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white text-black border-t border-primary-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Dudas habituales
          </h2>
          <p className="text-sm sm:text-base text-primary-500">
            Respuestas claras sobre compra de equipos, instalaciones Starlink y cámaras de seguridad.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  isActive
                    ? 'bg-black text-brand-400 border-black shadow-sm'
                    : 'bg-primary-50 text-primary-600 border-primary-200 hover:border-black/30 hover:text-black'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Lista de preguntas */}
        <div className="space-y-3">
          {visibleFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl bg-primary-50 border overflow-hidden transition-all ${
                  isOpen ? 'border-secondary-500/45 shadow-sm' : 'border-primary-200/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-white transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-black flex items-center gap-3">
                    <HelpCircle
                      className={`w-5 h-5 shrink-0 ${
                        isOpen ? 'text-secondary-600' : 'text-brand-600'
                      }`}
                    />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-secondary-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 text-sm text-primary-600 leading-relaxed border-t border-primary-200/60 bg-white">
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
