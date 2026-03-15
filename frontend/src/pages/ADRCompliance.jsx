import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AdrClassSelector from '../components/AdrClassSelector';
import AdrComplianceHistory from '../components/AdrComplianceHistory';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  vehicleName: () => faker.vehicle?.model?.() || 'Actros',
  plate: () => faker.vehicle?.vin?.()?.slice(0, 8).toUpperCase() || 'TN123456',
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date().toISOString(),
  helpers: {
    arrayElement: (arr) => faker.helpers?.arrayElement?.(arr) || arr[0]
  }
};

const generateMockRecords = (count = 8) => {
  const adrClasses = ['1 - Explosifs','2 - Gaz','3 - Liquides inflammables','4 - Solides inflammables','5 - Oxydants','6 - Toxiques','7 - Radioactifs','8 - Corrosifs','9 - Divers'];
  const results = ['Pass','Fail','Pending'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    vehicle: `${fake.vehicleName()} · ${fake.plate()}`,
    vehicleId: fake.uuid(),
    adrClass: fake.helpers.arrayElement(adrClasses),
    adrDescription: fake.helpers.arrayElement(['Transport de carburant','Produits chimiques industriels','Matériaux radioactifs médicaux']),
    inspectionDate: fake.pastDate(),
    result: fake.helpers.arrayElement(results),
    inspector: fake.fullName()
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ADRCompliance() {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [userRole] = useState('admin');
  const [records] = useState(() => generateMockRecords(8));

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Sidebar activeRoute="/adr" userRole={userRole} collapsed={collapsed} onCollapse={() => setCollapsed(!collapsed)} />
      <div className={`transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-72'}`}>
        <Header user={{ name: 'Admin User', role: 'admin' }} notifications={[]} />
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Conformité ADR</h1>
            <p className="text-gray-400">Gestion des marchandises dangereuses et certifications</p>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="mb-10"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Classes ADR</h2>
            <AdrClassSelector selectedClass={selectedClass} onSelect={setSelectedClass} />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-10"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Historique des inspections</h2>
            <AdrComplianceHistory records={records} />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-sm"
          >
            <h2 className="text-xl font-semibold text-white mb-3">À propos d'ADR</h2>
            <p className="text-gray-300 leading-relaxed">
              L'ADR (Accord européen relatif au transport international des marchandises dangereuses par route) réglemente le transport des substances dangereuses.
              Chaque classe représente un type de danger spécifique nécessitant des précautions particulières.
            </p>
          </motion.section>
        </main>
      </div>
    </div>
  );
}