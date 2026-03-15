import React from 'react';
import { NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const navItems = [
  { label: 'Accueil', route: '/', icon: 'Home', roles: ['driver', 'admin', 'dispatcher'] },
  { label: 'Missions', route: '/missions', icon: 'MapPin', roles: ['driver', 'dispatcher', 'admin'] },
  { label: 'Flotte', route: '/fleet', icon: 'Truck', roles: ['admin', 'dispatcher'] },
  { label: 'Facturation', route: '/billing', icon: 'CreditCard', roles: ['admin', 'accountant'] },
  { label: 'ADR', route: '/adr', icon: 'ShieldCheck', roles: ['admin', 'dispatcher'] },
  { label: 'Profil', route: '/profile', icon: 'User', roles: ['driver', 'admin', 'dispatcher', 'accountant'] },
  { label: 'Admin', route: '/admin', icon: 'Settings', roles: ['admin'] },
  { label: 'À propos', route: '/about', icon: 'Info', roles: ['driver', 'admin', 'dispatcher', 'accountant'] },
  { label: 'Contact', route: '/contact', icon: 'Mail', roles: ['driver', 'admin', 'dispatcher', 'accountant'] }
];

export default function Sidebar({ activeRoute, userRole, collapsed, onCollapse }) {
  const filteredItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <>
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className={`fixed left-0 top-0 h-full z-50 flex flex-col bg-[#050506] border-r border-white/10 backdrop-blur-xl transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-72'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          {!collapsed && (
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-bold text-white font-['Inter']"
            >
              SmartRoad
            </motion.h1>
          )}
          <button
            onClick={onCollapse}
            className="p-2 rounded-2xl hover:bg-white/10 active:scale-95 transition-all duration-300"
          >
            <Icon name={collapsed ? 'ChevronRight' : 'ChevronLeft'} className="w-5 h-5 text-white" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.route}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <NavLink
                  to={item.route}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                      isActive
                        ? 'bg-[#001f3f] text-white shadow-[0_0_20px_rgba(0,31,63,0.5)]'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <Icon
                    name={item.icon}
                    className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  />
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="font-medium font-['Inter']"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </AnimatePresence>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5">
            <img
              src="https://placehold.co/40x40/e2e8f0/64748b?text=U"
              alt="User"
              className="w-10 h-10 rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=U';
              }}
            />
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium text-white font-['Inter'] truncate">
                  {userRole === 'admin' ? 'Administrateur' : userRole === 'driver' ? 'Chauffeur' : userRole === 'dispatcher' ? 'Dispatcher' : 'Comptable'}
                </p>
                <p className="text-xs text-gray-400 font-['Inter'] capitalize">{userRole}</p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.aside>

      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onCollapse}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}
    </>
  );
}