import React, { useState, useMemo } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  vehicleType: () => faker.helpers?.arrayElement?.(['Truck', 'Trailer', 'Van']) || 'Truck',
  brand: () => faker.vehicle?.manufacturer?.() || 'Mercedes',
  model: () => faker.vehicle?.model?.() || 'Actros',
  plate: () => faker.vehicle?.vin?.()?.slice(0, 8).toUpperCase() || 'TN123456',
  year: () => faker.number?.int?.({ min: 2015, max: 2024 }) || 2020,
  status: () => faker.helpers?.arrayElement?.(['Active', 'Maintenance', 'Inactive']) || 'Active',
  mileage: () => faker.number?.int?.({ min: 50000, max: 800000 }) || 200000,
  fuelType: () => faker.helpers?.arrayElement?.(['Diesel', 'Electric', 'Hybrid']) || 'Diesel',
  lastService: () => faker.date?.recent?.(60)?.toISOString?.() || new Date().toISOString(),
  driver: () => faker.person?.fullName?.() || 'John Doe',
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function FleetTable({ fleet = [], onEdit, onDelete }) {
  const [sortKey, setSortKey] = useState('plate');
  const [sortDir, setSortDir] = useState('asc');
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const sorted = useMemo(() => {
    const copy = [...fleet];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      if (typeof av === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return 0;
    });
    return copy;
  }, [fleet, sortKey, sortDir]);

  const filtered = useMemo(() => {
    return sorted.filter(v => {
      const matchesText = filter ? v.plate.toLowerCase().includes(filter.toLowerCase()) || v.brand.toLowerCase().includes(filter.toLowerCase()) || v.model.toLowerCase().includes(filter.toLowerCase()) || v.driver.toLowerCase().includes(filter.toLowerCase()) : true;
      const matchesStatus = statusFilter === 'All' ? true : v.status === statusFilter;
      return matchesText && matchesStatus;
    });
  }, [sorted, filter, statusFilter]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-500/10 text-green-400';
      case 'Maintenance': return 'bg-orange-500/10 text-orange-400';
      case 'Inactive': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="w-full font-['Inter'] text-white">
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Rechercher..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-[#171923] border border-[#252c39] rounded-2xl px-4 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
          />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-[#171923] border border-[#252c39] rounded-2xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
          >
            <option>All</option>
            <option>Active</option>
            <option>Maintenance</option>
            <option>Inactive</option>
          </select>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#ff6600] hover:bg-[#ff8533] text-black font-semibold px-4 py-2 rounded-2xl shadow-[0_4px_20px_rgba(255,102,0,0.4)]"
          onClick={() => onEdit && onEdit(null)}
        >
          <Icon name="Plus" className="inline w-4 h-4 mr-2" />
          Ajouter véhicule
        </motion.button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-[#171923] border border-[#252c39] shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
        <table className="min-w-full text-sm">
          <thead className="bg-[#001f3f]/30">
            <tr>
              {[
                { key: 'plate', label: 'Immatriculation' },
                { key: 'brand', label: 'Marque' },
                { key: 'model', label: 'Modèle' },
                { key: 'type', label: 'Type' },
                { key: 'year', label: 'Année' },
                { key: 'status', label: 'Statut' },
                { key: 'mileage', label: 'Kilométrage' },
                { key: 'fuelType', label: 'Carburant' },
                { key: 'driver', label: 'Chauffeur' },
                { key: 'actions', label: '' },
              ].map(col => (
                <th
                  key={col.key}
                  onClick={col.key !== 'actions' ? () => handleSort(col.key) : undefined}
                  className={`px-4 py-3 text-left font-semibold text-gray-300 ${col.key !== 'actions' ? 'cursor-pointer hover:text-white' : ''}`}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.key !== 'actions' && (
                      <Icon name={sortKey === col.key && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-3 h-3" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((v, idx) => (
                <motion.tr
                  key={v.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border-t border-[#252c39] hover:bg-[#252c39]/50"
                >
                  <td className="px-4 py-3 font-mono text-cyan-300">{v.plate}</td>
                  <td className="px-4 py-3">{v.brand}</td>
                  <td className="px-4 py-3">{v.model}</td>
                  <td className="px-4 py-3">{v.type}</td>
                  <td className="px-4 py-3">{v.year}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusColor(v.status)}`}>
                      <span className={`w-2 h-2 rounded-full ${v.status === 'Active' ? 'bg-green-400' : v.status === 'Maintenance' ? 'bg-orange-400' : 'bg-red-400'}`} />
                      {v.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{v.mileage.toLocaleString()} km</td>
                  <td className="px-4 py-3">{v.fuelType}</td>
                  <td className="px-4 py-3">{v.driver}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onEdit && onEdit(v)}
                        className="text-cyan-400 hover:text-cyan-300"
                      >
                        <Icon name="Edit2" className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDelete && onDelete(v.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Icon name="Trash2" className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Icon name="Truck" className="w-12 h-12 mx-auto mb-3 opacity-40" />
            Aucun véhicule trouvé
          </div>
        )}
      </div>
    </div>
  );
}