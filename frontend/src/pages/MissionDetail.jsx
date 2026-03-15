import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
  sentence: () => faker.lorem?.sentence?.() || 'Mission update.',
  paragraph: () => faker.lorem?.paragraph?.() || 'Details here.',
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date().toISOString(),
  recentDate: () => faker.date?.recent?.(7)?.toISOString?.() || new Date().toISOString(),
  vehicle: () => faker.vehicle?.model?.() || 'Actros',
  location: () => faker.location?.city?.() || 'Tunis',
  companyName: () => faker.company?.name?.() || 'Acme Corp',
  street: () => faker.location?.streetAddress?.() || '123 Main St',
  int: (opts = { min: 100, max: 999 }) => faker.number?.int?.(opts) || 500,
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateMockMission = (id) => ({
  id,
  title: fake.sentence(),
  from: fake.location(),
  to: fake.location(),
  adr_class: 'Class 3',
  status: 'in-progress',
  route: Array.from({ length: 5 }, () => ({ lat: 36.8 + Math.random() * 0.2, lng: 10.2 + Math.random() * 0.2 })),
  vehicle: { id: fake.uuid(), name: fake.vehicle() },
  driver: { id: fake.uuid(), name: fake.fullName(), phone: fake.phone() },
  planned_date: fake.recentDate(),
  created_at: fake.pastDate(),
  events: Array.from({ length: 4 }, (_, i) => ({
    id: fake.uuid(),
    timestamp: new Date(Date.now() - i * 86400000).toISOString(),
    action: ['Departed', 'Checkpoint', 'ADR Check', 'Arrived'][i] || 'Update',
    by: fake.fullName(),
  })),
});

export default function MissionDetail() {
  const { id } = useParams();
  const [mission, setMission] = useState(() => generateMockMission(id));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user] = useState({ name: fake.fullName(), role: 'dispatcher', avatar: 'https://placehold.co/40x40/e2e8f0/64748b?text=U' });
  const [notifications] = useState([]);

  const statusColor = {
    'pending': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'in-progress': 'bg-[#001f3f]/20 text-[#5E6AD2] border-[#001f3f]/30',
    'completed': 'bg-green-500/10 text-green-400 border-green-500/20',
    'cancelled': 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Sidebar activeRoute="/missions" userRole={user.role} collapsed={sidebarCollapsed} onCollapse={setSidebarCollapsed} />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header user={user} notifications={notifications} />
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center justify-between mb-6">
              <Link to="/missions" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
                <Icon name="ArrowLeft" className="w-4 h-4" />
                <span>Retour aux missions</span>
              </Link>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-[#171923] border border-[#252c39] rounded-2xl hover:bg-[#252c39] transition active:scale-95">
                  <Icon name="Share2" className="w-4 h-4 inline mr-2" />Partager
                </button>
                <button className="px-4 py-2 bg-[#171923] border border-[#252c39] rounded-2xl hover:bg-[#252c39] transition active:scale-95">
                  <Icon name="Printer" className="w-4 h-4 inline mr-2" />Imprimer
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">{mission.title}</h1>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColor[mission.status]}`}>{mission.status}</span>
                        <span className="text-gray-400">ADR {mission.adr_class}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Départ</p>
                      <p className="font-semibold">{mission.from}</p>
                      <p className="text-sm text-gray-400 mt-2">Destination</p>
                      <p className="font-semibold">{mission.to}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="bg-[#252c39] rounded-2xl p-4">
                      <p className="text-xs text-gray-400">Véhicule</p>
                      <p className="font-semibold">{mission.vehicle.name}</p>
                    </div>
                    <div className="bg-[#252c39] rounded-2xl p-4">
                      <p className="text-xs text-gray-400">Chauffeur</p>
                      <p className="font-semibold">{mission.driver.name}</p>
                    </div>
                    <div className="bg-[#252c39] rounded-2xl p-4">
                      <p className="text-xs text-gray-400">Date planifiée</p>
                      <p className="font-semibold">{new Date(mission.planned_date).toLocaleDateString('fr-TN')}</p>
                    </div>
                    <div className="bg-[#252c39] rounded-2xl p-4">
                      <p className="text-xs text-gray-400">Distance</p>
                      <p className="font-semibold">{fake.int({ min: 120, max: 850 })} km</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <h2 className="text-xl font-bold mb-4">Itinéraire</h2>
                  <div className="bg-[#00101e] rounded-2xl h-64 flex items-center justify-center border border-[#252c39]">
                    <img src="https://images.pexels.com/photos/7634698/pexels-photo-7634698.jpeg" alt="Route" className="w-full h-full object-cover rounded-2xl" onError={(e) => (e.target.src = 'https://placehold.co/800x400/00101e/5E6AD2?text=Carte+Itinéraire')} />
                  </div>
                </div>

                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <h2 className="text-xl font-bold mb-4">Historique des événements</h2>
                  <div className="space-y-4">
                    {mission.events.map((ev, i) => (
                      <motion.div key={ev.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-[#001f3f] rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon name="Circle" className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{ev.action}</p>
                            <p className="text-sm text-gray-400">{new Date(ev.timestamp).toLocaleString('fr-TN')}</p>
                          </div>
                          <p className="text-sm text-gray-300">Par {ev.by}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <h3 className="text-lg font-bold mb-4">Chauffeur</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <img src="https://images.pexels.com/photos/35161054/pexels-photo-35161054.jpeg" alt={mission.driver.name} className="w-16 h-16 rounded-full object-cover" onError={(e) => (e.target.src = 'https://placehold.co/64x64/e2e8f0/64748b?text=D')} />
                    <div>
                      <p className="font-semibold">{mission.driver.name}</p>
                      <p className="text-sm text-gray-400">{mission.driver.phone}</p>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-[#ff6600] text-black rounded-2xl hover:bg-[#ff8533] transition active:scale-95">
                    <Icon name="Phone" className="w-4 h-4 inline mr-2" />Contacter
                  </button>
                </div>

                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <h3 className="text-lg font-bold mb-4">Conformité ADR</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <Icon name="ShieldCheck" className="w-6 h-6 text-green-400" />
                    <span className="text-green-400 font-semibold">Certifié {mission.adr_class}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">Dernier contrôle : {new Date(mission.created_at).toLocaleDateString('fr-TN')}</p>
                  <button className="w-full px-4 py-2 bg-[#001f3f] text-white rounded-2xl hover:bg-[#001f3f]/80 transition active:scale-95">
                    Voir rapport
                  </button>
                </div>

                <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <h3 className="text-lg font-bold mb-4">Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full px-4 py-2 bg-[#252c39] rounded-2xl hover:bg-[#001f3f] transition active:scale-95">
                      <Icon name="Edit" className="w-4 h-4 inline mr-2" />Modifier
                    </button>
                    <button className="w-full px-4 py-2 bg-[#252c39] rounded-2xl hover:bg-red-600 transition active:scale-95">
                      <Icon name="X" className="w-4 h-4 inline mr-2" />Annuler mission
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}