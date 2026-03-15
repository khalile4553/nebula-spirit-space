import React from 'react';
import { motion } from 'framer-motion';

const baseClasses = [
  { id: 1, name: 'Explosifs', color: '#ff4d4d', icon: 'Bomb' },
  { id: 2, name: 'Gaz', color: '#ff9f1c', icon: 'Cloud' },
  { id: 3, name: 'Liquides inflammables', color: '#ff6600', icon: 'Flame' },
  { id: 4, name: 'Solides inflammables', color: '#e67e22', icon: 'Fire' },
  { id: 5, name: 'Substances oxydantes', color: '#27ae60', icon: 'Atom' },
  { id: 6, name: 'Toxiques & infectieux', color: '#8e44ad', icon: 'Skull' },
  { id: 7, name: 'Matieres radioactives', color: '#f1c40f', icon: 'Radiation' },
  { id: 8, name: 'Corrosifs', color: '#e74c3c', icon: 'TestTube' },
  { id: 9, name: 'Divers dangereux', color: '#34495e', icon: 'AlertTriangle' }
];

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AdrClassSelector({ selectedClass, classes = baseClasses, onSelect }) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
      {classes.map((cls, idx) => {
        const isSelected = selectedClass === cls.id;
        return (
          <motion.button
            key={cls.id}
            onClick={() => onSelect(cls.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={[
              'flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300',
              'bg-[#171923] hover:bg-[#252c39]',
              isSelected
                ? 'border-[#ff6600] shadow-[0_0_16px_#ff660040]'
                : 'border-transparent hover:border-[#5E6AD2]'
            ].join(' ')}
          >
            <div
              className="w-12 h-12 mb-2 flex items-center justify-center rounded-full"
              style={{ backgroundColor: cls.color + '20' }}
            >
              <Icon
                name={cls.icon}
                className="w-6 h-6"
                style={{ color: cls.color }}
              />
            </div>
            <span className="text-xs text-center text-gray-100 font-['Inter'] leading-tight">
              {cls.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}