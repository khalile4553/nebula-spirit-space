import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import UserProfileForm from '../components/UserProfileForm';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  avatar: () => 'https://placehold.co/150x150/e2e8f0/64748b?text=User',
  jobTitle: () => faker.person?.jobTitle?.() || 'Manager',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const UserInfo = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="bg-[#171923] rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,31,63,0.37)] border border-white/10"
  >
    <div className="flex items-center gap-6 mb-6">
      <img
        src={user.avatar}
        alt={user.name}
        className="w-24 h-24 rounded-full object-cover border-4 border-[#ff6600]"
        onError={(e) => e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User'}
      />
      <div>
        <h3 className="text-2xl font-bold text-white">{user.name}</h3>
        <p className="text-gray-400">{user.email}</p>
        <p className="text-sm text-gray-500">{user.role}</p>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-[#252c39] rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Icon name="Building" className="w-5 h-5 text-[#ff6600]" />
          <span className="text-gray-300">Entreprise</span>
        </div>
        <p className="text-white font-semibold">{user.company}</p>
      </div>
      <div className="bg-[#252c39] rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Icon name="Calendar" className="w-5 h-5 text-[#ff6600]" />
          <span className="text-gray-300">Membre depuis</span>
        </div>
        <p className="text-white font-semibold">{new Date(user.createdAt).toLocaleDateString('fr-TN')}</p>
      </div>
      <div className="bg-[#252c39] rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Icon name="MapPin" className="w-5 h-5 text-[#ff6600]" />
          <span className="text-gray-300">Localisation</span>
        </div>
        <p className="text-white font-semibold">{user.location || 'Tunis, Tunisie'}</p>
      </div>
      <div className="bg-[#252c39] rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Icon name="Activity" className="w-5 h-5 text-[#ff6600]" />
          <span className="text-gray-300">Statut</span>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 text-green-300 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          Actif
        </span>
      </div>
    </div>
  </motion.div>
);

export default function Profile() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole] = useState('admin');
  const navigate = useNavigate();

  const [user] = useState(() => ({
    id: fake.uuid(),
    name: fake.fullName(),
    email: fake.email(),
    phone: fake.phone(),
    role: userRole,
    company: fake.companyName(),
    avatar: fake.avatar(),
    createdAt: fake.recentDate(),
    location: 'Tunis, Tunisie',
  }));

  const handleProfileUpdate = (form) => {
    console.log('Update profile:', form);
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Sidebar
        activeRoute="/profile"
        userRole={userRole}
        collapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header
          user={user}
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
            className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-1">
              <UserInfo user={user} />
            </div>
            <div className="lg:col-span-2">
              <UserProfileForm
                initialValues={{
                  name: user.name,
                  email: user.email,
                  language: 'fr',
                }}
                onSubmit={handleProfileUpdate}
              />
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}