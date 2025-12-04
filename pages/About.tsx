import React from 'react';
import { Users, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="relative bg-primary dark:bg-slate-950 py-20 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Sobre Nosotros</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-300">Construyendo puentes entre la diáspora y la tierra natal.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Nuestra Historia</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              MT multi_servicio nació de una necesidad real. Fundada por un grupo de emprendedores malienses que vivieron en Europa, entendemos las dificultades de gestionar proyectos a distancia: falta de confianza, retrasos y sobrecostos.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Decidimos crear una plataforma que garantice la transparencia y la profesionalidad, permitiendo a nuestros compatriotas invertir en su país con total tranquilidad.
            </p>
          </div>
          <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
             <img src="https://picsum.photos/600/400?grayscale" alt="Equipo MT" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 border border-gray-100 dark:border-slate-700 rounded-xl shadow-sm bg-white dark:bg-slate-800">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Misión</h3>
            <p className="text-gray-600 dark:text-gray-400">Facilitar el desarrollo inmobiliario en Mali conectando recursos de la diáspora con talento local confiable.</p>
          </div>
          <div className="text-center p-8 border border-gray-100 dark:border-slate-700 rounded-xl shadow-sm bg-white dark:bg-slate-800">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Valores</h3>
            <p className="text-gray-600 dark:text-gray-400">Integridad, Transparencia, Calidad y Compromiso con el desarrollo de nuestra comunidad.</p>
          </div>
          <div className="text-center p-8 border border-gray-100 dark:border-slate-700 rounded-xl shadow-sm bg-white dark:bg-slate-800">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white">Equipo</h3>
            <p className="text-gray-600 dark:text-gray-400">Contamos con oficinas en París y Bamako, y representación en España, coordinando una red de más de 50 profesionales.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;