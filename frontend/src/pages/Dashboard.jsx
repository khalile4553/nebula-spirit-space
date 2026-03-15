import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import KpiCard from '../components/KpiCard';
import AlertList from '../components/AlertList';
import WhatsAppCta from '../components/WhatsAppCta';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || 'Alerte générée automatiquement.',
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 0, max: 100 }) => faker.number?.int?.(options) || 0,
  fullName: () => faker.person?.fullName?.() || 'Utilisateur Test',
  email: () => faker.internet?.email?.() || 'test@example.com',
  companyName: () => faker.company?.name?.() || 'Transport TN',
};

const generateMockAlerts = (count = 6) => {
  const types = ['ADR', 'system', 'vehicle', 'payment', 'route', 'maintenance'];
  const titles = {
    ADR: 'Alerte ADR',
    system: 'Alerte Système',
    vehicle: 'Alerte Véhicule',
    payment: 'Alerte Paiement',
    route: 'Alerte Route',
    maintenance: 'Alerte Maintenance',
  };
  return Array.from({ length: count }, () => {
    const type = types[fake.int({ min: 0, max: types.length - 1 })];
    return {
      id: fake.uuid(),
      type,
      title: titles[type],
      message: fake.sentence(),
      timestamp: fake.pastDate(),
      meta: fake.int({ min: 1, max: 3 }) === 1 ? 'Urgent' : null,
    };
  }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

const generateMockUser = () => ({
  id: fake.uuid(),
  name: fake.fullName(),
  email: fake.email(),
  role: ['admin', 'driver', 'dispatcher', 'accountant'][fake.int({ min: 0, max: 3 })],
  company: fake.companyName(),
  avatar: 'https://placehold.co/40x40/e2e8f0/64748b?text=U',
});

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState(() => generateMockUser());
  const [kpis, setKpis] = useState({
    missions_total: fake.int({ min: 120, max: 250 }),
    missions_active: fake.int({ min: 15, max: 45 }),
    fleet_available: fake.int({ min: 20, max: 60 }),
    adr_alerts: fake.int({ min: 0, max: 5 }),
  });
  const [alerts, setAlerts] = useState(() => generateMockAlerts());
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setKpis(prev => ({
        missions_total: prev.missions_total + fake.int({ min: 0, max: 2 }),
        missions_active: Math.max(0, prev.missions_active + fake.int({ min: -2, max: 3 })),
        fleet_available: Math.max(0, prev.fleet_available + fake.int({ min: -1, max: 2 })),
        adr_alerts: Math.max(0, prev.adr_alerts + fake.int({ min: -1, max: 1 })),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDismissAlert = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleChangeLang = () => {
    console.log('Language changed');
  };

  const handleToggleDark = () => {
    console.log('Dark mode toggled');
  };

  const kpiData = [
    { label: 'Missions Total', value: kpis.missions_total, icon: 'MapPin', color: '#ff6600' },
    { label: 'Missions Actives', value: kpis.missions_active, icon: 'Truck', color: '#5E6AD2' },
    { label: 'Flotte Disponible', value: kpis.fleet_available, icon: 'Car', color: '#10B981' },
    { label: 'Alertes ADR', value: kpis.adr_alerts, icon: 'AlertTriangle', color: '#EF4444' },
  ];

  const shortcuts = [
    { label: 'Nouvelle Mission', icon: 'PlusCircle', route: '/missions/new', color: '#ff6600' },
    { label: 'Gérer Flotte', icon: 'Truck', route: '/fleet', color: '#5E6AD2' },
    { label: 'Facturation', icon: 'CreditCard', route: '/billing', color: '#10B981' },
    { label: 'Rapports', icon: 'BarChart3', route: '/reports', color: '#8B5CF6' },
  ];

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Sidebar
        activeRoute="/dashboard"
        userRole={user?.role || 'driver'}
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header
          user={user}
          onLogout={handleLogout}
          onChangeLang={handleChangeLang}
          onToggleDark={handleToggleDark}
          notifications={notifications}
        />
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Tableau de bord</h1>
            <p className="text-gray-400">Bienvenue, {user?.name}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData.map((kpi, idx) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
              >
                <KpiCard {...kpi} />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="lg:col-span-2 bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Alertes Récentes</h2>
                <button className="text-[#ff6600] hover:text-[#ff8533] transition-colors duration-300 text-sm font-medium">Voir tout</button>
              </div>
              <AlertList alerts={alerts} onDismiss={handleDismissAlert} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="bg-[#171923] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            >
              <h2 className="text-xl font-semibold text-white mb-6">Raccourcis</h2>
              <div className="space-y-4">
                {shortcuts.map((sc, idx) => (
                  <motion.a
                    key={sc.label}
                    href={sc.route}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1, duration: 0.6 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#252c39] hover:bg-[#001f3f] transition-all duration-300 group"
                  >
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${sc.color}20` }}
                    >
                      <Icon name={sc.icon} className="w-5 h-5" style={{ color: sc.color }} />
                    </div>
                    <span className="text-white font-medium">{sc.label}</span>
                    <Icon name="ChevronRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-white transition-colors duration-300" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
      <WhatsAppCta />
    </div>
  );
}