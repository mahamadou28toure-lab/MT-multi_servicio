import React from 'react';
import { ArrowRight, Hammer, ShoppingCart, Users, Info, FileText, Activity, MessageCircle, Building2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HomeProps {
  onNavigate: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const mainButtons = [
    { 
      title: t('homeButtons.build'), 
      path: "/build", 
      icon: <Hammer size={48} />, 
      color: "bg-maliGreen", 
      textColor: "text-white",
      desc: t('homeButtons.descBuild')
    },
    { 
      title: t('homeButtons.buy'), 
      path: "/buy", 
      icon: <ShoppingCart size={48} />, 
      color: "bg-primary", 
      textColor: "text-white",
      desc: t('homeButtons.descBuy') 
    },
    { 
      title: t('homeButtons.collaborate'), 
      path: "/collaborate", 
      icon: <Users size={48} />, 
      color: "bg-maliRed", 
      textColor: "text-white",
      desc: t('homeButtons.descCollab')
    },
    { 
      title: t('homeButtons.howItWorks'), 
      path: "/how-it-works", 
      icon: <Info size={48} />, 
      color: "bg-secondary", 
      textColor: "text-white",
      desc: t('homeButtons.descHow') 
    },
    { 
      title: t('homeButtons.models'), 
      path: "/models", 
      icon: <Building2 size={48} />, 
      color: "bg-maliYellow", 
      textColor: "text-primaryDark",
      desc: t('homeButtons.descModels') 
    },
    { 
      title: t('homeButtons.tracking'), 
      path: "/tracking", 
      icon: <Activity size={48} />, 
      color: "bg-slate-700", 
      textColor: "text-white",
      desc: t('homeButtons.descTrack') 
    },
    { 
      title: t('homeButtons.about'), 
      path: "/about", 
      icon: <Users size={48} />, 
      color: "bg-gray-200 dark:bg-slate-600", 
      textColor: "text-primary dark:text-white",
      desc: t('homeButtons.descAbout') 
    },
    { 
      title: t('homeButtons.testimonials'), 
      path: "/testimonials", 
      icon: <MessageCircle size={48} />, 
      color: "bg-teal-600", 
      textColor: "text-white",
      desc: t('homeButtons.descTesti') 
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center justify-center text-white py-12">
        <div className="absolute inset-0 z-0 bg-primaryDark">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Construcción en Mali" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primaryDark/95 dark:from-slate-900/90 dark:to-black/95"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto animate-fadeIn">
          {/* Brand Tag */}
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-maliYellow font-bold tracking-widest mb-8 text-sm md:text-base uppercase shadow-lg">
            MT multi_servicio
          </span>

          {/* Main Welcome Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 drop-shadow-xl leading-tight text-white">
            {t('hero.welcome')} <span className="text-secondary">{t('hero.europe')}</span> {t('hero.mali') === 'le Mali' ? 'et' : 'y'} <span className="text-maliGreen">{t('hero.mali')}</span>
            <span className="block mt-4 text-2xl md:text-4xl lg:text-5xl font-medium text-gray-100">
              {t('hero.slogan')} <span className="text-maliYellow border-b-4 border-maliYellow/50">{t('hero.dreams')}</span>, {t('hero.care')} <span className="text-blue-300 border-b-4 border-blue-300/50">{t('hero.future')}</span>
            </span>
          </h1>

          {/* Motivational Quote */}
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="bg-black/20 p-6 md:p-8 rounded-xl border-l-4 border-maliRed backdrop-blur-sm shadow-2xl">
              <p className="text-lg md:text-2xl text-gray-100 font-serif italic leading-relaxed">
                {t('hero.quote')}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => onNavigate('/build')}
              className="bg-maliGreen hover:bg-green-600 text-white font-bold py-5 px-10 rounded-full transition-all transform hover:scale-105 text-xl flex items-center justify-center gap-3 shadow-xl border-2 border-transparent hover:border-white/20"
            >
              {t('hero.btnStart')} <ArrowRight size={24} className="rtl:rotate-180" />
            </button>
            <button 
              onClick={() => onNavigate('/buy')}
              className="bg-white/10 hover:bg-white hover:text-primary text-white backdrop-blur-sm font-bold py-5 px-10 rounded-full transition-all transform hover:scale-105 text-xl shadow-xl border border-white/30"
            >
              {t('hero.btnProps')}
            </button>
          </div>
        </div>
      </section>

      {/* Main Access Grid - Big Buttons */}
      <section className="py-20 bg-softGray dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white">{t('sections.services')}</h2>
            <p className="mt-4 text-xl text-textLight dark:text-gray-400">{t('sections.servicesDesc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mainButtons.map((btn, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(btn.path)}
                className={`${btn.color} ${btn.textColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center h-72 justify-center group relative overflow-hidden`}
              >
                {/* Decorative circle background */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full transition-transform group-hover:scale-150"></div>
                
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300 relative z-10">
                  {btn.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 relative z-10">{btn.title}</h3>
                <p className="opacity-90 text-sm font-medium leading-relaxed relative z-10">{btn.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Info Section */}
      <section className="py-24 bg-white dark:bg-slate-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">{t('sections.trust')}</h2>
              <p className="text-lg text-textLight dark:text-gray-300 leading-relaxed mb-6">
                {t('sections.trustDesc')}
              </p>
              <ul className="space-y-4">
                {[
                  "Seguimiento en tiempo real con fotos y videos.",
                  "Pagos seguros y escalonados según avance.",
                  "Documentación legal verificada en Mali.",
                  "Red de profesionales certificados."
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="bg-green-100 dark:bg-green-900 p-1 rounded-full mr-3 mt-1">
                      <ArrowRight size={16} className="text-maliGreen dark:text-green-400 rtl:rotate-180" />
                    </div>
                    <span className="text-textMain dark:text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => onNavigate('/about')}
                className="mt-8 text-primary dark:text-blue-400 font-bold text-lg hover:text-secondary flex items-center gap-2 group"
              >
                {t('sections.moreInfo')} 
                <span className="transform transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180">&rarr;</span>
              </button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-maliYellow/20 rounded-xl transform rotate-3"></div>
              <div className="absolute -inset-4 bg-primary/10 rounded-xl transform -rotate-3"></div>
              <img 
                src="https://picsum.photos/600/400?random=50" 
                alt="Reunión de equipo" 
                className="relative rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;