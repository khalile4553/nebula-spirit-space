import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const UserTable = ({ users, onChangeRole, onDisable }) => {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const filtered = users
    .filter(u =>
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
       u.email.toLowerCase().includes(search.toLowerCase())) &&
      (filterRole === 'all' || u.role === filterRole)
    )
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (sortDir === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="font-['Inter'] bg-[#050506] text-white p-6 rounded-2xl shadow-[0_8px_32px_0_rgba(0,31,63,0.37)]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold">Utilisateurs</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 bg-[#171923] border border-[#252c39] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition"
            />
          </div>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-2 bg-[#171923] border border-[#252c39] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ff6600] transition"
          >
            <option value="all">Tous les rôles</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="driver">Driver</option>
            <option value="client">Client</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b border-[#252c39]">
              <th className="px-4 py-3">
                <button
                  onClick={() => toggleSort('name')}
                  className="flex items-center gap-2 hover:text-[#ff6600] transition"
                >
                  Nom
                  <Icon name={sortKey === 'name' && sortDir === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                </button>
              </th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Téléphone</th>
              <th className="px-4 py-3">Rôle</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className="border-b border-[#252c39] hover:bg-[#171923] transition">
                <td className="px-4 py-4 flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                    }}
                  />
                  <span className="font-medium">{user.name}</span>
                </td>
                <td className="px-4 py-4 text-gray-300">{user.email}</td>
                <td className="px-4 py-4 text-gray-300">{user.phone}</td>
                <td className="px-4 py-4">
                  <select
                    value={user.role}
                    onChange={(e) => onChangeRole(user.id, e.target.value)}
                    className="px-3 py-1 bg-[#252c39] border border-[#001f3f] rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-[#ff6600] transition"
                  >
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                    <option value="driver">Driver</option>
                    <option value="client">Client</option>
                  </select>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                      user.enabled
                        ? 'bg-green-900/30 text-green-300'
                        : 'bg-red-900/30 text-red-300'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${user.enabled ? 'bg-green-400' : 'bg-red-400'}`} />
                    {user.enabled ? 'Actif' : 'Désactivé'}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <button
                    onClick={() => onDisable(user.id, !user.enabled)}
                    className={`px-3 py-1 rounded-2xl text-sm font-medium transition transform hover:scale-102 active:scale-95 ${
                      user.enabled
                        ? 'bg-red-900/30 text-red-300 hover:bg-red-900/50'
                        : 'bg-green-900/30 text-green-300 hover:bg-green-900/50'
                    }`}
                  >
                    {user.enabled ? 'Désactiver' : 'Activer'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <Icon name="Users" className="w-12 h-12 mx-auto mb-4 opacity-40" />
          <p>Aucun utilisateur trouvé.</p>
        </div>
      )}
    </div>
  );
};

export default UserTable;