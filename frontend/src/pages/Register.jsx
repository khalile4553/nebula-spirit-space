import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  companyName: () => faker.company?.name?.() || 'Acme Inc.',
  fullName: () => faker.person?.fullName?.() || 'John Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  phone: () => faker.phone?.number?.('+216 ## ### ###') || '+216 00 000 000',
  street: () => faker.location?.streetAddress?.() || '123 Main St',
  city: () => faker.location?.city?.() || 'Tunis',
  catchPhrase: () => faker.company?.catchPhrase?.() || 'Innovative solutions',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const ProgressBar = ({ step, total }) => (
  <div className="w-full bg-[#252c39] rounded-full h-2 mb-8">
    <motion.div
      className="bg-[#ff6600] h-2 rounded-full"
      initial={{ width: 0 }}
      animate={{ width: `${(step / total) * 100}%` }}
      transition={{ duration: 0.5 }}
    />
  </div>
);

const CompanyStep = ({ data, setData, errors }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="space-y-6"
  >
    <h2 className="text-2xl font-bold text-white">Informations de l'entreprise</h2>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Nom de l'entreprise</label>
      <input
        type="text"
        value={data.companyName}
        onChange={e => setData({ ...data, companyName: e.target.value })}
        className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
        placeholder={fake.companyName()}
      />
      {errors.companyName && <p className="text-red-400 text-sm mt-1">{errors.companyName}</p>}
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Adresse</label>
      <input
        type="text"
        value={data.address}
        onChange={e => setData({ ...data, address: e.target.value })}
        className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
        placeholder={fake.street()}
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Ville</label>
      <input
        type="text"
        value={data.city}
        onChange={e => setData({ ...data, city: e.target.value })}
        className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
        placeholder={fake.city()}
      />
    </div>
  </motion.div>
);

const UserStep = ({ data, setData, errors, showPassword, setShowPassword }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="space-y-6"
  >
    <h2 className="text-2xl font-bold text-white">Informations personnelles</h2>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Nom complet</label>
      <input
        type="text"
        value={data.fullName}
        onChange={e => setData({ ...data, fullName: e.target.value })}
        className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
        placeholder={fake.fullName()}
      />
      {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
      <input
        type="email"
        value={data.email}
        onChange={e => setData({ ...data, email: e.target.value })}
        className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
        placeholder={fake.email()}
      />
      {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Mot de passe</label>
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={data.password}
          onChange={e => setData({ ...data, password: e.target.value })}
          className="w-full px-4 py-3 bg-[#171923] border border-[#252c39] rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6600]"
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
        >
          <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
        </button>
      </div>
      {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
    </div>
  </motion.div>
);

const ConfirmStep = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="space-y-6"
  >
    <h2 className="text-2xl font-bold text-white">Confirmation</h2>
    <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-6 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">Entreprise</h3>
        <p className="text-gray-300">{data.companyName}</p>
        <p className="text-gray-400 text-sm">{data.address}, {data.city}</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">Administrateur</h3>
        <p className="text-gray-300">{data.fullName}</p>
        <p className="text-gray-400 text-sm">{data.email}</p>
      </div>
    </div>
    <div className="flex items-start gap-3">
      <input type="checkbox" id="terms" className="mt-1" />
      <label htmlFor="terms" className="text-gray-300 text-sm">
        J'accepte les <Link to="/terms" className="text-[#ff6600] hover:underline">conditions générales</Link> et la <Link to="/privacy" className="text-[#ff6600] hover:underline">politique de confidentialité</Link>
      </label>
    </div>
  </motion.div>
);

export default function Register() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    companyName: '',
    address: '',
    city: '',
    fullName: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [language, setLanguage] = useState('fr');
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!data.companyName) e.companyName = 'Nom requis';
    }
    if (step === 2) {
      if (!data.fullName) e.fullName = 'Nom requis';
      if (!data.email) e.email = 'Email requis';
      if (!data.password) e.password = 'Mot de passe requis';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate()) setStep(s => s + 1);
  };

  const prev = () => setStep(s => s - 1);

  const submit = () => {
    console.log('Register:', data);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="text-2xl font-bold tracking-tight text-white">SmartRoad</Link>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLanguage(l => l === 'fr' ? 'ar' : 'fr')}
                className="px-3 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-300 active:scale-95 text-sm font-medium"
              >
                {language === 'fr' ? 'عربي' : 'Français'}
              </button>
              <Link to="/login" className="px-4 py-2 rounded-2xl bg-[#ff6600] hover:bg-[#ff8533] text-black font-semibold transition-all duration-300 active:scale-95">Connexion</Link>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Inscription</h1>
          <p className="text-gray-400 mb-8">Créez votre compte SmartRoad en quelques étapes.</p>

          <ProgressBar step={step} total={3} />

          <div className="bg-[#171923] border border-[#252c39] rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
            <AnimatePresence mode="wait">
              {step === 1 && <CompanyStep data={data} setData={setData} errors={errors} />}
              {step === 2 && <UserStep data={data} setData={setData} errors={errors} showPassword={showPassword} setShowPassword={setShowPassword} />}
              {step === 3 && <ConfirmStep data={data} />}
            </AnimatePresence>

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={prev}
                  className="px-6 py-3 bg-transparent border border-white/30 text-white rounded-2xl hover:bg-white/10 transition-all duration-300"
                >
                  Précédent
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={step === 3 ? submit : next}
                className="ml-auto px-6 py-3 bg-[#ff6600] hover:bg-[#ff8533] text-black rounded-2xl font-semibold shadow-lg hover:shadow-[#ff6600]/30 transition-all duration-300"
              >
                {step === 3 ? 'Créer le compte' : 'Suivant'}
              </motion.button>
            </div>
          </div>

          <p className="text-center text-gray-400 mt-6">
            Déjà un compte? <Link to="/login" className="text-[#ff6600] hover:underline">Connectez-vous</Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
}