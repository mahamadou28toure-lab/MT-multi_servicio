import React from 'react';

const Build: React.FC = () => {
  return (
    <div className="py-12 bg-softGray dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary dark:text-white mb-4">Construye tu Casa</h1>
          <p className="text-xl text-textLight dark:text-gray-400">Completa el formulario para iniciar tu proyecto de construcción en Mali.</p>
        </div>

        <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700">
          <div className="bg-primary dark:bg-slate-950 p-6 text-white">
            <h2 className="text-xl font-bold">Solicitud de Proyecto</h2>
            <p className="text-blue-100 text-sm">Nos pondremos en contacto contigo en menos de 24 horas.</p>
          </div>
          <div className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Nombre Completo</label>
                  <input type="text" className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Teléfono (WhatsApp)</label>
                  <input type="tel" className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="+33..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Ciudad de Residencia (Europa)</label>
                  <input type="text" className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Ubicación del Proyecto (Mali)</label>
                  <input type="text" className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Ej: Bamako - Kalaban Coura" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Tipo de Proyecto</label>
                <select className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none">
                  <option>Construcción completa desde cero</option>
                  <option>Remodelación / Ampliación</option>
                  <option>Solo cimientos / Obra negra</option>
                  <option>Terminaciones</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Presupuesto Estimado (CFA / EUR)</label>
                <input type="text" className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Ej: 50,000 EUR" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Detalles Adicionales</label>
                <textarea rows={4} className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Describe brevemente lo que quieres construir..."></textarea>
              </div>

              <div className="flex justify-center pt-6">
                <button type="submit" className="w-full md:w-auto bg-maliGreen text-white font-bold py-4 px-12 rounded-full hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Build;