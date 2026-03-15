import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Header({ user, onLogout, onChangeLang, onToggleDark, notifications }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    setShowUserMenu(false);
    onLogout();
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-bold tracking-tight text-white font-['Inter']">
              SmartRoad
            </span>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/missions" className="text-gray-300 hover:text-white transition-colors duration-300">Missions</a>
              <a href="/fleet" className="text-gray-300 hover:text-white transition-colors duration-300">Flotte</a>
              <a href="/billing" className="text-gray-300 hover:text-white transition-colors duration-300">Facturation</a>
              <a href="/adr" className="text-gray-300 hover:text-white transition-colors duration-300">ADR</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onToggleDark}
              className="p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-300 active:scale-95"
            >
              <Icon name="Moon" className="w-5 h-5" />
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-300 active:scale-95 relative"
              >
                <Icon name="Bell" className="w-5 h-5" />
                {notifications?.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-80 bg-[#171923] border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/10">
                      <h3 className="text-white font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications?.length > 0 ? (
                        notifications.map((notif, idx) => (
                          <div key={idx} className="p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                            <p className="text-sm text-gray-300">{notif.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                          </div>
                        ))
                      ) : (
                        <p className="p-4 text-gray-500 text-sm">Aucune notification</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={onChangeLang}
              className="px-3 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-300 active:scale-95 text-sm font-medium"
            >
              عربي
            </button>

            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 p-2 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 active:scale-95"
              >
                <img
                  src={user?.avatar || "https://placehold.co/40x40/e2e8f0/64748b?text=User"}
                  alt={user?.name || "User"}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=User';
                  }}
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-white">{user?.name || "John Doe"}</p>
                  <p className="text-xs text-gray-400">{user?.role || "Chauffeur"}</p>
                </div>
                <Icon name="ChevronDown" className="w-4 h-4 text-gray-400" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-[#171923] border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden"
                  >
                    <a href="/profile" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors">
                      <Icon name="User" className="w-4 h-4 text-gray-400" />
                      <span className="text-white text-sm">Profil</span>
                    </a>
                    <a href="/settings" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors">
                      <Icon name="Settings" className="w-4 h-4 text-gray-400" />
                      <span className="text-white text-sm">Paramètres</span>
                    </a>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-3 hover:bg-white/5 transition-colors text-left"
                    >
                      <Icon name="LogOut" className="w-4 h-4 text-gray-400" />
                      <span className="text-white text-sm">Déconnexion</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

export default Header;