import React from 'react';
import { Home, Store, Tractor } from 'lucide-react';

export const TargetClients = () => {
  const clients = [
    {
      icon: Home,
      title: 'Casas',
      description: 'Red segura para distribuir Starlink en toda la vivienda y cámaras solares para proteger accesos y perímetros.',
      tag: 'Residencial',
    },
    {
      icon: Store,
      title: 'Comercios',
      description: 'Conectividad satelital confiable con red protegida para cobros, operación diaria y vigilancia solar continua.',
      tag: 'Comercial',
    },
    {
      icon: Tractor,
      title: 'Fincas',
      description: 'Internet Starlink y antenas de seguridad solares 100% autónomas para campos, galpones y zonas sin red eléctrica.',
      tag: 'Rural',
    },
  ];

  return (
    <section id="clientes" className="py-20 bg-primary-50 text-black border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-secondary-700 uppercase bg-secondary-50 px-3.5 py-1.5 rounded-full border border-secondary-200">
            Dónde trabajamos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
            Redes seguras en casas, comercios y fincas
          </h2>
          <p className="text-base text-primary-500">
            Adaptamos cada instalación de Starlink y seguridad solar al entorno y nivel de cobertura que necesitás.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {clients.map((client, idx) => {
            const Icon = client.icon;
            const useGreen = idx === 2;
            return (
              <div
                key={client.title}
                className="p-8 rounded-3xl bg-white border border-primary-200/80 hover:border-secondary-500/40 hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${useGreen ? 'text-secondary-400' : 'text-brand-400'}`} />
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                      useGreen
                        ? 'bg-secondary-50 text-secondary-700 border-secondary-200'
                        : 'bg-brand-50 text-brand-700 border-brand-200'
                    }`}
                  >
                    {client.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-black">{client.title}</h3>
                <p className="text-sm text-primary-500 leading-relaxed">{client.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
