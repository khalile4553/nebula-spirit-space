import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  sentence: () => faker.lorem?.sentence?.() || 'Sample subject',
  paragraph: () => faker.lorem?.paragraph?.() || 'Sample message',
  phone: () => faker.phone?.number?.() || '+216 70 000 000',
  street: () => faker.location?.streetAddress?.() || '123 Main St',
  city: () => faker.location?.city?.() || 'Tunis',
  country: () => faker.location?.country?.() || 'Tunisia'
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const contactInfo = {
  email: 'contact@smartroad.tn',
  phone: '+216 70 000 000',
  address: '123 Avenue Habib Bourguiba, Tunis 1000, Tunisia',
  hours: 'Lun-Ven: 8h-18h'
};

const WhatsAppCta = () => {
  const url = `https://wa.me/21670000000?text=${encodeURIComponent('Bonjour, je suis intéressé par vos services SmartRoad.')}`;
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] shadow-[0_8px_32px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-102 active:scale-95"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Icon name="MessageCircle" className="h-7 w-7 text-white" />
    </motion.a>
  );
};

const Footer = ({ links = [] }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#5E6AD2] to-[#ff6600] bg-clip-text text-transparent">SmartRoad Logistics Labs</h2>
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed">Cloud fleet and mission SaaS for Tunisian transport companies. Compliance, optimized routing, and integrated payments.</p>
            <div className="flex items-center gap-4 mt-6">
              <a href="mailto:contact@smartroad.tn" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300"><Icon name="Mail" className="w-5 h-5" /></a>
              <a href="tel:+21670000000" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300"><Icon name="Phone" className="w-5 h-5" /></a>
              <a href="https://linkedin.com/company/smartroad" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300"><Icon name="Linkedin" className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#5E6AD2]">Navigation</h3>
            <nav className="space-y-2">
              {links.map((l, i) => <Link key={i} to={l.route} className="block text-gray-300 hover:text-[#ff6600] transition-colors duration-300">{l.label}</Link>)}
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#5E6AD2]">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Gestion de Flotte</li>
              <li>Optimisation des Routes</li>
              <li>Conformité ADR</li>
              <li>Paiements Intégrés</li>
              <li>Analytics en Temps Réel</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© {year} SmartRoad Logistics Labs. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-[#ff6600] transition-colors duration-300">Confidentialité</Link>
            <Link to="/terms" className="hover:text-[#ff6600] transition-colors duration-300">Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const navLinks = [
  { label: 'Accueil', route: '/' },
  { label: 'Missions', route: '/missions' },
  { label: 'Flotte', route: '/fleet' },
  { label: 'Facturation', route: '/billing' },
  { label: 'ADR', route: '/adr' },
  { label: 'Profil', route: '/profile' },
  { label: 'Admin', route: '/admin' },
  { label: 'À propos', route: '/about' },
  { label: 'Contact', route: '/contact' }
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="text-2xl font-bold tracking-tight text-white">SmartRoad</Link>
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.filter(l => !['/profile','/admin'].includes(l.route)).map((l, i) => (
                <Link key={i} to={l.route} className="text-gray-300 hover:text-white transition-colors duration-300">{l.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Une question ? Notre équipe est là pour vous aider.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#171923] rounded-2xl p-8 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            >
              <h2 className="text-2xl font-semibold mb-6">Envoyez-nous un message</h2>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <Icon name="CheckCircle" className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Message envoyé !</h3>
                  <p className="text-gray-400">Nous vous répondrons dans les plus brefs délais.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">Nom complet</label>
                      <input name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 bg-[#252c39] border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition" placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 bg-[#252c39] border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition" placeholder="jean@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Entreprise</label>
                    <input name="company" value={form.company} onChange={handleChange} className="w-full px-4 py-3 bg-[#252c39] border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition" placeholder="Acme SARL" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Sujet</label>
                    <input name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-[#252c39] border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition" placeholder="Demande de démo" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full px-4 py-3 bg-[#252c39] border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition resize-none" placeholder="Décrivez votre besoin..." />
                  </div>
                  <button type="submit" className="w-full px-6 py-3 bg-[#ff6600] text-white rounded-2xl hover:bg-[#ff8533] hover:scale-102 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-[#ff6600]/30">Envoyer</button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-[#171923] rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 flex items-center justify-center"><Icon name="Mail" className="w-6 h-6 text-[#ff6600]" /></div>
                  <div>
                    <h3 className="font-semibold text-white">Email</h3>
                    <a href="mailto:contact@smartroad.tn" className="text-gray-400 hover:text-[#ff6600] transition">contact@smartroad.tn</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 flex items-center justify-center"><Icon name="Phone" className="w-6 h-6 text-[#ff6600]" /></div>
                  <div>
                    <h3 className="font-semibold text-white">Téléphone</h3>
                    <a href="tel:+21670000000" className="text-gray-400 hover:text-[#ff6600] transition">+216 70 000 000</a>
                  </div>
                </div>
              </div>

              <div className="bg-[#171923] rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 flex items-center justify-center"><Icon name="MapPin" className="w-6 h-6 text-[#ff6600]" /></div>
                  <div>
                    <h3 className="font-semibold text-white">Adresse</h3>
                    <p className="text-gray-400">123 Avenue Habib Bourguiba<br />Tunis 1000, Tunisia</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 flex items-center justify-center"><Icon name="Clock" className="w-6 h-6 text-[#ff6600]" /></div>
                  <div>
                    <h3 className="font-semibold text-white">Horaires</h3>
                    <p className="text-gray-400">Lun-Ven: 8h-18h</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#171923] rounded-2xl p-4 border border-white/10 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.5!2d10.1815!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ4JzIzLjQiTiAxMMKwMTAnNTMuNCJF!5e0!3m2!1sfr!2stn!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SmartRoad Location"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>

      <Footer links={navLinks} />
      <WhatsAppCta />
    </div>
  );
}