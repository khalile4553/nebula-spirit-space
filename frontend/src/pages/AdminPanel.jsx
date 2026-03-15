import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import UserTable from '../components/UserTable';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
  jobTitle: () => faker.person?.jobTitle?.() || 'Manager',
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
};

const generateUsers = (count = 20) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  name: fake.fullName(),
  email: fake.email(),
  phone: fake.phone(),
  role: faker.helpers?.arrayElement?.(['admin', 'manager', 'driver', 'client']) || 'driver',
  enabled: Math.random() > 0.1,
  avatar: fake.avatar(),
  createdAt: fake.recentDate(),
}));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function RoleAssignToolbar({ selected, onAssign }) {
  const roles = ['admin', 'manager', 'driver', 'client'];
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 bg-[#171923] border border-[#252c39] rounded-2xl p-4 flex items-center gap-4"
    >
      <span className="text-white font-medium">Actions groupées:</span>
      {roles.map(role => (
        <motion.button
          key={role}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAssign(role)}
          className="px-3 py-1 bg-[#001f3f] hover:bg-[#ff6600] text-white rounded-2xl text-sm transition"
        >
          {role}
        </motion.button>
      ))}
      <span className="text-gray-400 text-sm">{selected.length} sélectionné(s)</span>
    </motion.div>
  );
}

export default function AdminPanel() {
  const [users, setUsers] = useState(() => generateUsers(20));
  const [selected, setSelected] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole] = useState('admin');
  const navigate = useNavigate();

  const handleChangeRole = (id, role) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role } : u));
  };

  const handleDisable = (id, enabled) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, enabled } : u));
  };

  const handleBulkAssign = (role) => {
    setUsers(prev => prev.map(u => selected.includes(u.id) ? { ...u, role } : u));
    setSelected([]);
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Sidebar
        activeRoute="/admin"
        userRole={userRole}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header
          user={{ name: fake.fullName(), role: userRole, avatar: fake.avatar() }}
          onLogout={() => navigate('/login')}
          onChangeLang={() => {}}
          onToggleDark={() => {}}
          notifications={[]}
        />
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Administration</h1>
            <p className="text-gray-400 mb-8">Gérez les utilisateurs et les paramètres système.</p>
          </motion.div>

          {selected.length > 0 && (
            <RoleAssignToolbar selected={selected} onAssign={handleBulkAssign} />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <UserTable
              users={users}
              onChangeRole={handleChangeRole}
              onDisable={handleDisable}
              onSelect={(id) => setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]))}
              selected={selected}
            />
          </motion.div>
        </main>
      </div>
    </div>
  );
}