import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const { setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);
  
  // Diccionario local para la frase específica de bienvenida
  const welcomePhrases: Record<string, { title: string, btn: string }> = {
    es: {
      title: "Bienvenid@ a tu plataforma para construir el futuro de tu hogar en Mali",
      btn: "Comenzar"
    },
    fr: {
      title: "Bienvenue sur votre plateforme pour construire l'avenir de votre maison au Mali",
      btn: "Commencer"
    },
    en: {
      title: "Welcome to your platform to build the future of your home in Mali",
      btn: "Start"
    },
    de: {
      title: "Willkommen auf Ihrer Plattform, um die Zukunft Ihres Hauses in Mali zu bauen",
      btn: "Starten"
    },
    ar: {
      title: "مرحبًا بكم في منصتكم لبناء مستقبل منزلكم في مالي",
      btn: "ابدأ"
    },
    ru: {
      title: "Добро пожаловать на вашу платформу для строительства будущего вашего дома в Мали",
      btn: "Начать"
    },
    tr: {
      title: "Mali'deki evinizin geleceğini inşa etmek için platformunuza hoş geldiniz",
      btn: "Başla"
    }
  };

  // Estado local para el texto a mostrar
  const [currentText, setCurrentText] = useState(welcomePhrases.es);

  useEffect(() => {
    // 1. Detectar idioma del navegador
    const browserLang = navigator.language.split('-')[0];
    const supportedLangs: Language[] = ['es', 'fr', 'en', 'de', 'ar', 'ru', 'tr'];
    
    let targetLang: Language = 'es'; // Default

    if (supportedLangs.includes(browserLang as Language)) {
      targetLang = browserLang as Language;
    }

    // 2. Actualizar el contexto global de idioma
    setLanguage(targetLang);

    // 3. Actualizar el texto local de la pantalla
    if (welcomePhrases[targetLang]) {
      setCurrentText(welcomePhrases[targetLang]);
    }
    
    setMounted(true);
  }, []);

  // Imagen de paisaje verde y brillante
  const posterImage = "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=2070&auto=format&fit=crop";

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900 text-white overflow-hidden font-sans flex flex-col items-center justify-center">
      {/* Background Image with Poster Effect */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <img
          src={posterImage}
          alt="Mali Landscape Nature"
          className="w-full h-full object-cover"
        />
        {/* Sin overlay oscuro general, solo un toque muy ligero para el texto */}
        <div className="absolute inset-0 bg-black/5"></div>
        {/* Degradado solo en la parte inferior para que resalte el botón */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 max-w-4xl px-6 text-center transform transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        
        {/* Logo Badge */}
        <div className="mb-8 inline-block">
           <span className="py-2 px-6 rounded-full bg-black/20 backdrop-blur-md border border-white/40 text-maliYellow font-bold tracking-widest text-sm uppercase shadow-2xl">
             MT multi_servicio
           </span>
        </div>

        {/* Dynamic Welcome Phrase */}
        <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] leading-tight mb-12">
          {currentText.title}
        </h2>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="group bg-maliGreen hover:bg-green-600 text-white text-xl md:text-2xl font-bold py-5 px-16 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all transform hover:scale-105 border-2 border-white/30 flex items-center gap-3 mx-auto backdrop-blur-md"
        >
          {currentText.btn}
          <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform rtl:rotate-180" />
        </button>
      </div>
      
      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-2 flex shadow-lg">
        <div className="h-full w-1/3 bg-maliGreen"></div>
        <div className="h-full w-1/3 bg-maliYellow"></div>
        <div className="h-full w-1/3 bg-maliRed"></div>
      </div>
    </div>
  );
};

export default WelcomeScreen;