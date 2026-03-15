import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ThemeSwitcher({ dark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      className={`relative w-16 h-8 rounded-2xl flex items-center justify-between px-2 transition-all duration-300 ${
        dark
          ? 'bg-[#001f3f] shadow-[0_0_0_1px_rgba(255,102,0,0.2),_0_0_16px_rgba(0,31,63,0.6)]'
          : 'bg-white shadow-[0_0_0_1px_rgba(0,31,63,0.1),_0_4px_16px_rgba(0,31,63,0.08)]'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className={`absolute left-0 top-0 w-8 h-8 rounded-2xl flex items-center justify-center ${
          dark ? 'bg-[#ff6600]' : 'bg-[#001f3f]'
        }`}
        animate={{ x: dark ? 32 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <Icon
          name={dark ? 'Moon' : 'Sun'}
          className={`w-4 h-4 ${dark ? 'text-white' : 'text-white'}`}
        />
      </motion.div>
      <div className="flex items-center justify-between w-full">
        <Icon
          name="Sun"
          className={`w-4 h-4 ${dark ? 'text-gray-400' : 'text-transparent'}`}
        />
        <Icon
          name="Moon"
          className={`w-4 h-4 ${dark ? 'text-transparent' : 'text-gray-400'}`}
        />
      </div>
    </motion.button>
  );
}