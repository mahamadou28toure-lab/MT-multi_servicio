import React, { useState } from 'react';
import { Quote, MessageSquarePlus, X, Check } from 'lucide-react';
import { Testimonial } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Moussa Traoré",
    role: "Residente en Francia",
    location: "París",
    content: "Gracias a MT pude construir la casa para mis padres en Kayes sin tener que viajar constantemente. Las fotos semanales me dieron mucha paz mental."
  },
  {
    id: 2,
    name: "Aminata Diallo",
    role: "Residente en España",
    location: "Madrid",
    content: "Compré un terreno en Bamako a través de ellos. Gestionaron todos los papeles legales y la transacción fue muy segura. Totalmente recomendados."
  },
  {
    id: 3,
    name: "Sekou Cissé",
    role: "Residente en Alemania",
    location: "Berlin",
    content: "La calidad de los materiales y la profesionalidad del equipo de construcción superaron mis expectativas. Mi casa en Sotuba es hermosa."
  }
];

const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Close modal after showing success message
      setTimeout(() => {
        setIsSuccess(false);
        setIsModalOpen(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="py-20 bg-gray-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{t('homeButtons.testimonials')}</h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">{t('homeButtons.descTesti')}</p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-8 bg-maliGreen hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            <MessageSquarePlus size={20} />
            {t('testimonials.writeBtn')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div key={test.id} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg relative transition-colors duration-300 border border-gray-100 dark:border-slate-700">
              <Quote size={40} className="text-maliGreen/20 dark:text-maliGreen/40 absolute top-6 left-6" />
              <p className="text-gray-700 dark:text-gray-200 italic mb-8 relative z-10 pt-6">"{test.content}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 dark:bg-slate-700 rounded-full flex items-center justify-center font-bold text-gray-500 dark:text-gray-300">
                  {test.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">{test.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{test.role} - {test.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all scale-100">
            {isSuccess ? (
              <div className="p-12 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-6">
                  <Check size={32} className="text-maliGreen" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('testimonials.success')}</h3>
              </div>
            ) : (
              <>
                <div className="bg-primary dark:bg-slate-950 p-6 flex justify-between items-center text-white">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <MessageSquarePlus size={24} /> {t('testimonials.formTitle')}
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="hover:text-gray-300 transition-colors">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {t('testimonials.formName')}
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {t('testimonials.formLocation')}
                    </label>
                    <input 
                      required
                      type="text" 
                      className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {t('testimonials.formMessage')}
                    </label>
                    <textarea 
                      required
                      rows={4} 
                      className="w-full border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-maliGreen text-white font-bold py-3 rounded-lg hover:bg-green-600 shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      t('testimonials.submit')
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonials;