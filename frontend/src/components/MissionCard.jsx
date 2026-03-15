import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const MissionCard = ({ mission, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'in-progress': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-orange-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:border-[#ff6600] hover:shadow-[0_8px_32px_rgba(255,102,0,0.15)] hover:bg-[#252c39]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-white font-['Inter'] font-semibold text-lg mb-1">{mission.name}</h3>
          <p className="text-gray-400 text-sm mb-2">{mission.description}</p>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(mission.status)}`}>
              {mission.status}
            </span>
            <span className={`text-xs font-medium ${getPriorityColor(mission.priority)}`}>
              <Icon name="AlertCircle" className="w-3 h-3 inline mr-1" />
              {mission.priority}
            </span>
          </div>
        </div>
        <Icon name="MoreVertical" className="w-5 h-5 text-gray-500" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="Truck" className="w-4 h-4 text-[#ff6600]" />
            <span className="text-gray-300 text-sm">{mission.vehicle}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="User" className="w-4 h-4 text-[#ff6600]" />
            <span className="text-gray-300 text-sm">{mission.driver}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="MapPin" className="w-4 h-4 text-gray-500" />
            <span className="text-gray-400 text-sm">{mission.origin}</span>
          </div>
          <Icon name="ArrowRight" className="w-4 h-4 text-gray-500" />
          <div className="flex items-center gap-2">
            <Icon name="Flag" className="w-4 h-4 text-gray-500" />
            <span className="text-gray-400 text-sm">{mission.destination}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#252c39]">
          <div className="flex items-center gap-2">
            <Icon name="Calendar" className="w-4 h-4 text-gray-500" />
            <span className="text-gray-400 text-sm">{mission.departureDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Clock" className="w-4 h-4 text-gray-500" />
            <span className="text-gray-400 text-sm">{mission.estimatedDuration}</span>
          </div>
        </div>

        {mission.freight && (
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <Icon name="Package" className="w-4 h-4 text-gray-500" />
              <span className="text-gray-400 text-sm">{mission.freight.type}</span>
            </div>
            <span className="text-gray-300 text-sm font-medium">{mission.freight.weight}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-[#252c39]">
          <span className="text-gray-500 text-sm">Distance</span>
          <span className="text-white font-medium">{mission.distance}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MissionCard;