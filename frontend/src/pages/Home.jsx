import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  companyName: () => faker.company?.name?.() || 'Client Corp',
  sentence: () => faker.lorem?.sentence?.() || 'Driving excellence in logistics.',
  paragraph: () => faker.lorem?.paragraph?.() || 'Lorem ipsum dolor sit amet.',
  int: (opts) => faker.number?.int?.(opts) || 100,
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const TruckIllustration = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="truckGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ff6600" />
        <stop offset="100%" stopColor="#001f3f" />
      </linearGradient>
    </defs>
    <rect x="10" y="70" width="140" height="30" rx="4" fill="url(#truckGrad)" />
    <rect x="160" y="80" width="30" height="20" rx="4" fill="#252c39" />
    <circle cx="40" cy="110" r="8" fill="#1a1a2e" />
    <circle cx="130" cy="110" r="8" fill="#1a1a2e" />
    <circle cx="175" cy="110" r="6" fill="#1a1a2e" />
    <rect x="150" y="60" width="20" height="20" rx="2" fill="#5E6AD2" opacity="0.6" />
  </svg>
);

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="min-h-screen bg-[#050506] text-white font-['Inter'] flex items-center">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-[#5E6AD2] to-[#ff6600] bg-clip-text text-transparent">SmartRoad</span>
            <br />Logistics Labs
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-lg">
            Cloud fleet and mission SaaS for Tunisian transport companies. Compliance, optimized routing, and integrated payments.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              <Link to="/register" className="inline-block px-8 py-4 bg-[#ff6600] hover:bg-[#ff8533] text-black rounded-2xl font-semibold shadow-lg hover:shadow-[#ff6600]/30 transition-all duration-300">
                Créer un compte
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              <Link to="/demo" className="inline-block px-8 py-4 bg-transparent border border-white/30 text-white rounded-2xl hover:bg-white/10 transition-all duration-300">
                Demander une démo
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={mounted ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-[#5E6AD2] to-[#ff6600] rounded-2xl blur-3xl opacity-30" />
            <div className="relative bg-[#171923] border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
              <TruckIllustration />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: 'Truck', title: 'Fleet Management', desc: 'Track vehicles, maintenance, and driver assignments in real-time.', color: '#ff6600' },
    { icon: 'ShieldCheck', title: 'ADR Compliance', desc: 'Automated checks for dangerous goods transport regulations.', color: '#5E6AD2' },
    { icon: 'Route', title: 'Route Optimization', desc: 'AI-powered routing to reduce fuel costs and delivery times.', color: '#00FFFF' },
    { icon: 'CreditCard', title: 'Integrated Billing', desc: 'Automated invoicing and payment processing for missions.', color: '#ff6600' },
  ];

  return (
    <section className="py-24 bg-[#00101e]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Fonctionnalités clés</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Tout ce dont vous avez besoin pour gérer votre flotte et vos missions.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#171923] border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(94,106,210,0.2)] transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: `${f.color}20` }}>
                <Icon name={f.icon} className="w-6 h-6" style={{ color: f.color }} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const team = Array.from({ length: 4 }, () => ({
    id: fake.uuid(),
    name: faker.person.fullName(),
    role: faker.person.jobTitle(),
    avatar: fake.avatar(),
    bio: fake.sentence(),
  }));

  return (
    <section className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">À propos de SmartRoad</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            SmartRoad Logistics Labs est une plateforme cloud conçue pour les entreprises de transport tunisiennes.
            Notre mission est de digitaliser la gestion de flotte, d'optimiser les routes et d'assurer la conformité ADR
            pour des opérations plus sûres et plus efficaces.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-[#ff6600]"
                onError={(e) => e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User'}
              />
              <h3 className="text-lg font-semibold text-white">{member.name}</h3>
              <p className="text-[#ff6600] text-sm mb-2">{member.role}</p>
              <p className="text-gray-400 text-sm">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ClientsStrip = () => {
  const clients = Array.from({ length: 8 }, () => fake.companyName());

  return (
    <section className="py-16 bg-[#00101e]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-semibold text-white mb-2">Ils nous font confiance</h3>
          <p className="text-gray-400">Des entreprises tunisiennes de toutes tailles</p>
        </motion.div>
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="flex-shrink-0">
                <div className="bg-[#171923] border border-white/10 rounded-2xl px-6 py-3">
                  <span className="text-gray-300 font-medium">{c}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 bg-[#050506]">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Prêt à transformer votre logistique?</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Rejoignez les transporteurs tunisiens qui font confiance à SmartRoad.</p>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
          <Link to="/register" className="inline-block px-8 py-4 bg-[#ff6600] hover:bg-[#ff8533] text-black rounded-2xl font-semibold shadow-lg hover:shadow-[#ff6600]/30 transition-all duration-300">
            Commencer maintenant
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#00101e] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#5E6AD2] to-[#ff6600] bg-clip-text text-transparent mb-4">SmartRoad Logistics Labs</h2>
            <p className="text-gray-300 max-w-md">Cloud fleet and mission SaaS for Tunisian transport companies.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#5E6AD2] mb-4">Navigation</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-[#ff6600] transition-colors">Accueil</Link>
              <Link to="/missions" className="block text-gray-300 hover:text-[#ff6600] transition-colors">Missions</Link>
              <Link to="/fleet" className="block text-gray-300 hover:text-[#ff6600] transition-colors">Flotte</Link>
              <Link to="/contact" className="block text-gray-300 hover:text-[#ff6600] transition-colors">Contact</Link>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#5E6AD2] mb-4">Contact</h3>
            <div className="space-y-2 text-gray-300">
              <p>contact@smartroad.tn</p>
              <p>+216 70 000 000</p>
              <p>Tunis, Tunisie</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© {currentYear} SmartRoad. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-[#ff6600] transition-colors">Confidentialité</Link>
            <Link to="/terms" className="hover:text-[#ff6600] transition-colors">Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Hero />
      <Features />
      <About />
      <ClientsStrip />
      <CTA />
      <Footer />
    </div>
  );
}