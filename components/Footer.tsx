import React from 'react';
import { Facebook, Instagram, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              MT <span className="text-maliGreen">multi_servicio</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              La plataforma líder para la diáspora maliense. Construcción, compraventa y logística con estándares europeos y corazón africano.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Servicios</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button className="hover:text-maliGreen transition-colors">Construcción</button></li>
              <li><button className="hover:text-maliGreen transition-colors">Venta de Terrenos</button></li>
              <li><button className="hover:text-maliGreen transition-colors">Alquiler de Maquinaria</button></li>
              <li><button className="hover:text-maliGreen transition-colors">Consultoría Legal</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Contacto</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex flex-col gap-1">
                 <span className="text-white font-semibold flex items-center gap-2">
                   <span className="w-2 h-2 bg-maliGreen rounded-full"></span> Bamako, Mali
                 </span>
                 <a href="tel:+22379411619" className="hover:text-maliGreen transition-colors pl-4 flex items-center gap-1">
                   <Phone size={12} /> +223 79 41 16 19
                 </a>
              </li>
              <li className="flex flex-col gap-1">
                 <span className="text-white font-semibold flex items-center gap-2">
                   <span className="w-2 h-2 bg-blue-500 rounded-full"></span> París, Francia
                 </span>
                 <a href="tel:+33605890746" className="hover:text-blue-400 transition-colors pl-4 flex items-center gap-1">
                    <Phone size={12} /> +33 605 89 07 46
                 </a>
              </li>
              <li className="flex flex-col gap-1">
                 <span className="text-white font-semibold flex items-center gap-2">
                   <span className="w-2 h-2 bg-red-500 rounded-full"></span> España
                 </span>
                 <a href="tel:+34603182623" className="hover:text-red-400 transition-colors pl-4 flex items-center gap-1">
                    <Phone size={12} /> +34 603 18 26 23
                 </a>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <a href="mailto:Mahamadou28toure@gmail.com" className="text-white hover:text-maliYellow transition-colors flex flex-col gap-1">
                  <span className="text-slate-400 text-xs uppercase font-bold">Correo Electrónico:</span>
                  <span className="flex items-center gap-2"><Mail size={14} /> Mahamadou28toure@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button className="hover:text-white">Política de Privacidad</button></li>
              <li><button className="hover:text-white">Términos y Condiciones</button></li>
              <li><button className="hover:text-white">Aviso Legal</button></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} MT multi_servicio. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             {/* Social placeholders */}
             <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer text-white">
                <Facebook size={16} />
             </div>
             <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors cursor-pointer text-white">
                <Instagram size={16} />
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;