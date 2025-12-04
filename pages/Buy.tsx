import React, { useState } from 'react';
import { Property } from '../types';
import { MapPin, Tag } from 'lucide-react';

const mockProperties: Property[] = [
  {
    id: 1,
    title: "Villa Moderna en ACI 2000",
    location: "Bamako - ACI 2000",
    price: 150000,
    type: 'Casa',
    imageUrl: "https://picsum.photos/400/300?random=1",
    features: ["4 Habitaciones", "3 Baños", "Piscina", "Garaje"]
  },
  {
    id: 2,
    title: "Terreno Residencial",
    location: "Kati - Sananfara",
    price: 25000,
    type: 'Terreno',
    imageUrl: "https://picsum.photos/400/300?random=2",
    features: ["500 m2", "Titulo Foncière", "Agua disponible"]
  },
  {
    id: 3,
    title: "Casa Familiar Tradicional",
    location: "Sikasso - Centro",
    price: 45000,
    type: 'Casa',
    imageUrl: "https://picsum.photos/400/300?random=3",
    features: ["5 Habitaciones", "Patio Grande", "Pozo"]
  },
  {
    id: 4,
    title: "Dúplex de Lujo",
    location: "Bamako - Sotuba",
    price: 200000,
    type: 'Casa',
    imageUrl: "https://picsum.photos/400/300?random=4",
    features: ["6 Habitaciones", "Acabados de Lujo", "Seguridad 24h"]
  },
];

const Buy: React.FC = () => {
  const [filter, setFilter] = useState<'Todos' | 'Casa' | 'Terreno'>('Todos');

  const filteredProps = filter === 'Todos' ? mockProperties : mockProperties.filter(p => p.type === filter);

  return (
    <div className="py-12 bg-gray-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Propiedades en Venta</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Encuentra tu próximo hogar o terreno en Mali.</p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-10 space-x-4">
          {['Todos', 'Casa', 'Terreno'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === type 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProps.map((prop) => (
            <div key={prop.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700">
              <div className="relative h-56">
                <img src={prop.imageUrl} alt={prop.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-maliYellow text-primary font-bold px-3 py-1 rounded-full text-sm">
                  {prop.type}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{prop.title}</h3>
                <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{prop.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {prop.features.slice(0, 3).map((feat, idx) => (
                    <span key={idx} className="bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded">
                      {feat}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-slate-700">
                  <span className="text-2xl font-bold text-maliGreen">{prop.price.toLocaleString()} €</span>
                  <button className="text-primary dark:text-blue-400 font-semibold hover:text-maliGreen dark:hover:text-green-400 transition-colors text-sm flex items-center">
                    Ver Detalles <Tag size={14} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Buy;