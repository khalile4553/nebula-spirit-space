import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const InvoiceList = ({ invoices = [], onPay }) => {
  const statusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'pending': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'overdue': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const statusIcon = (status) => {
    switch (status) {
      case 'paid': return 'CheckCircle';
      case 'pending': return 'Clock';
      case 'overdue': return 'AlertTriangle';
      default: return 'HelpCircle';
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Factures</h1>
            <p className="text-gray-400">Gérez vos paiements et gardez une trace de vos factures.</p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-[#171923]/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">N° Facture</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">Date</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">Client</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">Montant</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">Statut</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-300">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice, idx) => (
                    <motion.tr
                      key={invoice.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * idx, duration: 0.6 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors duration-300"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-white">{invoice.number}</td>
                      <td className="px-6 py-4 text-sm text-gray-300">
                        {format(new Date(invoice.date), 'dd MMM yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">{invoice.client}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-white">{invoice.amount} TND</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full border ${statusColor(invoice.status)}`}>
                          <Icon name={statusIcon(invoice.status)} className="w-3 h-3" />
                          {invoice.status === 'paid' ? 'Payée' : invoice.status === 'pending' ? 'En attente' : 'En retard'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {invoice.status !== 'paid' && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onPay(invoice)}
                            className="px-4 py-2 text-sm font-semibold bg-[#ff6600] text-white rounded-2xl shadow-lg hover:bg-[#ff6600]/90 transition-all duration-300"
                          >
                            Payer avec Konnect
                          </motion.button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default InvoiceList;