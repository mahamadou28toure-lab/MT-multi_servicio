import React from 'react';
import { Camera, FileText, CheckCircle, Lock } from 'lucide-react';

const Tracking: React.FC = () => {
  // Mock logged-in state logic
  const isLoggedIn = true; // Simulating a logged-in user

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <Lock size={48} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-4 dark:text-white">Acceso de Cliente</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Ingresa tus credenciales para ver el avance de tu obra.</p>
          <input type="text" placeholder="Usuario / ID Proyecto" className="w-full mb-3 p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
          <input type="password" placeholder="Contraseña" className="w-full mb-6 p-2 border rounded dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
          <button className="w-full bg-maliGreen text-white py-2 rounded font-bold">Ingresar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Proyecto #ML-2023-849</h1>
            <p className="text-gray-500 dark:text-gray-400">Villa Bamako - Cliente: Sr. Diarra</p>
          </div>
          <div className="mt-4 md:mt-0 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 px-4 py-2 rounded-full font-bold text-sm">
            Estado: En Construcción (65%)
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Timeline */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold mb-6 dark:text-white">Avance de Obra</h2>
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-slate-600"></div>
                <div className="space-y-8">
                  {[
                    { title: 'Cimientos y Estructura', date: '15 Ene 2024', status: 'completed' },
                    { title: 'Muros y Techado', date: '28 Feb 2024', status: 'completed' },
                    { title: 'Instalaciones Eléctricas', date: '15 Mar 2024', status: 'current' },
                    { title: 'Acabados Finales', date: 'Pendiente', status: 'pending' },
                  ].map((item, idx) => (
                    <div key={idx} className="relative flex items-center">
                      <div className={`w-16 flex-shrink-0 flex justify-center z-10 bg-white dark:bg-slate-800`}>
                        {item.status === 'completed' ? (
                          <CheckCircle className="text-green-500" size={24} />
                        ) : item.status === 'current' ? (
                          <div className="w-6 h-6 rounded-full bg-blue-500 border-4 border-blue-100 dark:border-blue-900"></div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-slate-600"></div>
                        )}
                      </div>
                      <div className="ml-4 flex-1">
                        <h4 className="font-bold text-gray-900 dark:text-white">{item.title}</h4>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 dark:text-white">
                <Camera size={20} /> Últimas Fotos y Videos
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <img 
                    key={i} 
                    src={`https://picsum.photos/300/300?random=${20+i}`} 
                    alt={`Progreso ${i}`} 
                    className="rounded-lg object-cover w-full h-32 hover:opacity-90 cursor-pointer border border-gray-200 dark:border-slate-600"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 dark:text-white">
                <FileText size={20} /> Documentos
              </h2>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-sm p-2 bg-gray-50 dark:bg-slate-700 rounded">
                  <span className="text-gray-700 dark:text-gray-300">Contrato.pdf</span>
                  <button className="text-blue-600 dark:text-blue-400 font-semibold">Descargar</button>
                </li>
                <li className="flex justify-between items-center text-sm p-2 bg-gray-50 dark:bg-slate-700 rounded">
                  <span className="text-gray-700 dark:text-gray-300">Planos_Arq.pdf</span>
                  <button className="text-blue-600 dark:text-blue-400 font-semibold">Descargar</button>
                </li>
                <li className="flex justify-between items-center text-sm p-2 bg-gray-50 dark:bg-slate-700 rounded">
                  <span className="text-gray-700 dark:text-gray-300">Factura_001.pdf</span>
                  <button className="text-blue-600 dark:text-blue-400 font-semibold">Descargar</button>
                </li>
              </ul>
            </div>

            <div className="bg-primary dark:bg-slate-950 text-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold mb-4">Resumen Financiero</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Presupuesto Total:</span>
                  <span className="font-bold">75,000 €</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Pagado:</span>
                  <span className="font-bold text-maliGreen">48,750 €</span>
                </div>
                <div className="flex justify-between text-sm border-t border-gray-600 pt-2">
                  <span className="text-gray-300">Pendiente:</span>
                  <span className="font-bold text-maliRed">26,250 €</span>
                </div>
                <button className="w-full bg-maliYellow text-primary font-bold py-2 rounded mt-4 hover:bg-yellow-400 transition-colors">
                  Realizar Pago
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;