import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import InvoiceList from '../components/InvoiceList';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: () => faker.finance?.amount?.({ min: 200, max: 5000, dec: 0 }) || '1000',
  companyName: () => faker.company?.name?.() || 'Client SARL',
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.(30)?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date().toISOString(),
};

const generateInvoices = (count = 8) => {
  return Array.from({ length: count }, () => {
    const issued = new Date(fake.recentDate());
    const due = new Date(fake.futureDate());
    const paid = Math.random() > 0.4 ? new Date(fake.pastDate()) : null;
    return {
      id: fake.uuid(),
      number: `INV-${1000 + Math.floor(Math.random() * 9000)}`,
      client: fake.companyName(),
      amount: parseInt(fake.amount()),
      date: issued.toISOString(),
      dueDate: due.toISOString(),
      paidAt: paid?.toISOString() || null,
      status: paid ? 'paid' : due < new Date() ? 'overdue' : 'pending',
      pdfUrl: 'invoice.pdf',
    };
  });
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Billing() {
  const [invoices, setInvoices] = useState(() => generateInvoices(8));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole] = useState('accountant');

  const handlePay = (invoice) => {
    setInvoices(prev => prev.map(inv => inv.id === invoice.id ? { ...inv, status: 'paid', paidAt: new Date().toISOString() } : inv));
  };

  const totalPending = invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Sidebar activeRoute="/billing" userRole={userRole} collapsed={sidebarCollapsed} onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'}`}>
        <Header user={{ name: 'John Doe', role: 'Comptable', avatar: 'https://placehold.co/40x40/e2e8f0/64748b?text=U' }} />
        <main className="container mx-auto px-4 md:px-6 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Facturation</h1>
                <p className="text-gray-400 mt-2">Gérez vos paiements et gardez une trace de vos factures.</p>
              </div>
              <div className="flex gap-4 mt-4 md:mt-0">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#171923] rounded-2xl p-4 border border-white/10 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <div className="text-sm text-gray-400">En attente</div>
                  <div className="text-xl font-semibold text-white">{totalPending.toLocaleString()} TND</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#171923] rounded-2xl p-4 border border-white/10 shadow-[0_8px_32px_rgba(0,31,63,0.3)]">
                  <div className="text-sm text-gray-400">Payé</div>
                  <div className="text-xl font-semibold text-white">{totalPaid.toLocaleString()} TND</div>
                </motion.div>
              </div>
            </div>
            <InvoiceList invoices={invoices} onPay={handlePay} />
          </motion.div>
        </main>
      </div>
    </div>
  );
}