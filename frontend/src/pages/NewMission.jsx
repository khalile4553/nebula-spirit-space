import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MissionForm from '../components/MissionForm';
import AdrClassSelector from '../components/AdrClassSelector';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  vehiclePlate: () => faker.vehicle?.vin?.()?.slice(0, 8).toUpperCase() || 'TN123456',
  vehicleBrand: () => faker.vehicle?.manufacturer?.() || 'Mercedes',
  vehicleModel: () => faker.vehicle?.model?.() || 'Actros',
  companyName: () => faker.company?.name?.() || 'Transport Co',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.(30)?.toISOString?.() || new Date().toISOString(),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || 50,
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateMockFleet = () => [
  { id: fake.uuid(), plate: fake.vehiclePlate(), brand: fake.vehicleBrand(), model: fake.vehicleModel(), type: 'Truck', adr_certified: true, status: 'Active' },
  { id: fake.uuid(), plate: fake.vehiclePlate(), brand: 'Volvo', model: 'FH16', type: 'Truck', adr_certified: true, status: 'Active' },
  { id: fake.uuid(), plate: fake.vehiclePlate(), brand: 'Scania', model: 'R450', type: 'Truck', adr_certified: false, status: 'Active' },
];

const generateMockDrivers = () => [
  { id: fake.uuid(), name: fake.fullName(), license: 'B', phone: fake.phone() },
  { id: fake.uuid(), name: fake.fullName(), license: 'C', phone: fake.phone() },
  { id: fake.uuid(), name: fake.fullName(), license: 'CE', phone: fake.phone() },
];

const adrClasses = [
  { code: '1', name: 'Explosifs' },
  { code: '2', name: 'Gaz' },
  { code: '3', name: 'Liquides inflammables' },
  { code: '4', name: 'Solides inflammables' },
  { code: '5', name: 'Substances oxydantes' },
  { code: '6', name: 'Toxiques et infectieux' },
  { code: '7', name: 'Matieres radioactives' },
  { code: '8', name: 'Corrosifs' },
  { code: '9', name: 'Divers dangereux' },
];

export default function NewMission() {
  const [fleet] = useState(() => generateMockFleet());
  const [drivers] = useState(() => generateMockDrivers());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole] = useState('dispatcher');

  const handleMissionSubmit = (missionData) => {
    console.log('Mission créée:', missionData);
    alert('Mission créée avec succès!');
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Sidebar
        activeRoute="/missions/new"
        userRole={userRole}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header
          user={{ name: 'Ahmed Ben Salah', role: 'dispatcher' }}
          onLogout={() => {}}
          onChangeLang={() => {}}
          onToggleDark={() => {}}
          notifications={[]}
        />
        
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[#001f3f] to-[#ff6600] bg-clip-text text-transparent">
                Nouvelle Mission
              </h1>
              <p className="text-gray-400 text-lg">
                Configurez les détails de votre mission de transport
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <MissionForm
                  onSubmit={handleMissionSubmit}
                  adrClasses={adrClasses}
                  fleet={fleet}
                  drivers={drivers}
                />
              </div>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,31,63,0.3)]"
                >
                  <h3 className="text-xl font-semibold mb-4">Classes ADR</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Sélectionnez la classe de marchandises dangereuses si applicable
                  </p>
                  <AdrClassSelector
                    selectedClass={null}
                    onSelect={() => {}}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,31,63,0.3)]"
                >
                  <h3 className="text-xl font-semibold mb-4">Aperçu de la mission</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Statut:</span>
                      <span className="text-green-400">En préparation</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Priorité:</span>
                      <span className="text-[#ff6600]">Standard</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Estimation:</span>
                      <span className="text-white">-- km / -- min</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,31,63,0.3)]"
                >
                  <h3 className="text-xl font-semibold mb-4">Conseils de sécurité</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <Icon name="CheckCircle" className="w-4 h-4 text-green-400 mt-0.5" />
                      <span>Vérifiez l'état du véhicule avant le départ</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="CheckCircle" className="w-4 h-4 text-green-400 mt-0.5" />
                      <span>Assurez-vous que le chauffeur est qualifié</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="CheckCircle" className="w-4 h-4 text-green-400 mt-0.5" />
                      <span>Respectez les réglementations ADR</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}