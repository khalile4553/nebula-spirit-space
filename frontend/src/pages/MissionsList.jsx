import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MissionKanbanBoard from '../components/MissionKanbanBoard';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.lorem?.sentence?.(3) || 'Mission Title',
  from: () => faker.location?.city?.() || 'Tunis',
  to: () => faker.location?.city?.() || 'Sfax',
  adr: () => faker.helpers?.arrayElement?.(['None', 'Class 1', 'Class 2', 'Class 3']) || 'None',
  vehicle: () => faker.vehicle?.model?.() || 'Mercedes Actros',
  driver: () => faker.person?.fullName?.() || 'John Doe',
  recentDate: () => faker.date?.recent?.(10)?.toISOString?.() || new Date().toISOString(),
  priority: () => faker.helpers?.arrayElement?.(['low', 'medium', 'high']) || 'medium',
  distance: () => faker.number?.int?.({ min: 50, max: 800 }) || 300,
  avatar: () => 'https://placehold.co/40x40/e2e8f0/64748b?text=D'
};

const generateMockMissions = (count = 20) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.title(),
    status: faker.helpers?.arrayElement?.(['pending', 'in-progress', 'completed', 'cancelled']) || 'pending',
    origin: fake.from(),
    destination: fake.to(),
    adr_class: fake.adr(),
    vehicle: fake.vehicle(),
    driverName: fake.driver(),
    driverAvatar: fake.avatar(),
    scheduledDate: fake.recentDate(),
    priority: fake.priority(),
    distance: fake.distance()
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MissionsList() {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [missions, setMissions] = useState(() => generateMockMissions(20));
  const [userRole] = useState('admin');
  const [currentUser] = useState({
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://placehold.co/40x40/e2e8f0/64748b?text=A'
  });

  const handleStatusChange = (missionId, newStatus) => {
    setMissions(prev => prev.map(mission => 
      mission.id === missionId ? { ...mission, status: newStatus } : mission
    ));
  };

  const handleAddMission = () => {
    navigate('/missions/new');
  };

  const statuses = ['pending', 'in-progress', 'completed', 'cancelled'];

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Sidebar 
        activeRoute="/missions" 
        userRole={userRole} 
        collapsed={sidebarCollapsed} 
        onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header 
          user={currentUser}
          onLogout={() => navigate('/login')}
          onChangeLang={() => {}}
          onToggleDark={() => {}}
          notifications={[]}
        />
        
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Missions</h1>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Link to="/" className="hover:text-[#ff6600] transition-colors">Accueil</Link>
                  <span>/</span>
                  <span className="text-[#ff6600]">Missions</span>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddMission}
                className="flex items-center gap-2 px-6 py-3 bg-[#ff6600] text-white rounded-2xl hover:bg-[#ff8533] transition-all duration-300 shadow-lg hover:shadow-[#ff6600]/30"
              >
                <Icon name="Plus" className="w-5 h-5" />
                Nouvelle Mission
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <MissionKanbanBoard 
              missions={missions}
              onStatusChange={handleStatusChange}
              statuses={statuses}
              userRole={userRole}
            />
          </motion.div>
        </main>
      </div>
    </div>
  );
}