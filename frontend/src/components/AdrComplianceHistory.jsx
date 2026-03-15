import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const getStatusColor = (result) => {
  switch (result.toLowerCase()) {
    case 'pass':
      return 'text-green-400 bg-green-400/10';
    case 'fail':
      return 'text-red-400 bg-red-400/10';
    case 'pending':
      return 'text-yellow-400 bg-yellow-400/10';
    default:
      return 'text-gray-400 bg-gray-400/10';
  }
};

const getStatusIcon = (result) => {
  switch (result.toLowerCase()) {
    case 'pass':
      return 'CheckCircle';
    case 'fail':
      return 'XCircle';
    case 'pending':
      return 'Clock';
    default:
      return 'HelpCircle';
  }
};

export default function AdrComplianceHistory({ records }) {
  if (!records || records.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-[#171923] rounded-2xl p-8 border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-sm"
      >
        <div className="text-center">
          <Icon name="FileX" className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-white mb-2">Aucun enregistrement ADR</h3>
          <p className="text-gray-400">Aucune donnée de conformité ADR disponible.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-[#171923] rounded-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-sm overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-white/10">
        <h2 className="text-xl font-semibold text-white">Historique de conformité ADR</h2>
        <p className="text-sm text-gray-400 mt-1">Suivi des inspections et certifications ADR</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#252c39]/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Véhicule
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Classe ADR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Date d'inspection
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Résultat
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {records.map((record, index) => (
              <motion.tr
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-[#252c39]/30 transition-colors duration-200"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-[#001f3f] rounded-2xl flex items-center justify-center">
                        <Icon name="Truck" className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-white">
                        {record.vehicle}
                      </div>
                      <div className="text-sm text-gray-400">
                        {record.vehicleId}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-white">{record.adrClass}</div>
                  <div className="text-sm text-gray-400">{record.adrDescription}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-white">
                    {format(new Date(record.inspectionDate), 'dd MMM yyyy', { locale: 'fr' })}
                  </div>
                  <div className="text-sm text-gray-400">
                    {format(new Date(record.inspectionDate), 'HH:mm')}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(record.result)}`}>
                    <Icon name={getStatusIcon(record.result)} className="w-3 h-3 mr-1" />
                    {record.result}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-[#ff6600] hover:text-[#ff8533] transition-colors duration-200 hover:scale-102 transform">
                    <Icon name="Eye" className="w-4 h-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}