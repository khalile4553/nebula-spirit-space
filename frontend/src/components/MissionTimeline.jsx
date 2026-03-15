import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MissionTimeline({ timelineEvents }) {
  const statusColor = {
    completed: 'bg-[#ff6600]',
    inProgress: 'bg-[#001f3f]',
    pending: 'bg-gray-500',
    failed: 'bg-red-600'
  };

  const statusIcon = {
    completed: 'CheckCircle',
    inProgress: 'Clock',
    pending: 'Circle',
    failed: 'XCircle'
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Mission Timeline</h1>
          <p className="text-gray-400 mb-12">Track every checkpoint from departure to delivery.</p>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-800" />

            {timelineEvents.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="relative flex items-start mb-10"
              >
                <div className={`z-10 flex items-center justify-center w-16 h-16 rounded-2xl ${statusColor[event.status]} shadow-[0_8px_32px_rgba(0,31,63,0.4)]`}>
                  <Icon name={statusIcon[event.status]} className="w-6 h-6 text-white" />
                </div>

                <div className="ml-6 flex-1">
                  <div className="bg-[#171923]/60 backdrop-blur-xl rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">{event.title}</h3>
                      <span className="text-sm text-gray-400">{event.timestamp}</span>
                    </div>
                    <p className="text-gray-300 mb-3">{event.description}</p>
                    {event.tags && (
                      <div className="flex flex-wrap gap-2">
                        {event.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 text-xs rounded-full bg-[#252c39] text-gray-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}