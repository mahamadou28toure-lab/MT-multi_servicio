import React, { useState } from 'react';
import { Menu, X, Home, Hammer, ShoppingCart, Users, Info, FileText, Activity, Phone, Moon, Sun, Globe, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t('nav.home'), path: '/', icon: <Home size={18} /> },
    { label: t('nav.build'), path: '/build', icon: <Hammer size={18} /> },
    { label: t('nav.buy'), path: '/buy', icon: <ShoppingCart size={18} /> },
    { label: t('nav.collaborate'), path: '/collaborate', icon: <Users size={18} /> },
    { label: t('nav.howItWorks'), path: '/how-it-works', icon: <Info size={18} /> },
    { label: t('nav.models'), path: '/models', icon: <FileText size={18} /> },
    { label: t('nav.tracking'), path: '/tracking', icon: <Activity size={18} /> },
    { label: t('nav.about'), path: '/about', icon: <Users size={18} /> },
    { label: t('nav.testimonials'), path: '/testimonials', icon: <Phone size={18} /> },
  ];

  const languages = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  ];

  const handleNav = (path: string) => {
    onNavigate(path);
    setIsOpen(false);
  };

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <nav className="bg-primary dark:bg-slate-900 text-white sticky top-0 z-50 shadow-lg border-b border-white/10 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-2 md:gap-4">
            {/* Back Button - Visible only when NOT on home */}
            {currentPath !== '/' && (
              <button 
                onClick={() => handleNav('/')}
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg transition-all group mr-2"
                title={t('nav.backToServices')}
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform rtl:rotate-180" />
                <span className="hidden sm:inline font-medium text-sm">{t('nav.backToServices')}</span>
                <span className="sm:hidden font-medium text-sm">{t('nav.servicesShort')}</span>
              </button>
            )}

            {/* Logo */}
            <div className="flex items-center cursor-pointer flex-shrink-0" onClick={() => handleNav('/')}>
              <span className="font-bold text-xl md:text-2xl tracking-tight text-white hover:text-gray-200 transition-colors flex items-center gap-2">
                MT <span className="text-maliGreen bg-white/10 px-2 py-1 rounded lowercase">multi_servicio</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden xl:flex items-center space-x-1 flex-1 justify-center">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  currentPath === item.path
                    ? 'bg-white text-primary shadow-md transform scale-105'
                    : 'text-gray-200 hover:bg-primaryDark hover:text-white hover:scale-105'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side: Theme & Lang & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-yellow-300 hover:text-yellow-200"
              title="Cambiar Tema"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Language Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-2 p-2 rounded-md hover:bg-white/10 transition-colors text-sm font-medium"
              >
                <Globe size={18} />
                <span className="hidden md:inline">{currentLang.label}</span>
                <span className="md:hidden">{currentLang.flag}</span>
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-xl py-1 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-slate-700 animate-fadeIn z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as Language);
                        setShowLangMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-2"
                    >
                      <span>{lang.flag}</span>
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex xl:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white hover:bg-primaryDark focus:outline-none"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-primaryDark dark:bg-slate-950 pb-4 shadow-xl border-t border-blue-800 dark:border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`flex items-center w-full text-left px-4 py-4 rounded-md text-lg font-bold ${
                  currentPath === item.path
                    ? 'bg-maliGreen text-white'
                    : 'text-gray-300 hover:bg-primary hover:text-white'
                }`}
              >
                <span className="mr-4 rtl:ml-4 rtl:mr-0">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;