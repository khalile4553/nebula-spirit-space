import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const MissionCard = ({ mission, onStatusChange, userRole }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('missionId', mission.id);
    e.dataTransfer.setData('currentStatus', mission.status);
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const priorityColors = {
    high: 'bg-[#ff6600]/20 text-[#ff6600] border-[#ff6600]/30',
    medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    low: 'bg-green-500/20 text-green-500 border-green-500/30'
  };

  const canDrag = userRole === 'admin' || userRole === 'dispatcher';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      draggable={canDrag}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`bg-[#171923] border border-[#252c39] rounded-2xl p-4 cursor-${canDrag ? 'move' : 'default'} transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(94,106,210,0.2)] ${
        isDragging ? 'opacity-50 scale-95' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-['Inter'] font-semibold text-white text-sm leading-tight">
          {mission.title}
        </h3>
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[mission.priority]}`}>
          {mission.priority}
        </span>
      </div>
      
      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Icon name="MapPin" className="w-3 h-3" />
          <span>{mission.origin} → {mission.destination}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Icon name="Truck" className="w-3 h-3" />
          <span>{mission.vehicle}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Icon name="Clock" className="w-3 h-3" />
          <span>{new Date(mission.scheduledDate).toLocaleDateString('fr-TN')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={mission.driverAvatar}
            alt={mission.driverName}
            className="w-6 h-6 rounded-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/24x24/e2e8f0/64748b?text=D';
            }}
          />
          <span className="text-gray-300 text-xs">{mission.driverName}</span>
        </div>
        <span className="text-[#5E6AD2] text-xs font-medium">
          {mission.distance} km
        </span>
      </div>
    </motion.div>
  );
};

const KanbanColumn = ({ status, missions, onStatusChange, userRole }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const missionId = e.dataTransfer.getData('missionId');
    const currentStatus = e.dataTransfer.getData('currentStatus');
    
    if (currentStatus !== status) {
      onStatusChange(missionId, status);
    }
  };

  const statusIcons = {
    'pending': 'Clock',
    'in-progress': 'Truck',
    'completed': 'CheckCircle',
    'cancelled': 'XCircle'
  };

  const statusColors = {
    'pending': 'text-yellow-500',
    'in-progress': 'text-[#5E6AD2]',
    'completed': 'text-green-500',
    'cancelled': 'text-red-500'
  };

  return (
    <motion.div
      layout
      className={`flex-1 min-w-[300px] bg-[#00101e] border border-[#252c39] rounded-2xl p-4 transition-all duration-300 ${
        isDragOver ? 'border-[#5E6AD2] shadow-[0_0_32px_rgba(94,106,210,0.3)]' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#252c39]">
        <Icon name={statusIcons[status]} className={`w-5 h-5 ${statusColors[status]}`} />
        <h2 className="font-['Inter'] font-semibold text-white text-lg">
          {status === 'in-progress' ? 'En cours' : 
           status === 'pending' ? 'En attente' :
           status === 'completed' ? 'Terminé' : 'Annulé'}
        </h2>
        <span className="ml-auto bg-[#252c39] text-gray-300 text-sm px-2 py-1 rounded-full">
          {missions.length}
        </span>
      </div>
      
      <div className="space-y-3 min-h-[200px]">
        <AnimatePresence>
          {missions.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              onStatusChange={onStatusChange}
              userRole={userRole}
            />
          ))}
        </AnimatePresence>
        
        {missions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-gray-500">
            <Icon name="Inbox" className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">Aucune mission</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default function MissionKanbanBoard({ missions, onStatusChange, statuses, userRole }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-[600px] bg-[#050506]">
        <div className="flex items-center gap-3 text-[#5E6AD2]">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5E6AD2]"></div>
          <span className="font-['Inter'] text-white">Chargement...</span>
        </div>
      </div>
    );
  }

  const missionsByStatus = statuses.reduce((acc, status) => {
    acc[status] = missions.filter(mission => mission.status === status);
    return acc;
  }, {});

  return (
    <div className="w-full bg-[#050506] p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6"
      >
        <h1 className="font-['Inter'] text-3xl md:text-4xl font-bold text-white mb-2">
          Tableau des Missions
        </h1>
        <p className="font-['Inter'] text-gray-400 text-lg">
          Glissez et déposez pour changer le statut des missions
        </p>
      </motion.div>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {statuses.map((status, index) => (
          <motion.div
            key={status}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-shrink-0"
          >
            <KanbanColumn
              status={status}
              missions={missionsByStatus[status] || []}
              onStatusChange={onStatusChange}
              userRole={userRole}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}