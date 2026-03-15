import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function KpiCard({ label, value, icon, color = '#ff6600' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-[#171923] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10"
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon name={icon} className="w-6 h-6" style={{ color }} />
        </div>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-right"
        >
          <div className="text-white text-3xl md:text-4xl font-bold font-['Inter']">{value}</div>
          <div className="text-gray-400 text-sm mt-1">{label}</div>
        </motion.div>
      </div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="h-1 rounded-full mt-4"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
}