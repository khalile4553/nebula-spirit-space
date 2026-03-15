import React, { useState, useRef, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LangSwitcher = ({ currentLang = 'en', onChange, supportedLangs = ['fr', 'en', 'ar'] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const langLabels = {
    fr: 'Français',
    en: 'English',
    ar: 'العربية'
  };

  const handleSelect = (lang) => {
    onChange(lang);
    setIsOpen(false);
  };

  const currentLabel = langLabels[currentLang] || langLabels.en;
  const isRTL = currentLang === 'ar';

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#001f3f]/20 text-white rounded-2xl border border-[#ff6600]/30 hover:bg-[#001f3f]/30 hover:scale-102 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#ff6600]/50"
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-sm font-['Inter']">{currentLabel}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <Icons.ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`absolute ${isRTL ? 'right-0' : 'left-0'} mt-2 w-40 origin-top-right bg-[#171923] border border-[#252c39] rounded-2xl shadow-[0_8px_32px_rgba(0,31,63,0.3)] backdrop-blur-md overflow-hidden z-50`}
          >
            <div className="py-1">
              {supportedLangs.map((lang) => (
                <motion.button
                  key={lang}
                  onClick={() => handleSelect(lang)}
                  className={`w-full text-left px-4 py-2 text-sm font-['Inter'] text-white hover:bg-[#ff6600]/20 transition-colors duration-200 ${currentLang === lang ? 'bg-[#ff6600]/30' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                >
                  {langLabels[lang]}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LangSwitcher;