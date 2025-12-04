import React from 'react';
import { HouseModel } from '../types';

const models: HouseModel[] = [
  {
    id: 1,
    name: "Modelo Bamako",
    type: 'Moderno',
    bedrooms: 4,
    bathrooms: 3,
    imageUrl: "https://picsum.photos/500/350?random=10",
    description: "Diseño contemporáneo ideal para la ciudad. Amplios ventanales y espacios abiertos."
  },
  {
    id: 2,
    name: "Villa Sahel",
    type: 'Tradicional',
    bedrooms: 5,
    bathrooms: 4,
    imageUrl: "https://picsum.photos/500/350?random=11",
    description: "Inspirada en la arquitectura sudanesa, con techos altos para mantener el frescor."
  },
  {
    id: 3,
    name: "Casa Kayes",
    type: 'Económica',
    bedrooms: 3,
    bathrooms: 2,
    imageUrl: "https://picsum.photos/500/350?random=12",
    description: "Compacta, funcional y optimizada para presupuestos ajustados sin perder calidad."
  },
  {
    id: 4,
    name: "Residencia Niger",
    type: 'Grande',
    bedrooms: 7,
    bathrooms: 6,
    imageUrl: "https://picsum.photos/500/350?random=13",
    description: "Mansión de lujo para familias grandes, incluye zonas para invitados y personal."
  }
];

const Models: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Modelos de Casas</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Elige un diseño base y lo personalizamos a tu gusto.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {models.map((model) => (
            <div key={model.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100 dark:border-slate-700">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={model.imageUrl} 
                  alt={model.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide">
                  {model.type}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{model.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{model.description}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-6">
                  <span className="flex items-center gap-1">
                    <span className="font-bold text-gray-900 dark:text-white">{model.bedrooms}</span> Habitaciones
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="font-bold text-gray-900 dark:text-white">{model.bathrooms}</span> Baños
                  </span>
                </div>
                <button className="w-full border-2 border-primary dark:border-blue-400 text-primary dark:text-blue-400 font-bold py-2 rounded-lg hover:bg-primary hover:text-white dark:hover:bg-blue-400 transition-colors">
                  Solicitar Cotización
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Models;