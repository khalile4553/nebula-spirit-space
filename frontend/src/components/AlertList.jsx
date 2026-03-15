import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'Alert description here.',
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 3 }) => faker.number?.int?.(options) || 1,
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const alertIcons = {
  ADR: 'AlertTriangle',
  system: 'Cpu',
  vehicle: 'Truck',
  payment: 'CreditCard',
  route: 'Route',
  maintenance: 'Wrench',
};

const alertColors = {
  ADR: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  system: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  vehicle: 'bg-green-500/10 text-green-400 border-green-500/20',
  payment: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  route: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  maintenance: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
};

function AlertList({ alerts = [], onDismiss }) {
  const [dismissed, setDismissed] = useState(new Set());

  const handleDismiss = (id) => {
    setDismissed((prev) => new Set(prev).add(id));
    if (onDismiss) onDismiss(id);
  };

  const visibleAlerts = alerts.filter((a) => !dismissed.has(a.id));

  return (
    <div className="w-full font-['Inter']">
      <AnimatePresence>
        {visibleAlerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-16 text-gray-400"
          >
            <Icon name="BellOff" className="w-12 h-12 mb-4" />
            <p className="text-lg">Aucune alerte</p>
          </motion.div>
        )}

        <div className="space-y-3">
          {visibleAlerts.map((alert, idx) => (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className={[
                'p-4 rounded-2xl border backdrop-blur-sm',
                'bg-[#171923] border-gray-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)]',
                alertColors[alert.type] || alertColors.system,
              ].join(' ')}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <Icon
                    name={alertIcons[alert.type] || 'Info'}
                    className="w-5 h-5 mt-0.5"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white">
                      {alert.title}
                    </h4>
                    <span className="text-xs text-gray-400">
                      {format(new Date(alert.timestamp), 'HH:mm')}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-300 leading-relaxed">
                    {alert.message}
                  </p>

                  {alert.meta && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                      <Icon name="Tag" className="w-3 h-3" />
                      <span>{alert.meta}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleDismiss(alert.id)}
                  className="flex-shrink-0 p-1 rounded-full text-gray-500 hover:text-white hover:bg-white/10 active:scale-95 transition-all duration-200"
                  aria-label="Dismiss alert"
                >
                  <Icon name="X" className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}

export default AlertList;