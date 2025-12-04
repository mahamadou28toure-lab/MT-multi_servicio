import React, { useState } from 'react';
import { CollaborationType } from '../types';
import { Truck, Briefcase, User, Home } from 'lucide-react';

const Collaborate: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CollaborationType>(CollaborationType.SELLER);

  const tabs = [
    { id: CollaborationType.SELLER, label: 'Vender mi Casa', icon: <Home size={18} />, color: 'text-maliGreen' },
    { id: CollaborationType.SUPPLIER, label: 'Proveedor Material', icon: <Briefcase size={18} />, color: 'text-maliYellow' },
    { id: CollaborationType.TRUCK_OWNER, label: 'Dueño de Camión', icon: <Truck size={18} />, color: 'text-maliRed' },
    { id: CollaborationType.DRIVER, label: 'Chofer Profesional', icon: <User size={18} />, color: 'text-secondary' },
  ];

  const renderInput = (label: string, placeholder?: string, type: string = "text") => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <input 
        type={type} 
        className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" 
        placeholder={placeholder} 
      />
    </div>
  );

  const renderSellerForm = () => (
    <form className="space-y-6 animate-fadeIn">
      <div className="border-b border-gray-200 dark:border-slate-700 pb-4 mb-6">
        <h3 className="text-2xl font-bold text-primary dark:text-blue-400">Vender Propiedad</h3>
        <p className="text-textLight dark:text-gray-400 text-sm">Conecta con compradores en Europa</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderInput("Nombre Completo")}
        {renderInput("Teléfono", "+223...")}
        {renderInput("Ciudad / Barrio", "Ej: Bamako - Kalaban Coura")}
        {renderInput("Precio Deseado (CFA/EUR)")}
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Breve Descripción</label>
        <textarea rows={3} className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Ej: Casa de 3 habitaciones, 3 baños..."></textarea>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Foto de la casa o terreno</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-slate-600 border-dashed rounded-lg hover:border-primary transition-colors cursor-pointer bg-gray-50 dark:bg-slate-700">
          <div className="space-y-1 text-center">
             <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            <div className="flex text-sm text-gray-600 dark:text-gray-300 justify-center">
              <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-primary hover:text-blue-500 focus-within:outline-none">
                <span>Subir un archivo</span>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
              </label>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG hasta 10MB</p>
          </div>
        </div>
      </div>
      <button type="button" className="w-full bg-maliGreen text-white font-bold py-4 rounded-lg hover:bg-green-600 shadow-md transition-transform hover:-translate-y-1">Publicar Propiedad</button>
    </form>
  );

  const renderGenericForm = (title: string, subtitle: string, placeholderRole: string) => (
    <form className="space-y-6 animate-fadeIn">
      <div className="border-b border-gray-200 dark:border-slate-700 pb-4 mb-6">
        <h3 className="text-2xl font-bold text-primary dark:text-blue-400">{title}</h3>
        <p className="text-textLight dark:text-gray-400 text-sm">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderInput("Nombre de Empresa / Persona")}
        {renderInput("Teléfono")}
        {renderInput("Ciudad Base")}
        {renderInput("Experiencia / Servicios", placeholderRole)}
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Mensaje / Detalles</label>
        <textarea rows={4} className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg shadow-sm p-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"></textarea>
      </div>
      <button type="button" className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-700 shadow-md transition-transform hover:-translate-y-1">Enviar Solicitud</button>
    </form>
  );

  return (
    <div className="py-12 bg-softGray dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary dark:text-white mb-4">Trabaja con Nosotros</h1>
          <p className="text-xl text-textLight dark:text-gray-400">Únete a la red más grande de construcción y servicios en Mali.</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col md:flex-row border border-gray-100 dark:border-slate-700">
          {/* Sidebar Tabs */}
          <div className="md:w-72 bg-slate-900 dark:bg-slate-950 text-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-400">Categorías</h2>
            <nav className="space-y-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-primary text-white shadow-lg transform scale-105' 
                      : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-white' : tab.color}>{tab.icon}</span>
                  <span className="text-base font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
            
            <div className="mt-12 p-4 bg-slate-800 dark:bg-slate-900 rounded-xl">
              <p className="text-xs text-gray-400 leading-relaxed">
                "Colaborar con MT multi_servicio me ha permitido tener clientes fijos desde Europa."
                <br/><span className="text-maliYellow mt-2 block font-bold">- Oumar, Chofer</span>
              </p>
            </div>
          </div>

          {/* Form Area */}
          <div className="flex-1 p-8 md:p-12 bg-white dark:bg-slate-800 transition-colors duration-300">
            {activeTab === CollaborationType.SELLER && renderSellerForm()}
            {activeTab === CollaborationType.SUPPLIER && renderGenericForm('Registro de Proveedores', 'Vende tus materiales a proyectos garantizados', 'Ej: Cemento, Ladrillos...')}
            {activeTab === CollaborationType.TRUCK_OWNER && renderGenericForm('Dueños de Camiones', 'Rentabiliza tu vehículo', 'Ej: Camión Volquete 10T...')}
            {activeTab === CollaborationType.DRIVER && renderGenericForm('Registro de Choferes', 'Encuentra trabajo seguro', 'Ej: Licencia C, 5 años experiencia...')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collaborate;