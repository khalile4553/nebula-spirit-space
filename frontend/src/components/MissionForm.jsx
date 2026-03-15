import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const MotionDiv = motion.div;

export default function MissionForm({ onSubmit, adrClasses, fleet, drivers, initialValues }) {
  const [formData, setFormData] = useState({
    missionId: initialValues?.missionId || '',
    driverId: initialValues?.driverId || '',
    vehicleId: initialValues?.vehicleId || '',
    departure: initialValues?.departure || { lat: 36.8065, lng: 10.1815, address: '' },
    destination: initialValues?.destination || { lat: 34.7397, lng: 10.7604, address: '' },
    cargoType: initialValues?.cargoType || '',
    weight: initialValues?.weight || '',
    adrClass: initialValues?.adrClass || '',
    adrChecklist: initialValues?.adrChecklist || [],
    scheduledDate: initialValues?.scheduledDate || format(new Date(), 'yyyy-MM-dd'),
    scheduledTime: initialValues?.scheduledTime || format(new Date(), 'HH:mm'),
    notes: initialValues?.notes || '',
    priority: initialValues?.priority || 'standard',
    estimatedDistance: initialValues?.estimatedDistance || 0,
    estimatedDuration: initialValues?.estimatedDuration || 0,
  });

  const [activeTab, setActiveTab] = useState('basic');
  const [mapMode, setMapMode] = useState(null);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleLocationSelect = (type, location) => {
    setFormData(prev => ({
      ...prev,
      [type]: location
    }));
    setMapMode(null);
  };

  const handleAdrChecklistToggle = (item) => {
    setFormData(prev => ({
      ...prev,
      adrChecklist: prev.adrChecklist.includes(item)
        ? prev.adrChecklist.filter(i => i !== item)
        : [...prev.adrChecklist, item]
    }));
  };

  const calculateRoute = () => {
    if (formData.departure.lat && formData.destination.lat) {
      const distance = Math.sqrt(
        Math.pow(formData.destination.lat - formData.departure.lat, 2) +
        Math.pow(formData.destination.lng - formData.departure.lng, 2)
      ) * 111;
      
      const duration = Math.round(distance * 1.5);
      
      setFormData(prev => ({
        ...prev,
        estimatedDistance: Math.round(distance * 10) / 10,
        estimatedDuration: duration
      }));
    }
  };

  useEffect(() => {
    calculateRoute();
  }, [formData.departure, formData.destination]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.driverId) newErrors.driverId = 'Chauffeur requis';
    if (!formData.vehicleId) newErrors.vehicleId = 'Véhicule requis';
    if (!formData.departure.address) newErrors.departure = 'Point de départ requis';
    if (!formData.destination.address) newErrors.destination = 'Destination requise';
    if (!formData.cargoType) newErrors.cargoType = 'Type de cargaison requis';
    if (!formData.weight) newErrors.weight = 'Poids requis';
    if (formData.weight && (isNaN(formData.weight) || formData.weight <= 0)) {
      newErrors.weight = 'Poids invalide';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const tabs = [
    { id: 'basic', label: 'Informations', icon: 'FileText' },
    { id: 'route', label: 'Itinéraire', icon: 'MapPin' },
    { id: 'cargo', label: 'Cargaison', icon: 'Package' },
    { id: 'adr', label: 'ADR', icon: 'AlertTriangle' },
  ];

  const adrChecklistItems = [
    'Étiquettes de danger apposées',
    'Documents de transport ADR complets',
    'Équipement de sécurité vérifié',
    'Instructions de sécurité remises',
    'Fiche de données de sécurité disponible',
    'Contrôle des fuites effectué',
    'Zone de chargement dégagée',
    'Téléphone d\'urgence accessible',
  ];

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-4xl mx-auto bg-[#050506] text-white font-['Inter']"
    >
      <div className="bg-[#171923] rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-sm border border-white/10 p-6 md:p-8">
        <MotionDiv
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#001f3f] to-[#ff6600] bg-clip-text text-transparent mb-2">
            {initialValues ? 'Modifier Mission' : 'Créer Mission'}
          </h2>
          <p className="text-gray-400 text-lg">
            Configurez les détails de la mission de transport
          </p>
        </MotionDiv>

        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab, index) => (
            <MotionDiv
              key={tab.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <button
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#001f3f] text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-102'
                }`}
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            </MotionDiv>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'basic' && (
              <MotionDiv
                key="basic"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">ID Mission</label>
                    <input
                      type="text"
                      value={formData.missionId}
                      onChange={(e) => handleInputChange('missionId', e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all"
                      placeholder="AUTO-GEN"
                      readOnly={!!initialValues}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Priorité</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => handleInputChange('priority', e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all"
                    >
                      <option value="standard">Standard</option>
                      <option value="urgent">Urgent</option>
                      <option value="express">Express</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Chauffeur *</label>
                    <select
                      value={formData.driverId}
                      onChange={(e) => handleInputChange('driverId', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                        errors.driverId ? 'border-red-500' : 'border-white/20'
                      }`}
                    >
                      <option value="">Sélectionner un chauffeur</option>
                      {drivers?.map(driver => (
                        <option key={driver.id} value={driver.id}>
                          {driver.name} - {driver.license}
                        </option>
                      ))}
                    </select>
                    {errors.driverId && <p className="text-red-500 text-sm mt-1">{errors.driverId}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Véhicule *</label>
                    <select
                      value={formData.vehicleId}
                      onChange={(e) => handleInputChange('vehicleId', e.target.value)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                        errors.vehicleId ? 'border-red-500' : 'border-white/20'
                      }`}
                    >
                      <option value="">Sélectionner un véhicule</option>
                      {fleet?.map(vehicle => (
                        <option key={vehicle.id} value={vehicle.id}>
                          {vehicle.plate} - {vehicle.type}
                        </option>
                      ))}
                    </select>
                    {errors.vehicleId && <p className="text-red-500 text-sm mt-1">{errors.vehicleId}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <input
                      type="date"
                      value={formData.scheduledDate}
                      onChange={(e) => handleInputChange('scheduledDate', e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Heure</label>
                    <input
                      type="time"
                      value={formData.scheduledTime}
                      onChange={(e) => handleInputChange('scheduledTime', e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </MotionDiv>
            )}

            {activeTab === 'route' && (
              <MotionDiv
                key="route"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Point de départ *</label>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={formData.departure.address}
                        onChange={(e) => handleInputChange('departure', { ...formData.departure, address: e.target.value })}
                        className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                          errors.departure ? 'border-red-500' : 'border-white/20'
                        }`}
                        placeholder="Adresse de départ"
                      />
                      <button
                        type="button"
                        onClick={() => setMapMode('departure')}
                        className="flex items-center gap-2 px-3 py-2 bg-[#001f3f] hover:bg-[#002a52] rounded-2xl transition-all duration-300 hover:scale-102 active:scale-95"
                      >
                        <Icon name="MapPin" className="w-4 h-4" />
                        Sélectionner sur la carte
                      </button>
                    </div>
                    {errors.departure && <p className="text-red-500 text-sm mt-1">{errors.departure}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Destination *</label>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={formData.destination.address}
                        onChange={(e) => handleInputChange('destination', { ...formData.destination, address: e.target.value })}
                        className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                          errors.destination ? 'border-red-500' : 'border-white/20'
                        }`}
                        placeholder="Adresse de destination"
                      />
                      <button
                        type="button"
                        onClick={() => setMapMode('destination')}
                        className="flex items-center gap-2 px-3 py-2 bg-[#001f3f] hover:bg-[#002a52] rounded-2xl transition-all duration-300 hover:scale-102 active:scale-95"
                      >
                        <Icon name="MapPin" className="w-4 h-4" />
                        Sélectionner sur la carte
                      </button>
                    </div>
                    {errors.destination && <p className="text-red-500 text-sm mt-1">{errors.destination}</p>}
                  </div>
                </div>

                <div className="bg-white/10 rounded-2xl p-4">
                  <h3 className="text-lg font-semibold mb-3">Estimation d\'itinéraire</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff6600]">{formData.estimatedDistance} km</div>
                      <div className="text-sm text-gray-400">Distance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#ff6600]">{formData.estimatedDuration} min</div>
                      <div className="text-sm text-gray-400">Durée estimée</div>
                    </div>
                  </div>
                </div>

                {mapMode && (
                  <MotionDiv
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/10 rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">
                        Sélectionner {mapMode === 'departure' ? 'le point de départ' : 'la destination'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setMapMode(null)}
                        className="p-2 hover:bg-white/20 rounded-full transition-all"
                      >
                        <Icon name="X" className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="bg-gray-800 rounded-2xl h-64 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#001f3f]/30 to-[#ff6600]/30" />
                      <div className="text-center z-10">
                        <Icon name="Map" className="w-16 h-16 mx-auto mb-2 text-gray-400" />
                        <p className="text-gray-300">Carte interactive OSRM</p>
                        <button
                          type="button"
                          onClick={() => handleLocationSelect(mapMode, {
                            lat: 36.8065 + (Math.random() - 0.5) * 0.1,
                            lng: 10.1815 + (Math.random() - 0.5) * 0.1,
                            address: `${mapMode === 'departure' ? 'Départ' : 'Destination'} - Point sélectionné`
                          })}
                          className="mt-4 px-4 py-2 bg-[#001f3f] hover:bg-[#002a52] rounded-2xl transition-all duration-300 hover:scale-102 active:scale-95"
                        >
                          Confirmer la position
                        </button>
                      </div>
                    </div>
                  </MotionDiv>
                )}
              </MotionDiv>
            )}

            {activeTab === 'cargo' && (
              <MotionDiv
                key="cargo"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">Type de cargaison *</label>
                  <input
                    type="text"
                    value={formData.cargoType}
                    onChange={(e) => handleInputChange('cargoType', e.target.value)}
                    className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                      errors.cargoType ? 'border-red-500' : 'border-white/20'
                    }`}
                    placeholder="Ex: Produits alimentaires, Matériel industriel"
                  />
                  {errors.cargoType && <p className="text-red-500 text-sm mt-1">{errors.cargoType}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Poids (kg) *</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    className={`w-full px-4 py-3 bg-white/10 border rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all ${
                      errors.weight ? 'border-red-500' : 'border-white/20'
                    }`}
                    placeholder="5000"
                    min="1"
                  />
                  {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Notes spéciales</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all h-32 resize-none"
                    placeholder="Instructions spéciales pour le transport..."
                  />
                </div>
              </MotionDiv>
            )}

            {activeTab === 'adr' && (
              <MotionDiv
                key="adr"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">Classe ADR</label>
                  <select
                    value={formData.adrClass}
                    onChange={(e) => handleInputChange('adrClass', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#ff6600] focus:border-transparent transition-all"
                  >
                    <option value="">Non applicable</option>
                    {adrClasses?.map(adrClass => (
                      <option key={adrClass.code} value={adrClass.code}>
                        {adrClass.code} - {adrClass.name}
                      </option>
                    ))}
                  </select>
                </div>

                {formData.adrClass && (
                  <MotionDiv
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-[#001f3f]/20 to-[#ff6600]/20 rounded-2xl p-6 border border-[#ff6600]/30"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Icon name="AlertTriangle" className="w-6 h-6 text-[#ff6600]" />
                      <h3 className="text-lg font-semibold">Checklist de sécurité ADR</h3>
                    </div>
                    <div className="space-y-3">
                      {adrChecklistItems.map((item, index) => (
                        <label key={index} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={formData.adrChecklist.includes(item)}
                            onChange={() => handleAdrChecklistToggle(item)}
                            className="w-5 h-5 rounded border-white/30 bg-white/10 text-[#ff6600] focus:ring-[#ff6600] focus:ring-2"
                          />
                          <span className="text-sm group-hover:text-white transition-colors">
                            {item}
                          </span>
                        </label>
                      ))}
                    </div>
                  </MotionDiv>
                )}
              </MotionDiv>
            )}
          </AnimatePresence>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-6 border-t border-white/10"
          >
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#001f3f] to-[#002a52] hover:from-[#002a52] hover:to-[#003366] text-white rounded-2xl transition-all duration-300 hover:scale-102 active:scale-95 shadow-lg"
            >
              <Icon name="Save" className="w-5 h-5" />
              {initialValues ? 'Mettre à jour' : 'Créer la mission'}
            </button>
            
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-all duration-300 hover:scale-102 active:scale-95"
            >
              <Icon name="X" className="w-5 h-5" />
              Annuler
            </button>
          </MotionDiv>
        </form>
      </div>
    </MotionDiv>
  );
}