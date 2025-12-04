import React from 'react';
import { ClipboardList, Hammer, Key, Users } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <ClipboardList size={40} className="text-white" />,
      title: "1. Consulta Inicial",
      desc: "Contáctanos o rellena el formulario. Definimos tus necesidades, presupuesto y ubicación en Mali.",
      color: "bg-blue-500"
    },
    {
      icon: <Users size={40} className="text-white" />,
      title: "2. Planificación y Equipo",
      desc: "Asignamos arquitectos y proveedores. Te presentamos un plan detallado y un presupuesto transparente.",
      color: "bg-maliGreen"
    },
    {
      icon: <Hammer size={40} className="text-white" />,
      title: "3. Construcción y Seguimiento",
      desc: "Iniciamos la obra. Accedes a tu panel privado para ver fotos, videos y avances semanales.",
      color: "bg-maliYellow"
    },
    {
      icon: <Key size={40} className="text-white" />,
      title: "4. Entrega de Llaves",
      desc: "Finalizamos la obra, realizamos la inspección final y te entregamos tu propiedad lista.",
      color: "bg-maliRed"
    }
  ];

  return (
    <div className="py-16 bg-white dark:bg-slate-900 transition-colors duration-300 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Cómo Funciona</h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">Cuatro pasos sencillos para hacer realidad tu sueño.</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-slate-700 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className={`w-20 h-20 rounded-full ${step.color} flex items-center justify-center shadow-lg mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gray-50 dark:bg-slate-800 rounded-2xl p-8 md:p-12 border border-gray-100 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">¿Quieres comprar en lugar de construir?</h2>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
            <div className="flex-1 text-center md:text-right">
              <p className="text-gray-600 dark:text-gray-400">Explora nuestro catálogo de casas terminadas y terrenos titulados listos para la venta.</p>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600 hidden md:block"></div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-gray-600 dark:text-gray-400">Negociamos el mejor precio por ti y gestionamos todo el papeleo legal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;