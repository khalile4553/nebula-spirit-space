import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ links = [], companyName = 'SmartRoad Logistics Labs' }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#5E6AD2] to-[#ff6600] bg-clip-text text-transparent">
                {companyName}
              </h2>
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed">
              Cloud fleet and mission SaaS for Tunisian transport companies. Compliance, optimized routing, and integrated payments.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="mailto:contact@smartroad.tn" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300">
                <Icon name="Mail" className="w-5 h-5" />
              </a>
              <a href="tel:+21670000000" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300">
                <Icon name="Phone" className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/company/smartroad" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#ff6600] transition-colors duration-300">
                <Icon name="Linkedin" className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#5E6AD2]">Navigation</h3>
            <nav className="space-y-2">
              {links.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.route}
                  className="block text-gray-300 hover:text-[#ff6600] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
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
          <p className="text-gray-400 text-sm">
            © {currentYear} {companyName}. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-[#ff6600] transition-colors duration-300">
              Confidentialité
            </Link>
            <Link to="/terms" className="hover:text-[#ff6600] transition-colors duration-300">
              Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}