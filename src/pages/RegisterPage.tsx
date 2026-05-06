// ==================== REGISTER PAGE - Sénégal ====================
import { useState } from 'react';
import { UserPlus, CheckCircle, ArrowRight, ArrowLeft, Briefcase, MapPin, Phone, Mail, Star } from 'lucide-react';
import { api } from '../api/apiClient';
import { useApp } from '../context/AppContext';

const STEPS = [
  { number: 1, label: 'Informations', icon: UserPlus },
  { number: 2, label: 'Services', icon: Briefcase },
  { number: 3, label: 'Confirmation', icon: CheckCircle },
];

const CATEGORY_OPTIONS = [
  { value: 'electricien', label: '⚡ Électricien' },
  { value: 'plombier', label: '🔧 Plombier' },
  { value: 'designer', label: '🎨 Designer' },
  { value: 'peintre', label: '🖌️ Peintre' },
  { value: 'menuisier', label: '🪚 Menuisier' },
  { value: 'jardinier', label: '🌿 Jardinier' },
  { value: 'macon', label: '🧱 Maçon' },
  { value: 'climatiseur', label: '❄️ Climatisation' },
];

const SENEGAL_CITIES = [
  'Dakar', 'Thiès', 'Saint-Louis', 'Mbour', 'Kaolack',
  'Ziguinchor', 'Touba', 'Rufisque', 'Diourbel', 'Tambacounda',
  'Mbacké', 'Louga', 'Kolda', 'Matam', 'Fatick',
  'Kaffrine', 'Kédougou', 'Sédhiou', 'Foundiougne', 'Nioro du Rip',
];

const SERVICE_OPTIONS: Record<string, string[]> = {
  electricien: ['Installation électrique complète', 'Réparation de pannes', 'Mise aux normes', 'Éclairage LED', 'Domotique', 'Tableau électrique', 'Énergie solaire', 'Groupes électrogènes'],
  plombier: ['Réparation de fuites', 'Installation sanitaire', 'Débouchage canalisations', 'Chauffe-eau', 'Rénovation salle de bain', 'Forage'],
  designer: ['Design d\'intérieur', 'Aménagement d\'espace', 'Conception 3D', 'Choix de couleurs', 'Mobilier sur mesure', 'Décoration africaine'],
  peintre: ['Peinture intérieure', 'Peinture extérieure', 'Papier peint', 'Effets décoratifs', 'Stuc & Tadelakt', 'Ravalement façade'],
  menuisier: ['Meubles sur mesure', 'Portes & Fenêtres', 'Cuisines équipées', 'Placards', 'Parquet & Lambris', 'Escaliers'],
  jardinier: ['Création de jardin', 'Tonte & Entretien', 'Élagage', 'Système d\'arrosage', 'Terrasse végétalisée', 'Jardin tropical'],
  macon: ['Construction neuve', 'Rénovation', 'Carrelage', 'Enduit & Façade', 'Terrasse & Toiture', 'Fondations'],
  climatiseur: ['Installation split', 'Maintenance', 'Recharge gaz', 'Dépannage', 'Ventilation', 'Froid commercial'],
};

export function RegisterPage() {
  const { setCurrentPage, addNotification } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    phone: '+221',
    whatsapp: '221',
    email: '',
    address: '',
    city: 'Dakar',
    priceRange: '',
    availability: '',
    experience: '',
    services: [] as string[],
  });

  const updateField = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.registerProvider({
        name: formData.name,
        category: formData.category as any,
        subcategory: formData.subcategory,
        description: formData.description,
        phone: formData.phone,
        whatsapp: formData.whatsapp.replace(/[^0-9]/g, ''),
        email: formData.email,
        address: formData.address,
        city: formData.city,
        priceRange: formData.priceRange,
        availability: formData.availability,
        experience: parseInt(formData.experience) || 1,
        imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
        services: formData.services,
        isVerified: false,
        isFeatured: false,
      });
      addNotification('Inscription réussie ! Votre profil sera vérifié sous 24h. 🇸🇳', 'success');
      setCurrentPage('home');
    } catch (err) {
      addNotification('Erreur lors de l\'inscription. Vérifiez que le serveur backend tourne sur le port 4000.', 'error');
    }
    setLoading(false);
  };

  const canProceedStep1 = formData.name && formData.category && formData.description && formData.phone && formData.whatsapp && formData.city;
  const canProceedStep2 = formData.services.length > 0 && formData.priceRange && formData.experience;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
          Devenir Prestataire 🇸🇳
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Rejoignez ServiPro Sénégal et trouvez de nouveaux clients facilement. Inscription gratuite !
        </p>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {STEPS.map((s, i) => (
          <div key={s.number} className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step > s.number ? 'bg-green-500 text-white' :
                step === s.number ? 'bg-green-600 text-white' :
                'bg-gray-200 text-gray-500'
              }`}>
                {step > s.number ? '✓' : s.number}
              </div>
              <span className={`hidden sm:inline text-sm font-medium ${step >= s.number ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className={`w-12 h-0.5 ${step > s.number ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
        {/* Step 1: Info */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <UserPlus size={22} className="text-green-600" /> Informations personnelles
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => updateField('name', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                  placeholder="Ex: Moussa Diop"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Catégorie *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CATEGORY_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField('category', opt.value)}
                      className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                        formData.category === opt.value
                          ? 'bg-green-50 border-green-600 text-green-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={e => updateField('description', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 resize-none"
                  rows={3}
                  placeholder="Décrivez votre expérience et vos compétences..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
                    <Phone size={14} /> Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => updateField('phone', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="+221 77 123 45 67"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">WhatsApp *</label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={e => updateField('whatsapp', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="221771234567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
                    <MapPin size={14} /> Ville *</label>
                  <select
                    value={formData.city}
                    onChange={e => updateField('city', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                  >
                    {SENEGAL_CITIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1">
                    <Mail size={14} /> Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => updateField('email', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="votre@email.sn"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresse</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={e => updateField('address', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                  placeholder="Ex: Almadies, Cité Keur Gorgui"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Services */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Briefcase size={22} className="text-green-600" /> Services & Tarifs en FCFA
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services proposés * (sélectionnez au moins 1)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(formData.category ? SERVICE_OPTIONS[formData.category] || [] : ['Veuillez choisir une catégorie d\'abord']).map(service => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => formData.category && toggleService(service)}
                      disabled={!formData.category}
                      className={`text-left px-4 py-3 rounded-xl text-sm font-medium border transition-all ${
                        formData.services.includes(service)
                          ? 'bg-green-50 border-green-600 text-green-700'
                          : formData.category
                          ? 'border-gray-200 text-gray-600 hover:border-gray-300'
                          : 'border-gray-100 text-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                          formData.services.includes(service) ? 'bg-green-600 border-green-600' : 'border-gray-300'
                        }`}>
                          {formData.services.includes(service) && (
                            <CheckCircle size={12} className="text-white" />
                          )}
                        </div>
                        <span className="leading-tight">{service}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Tarif indicatif * (FCFA)</label>
                  <input
                    type="text"
                    value={formData.priceRange}
                    onChange={e => updateField('priceRange', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="Ex: 15 000 - 50 000 FCFA"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Expérience (ans) *</label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={e => updateField('experience', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="Ex: 5"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Disponibilité</label>
                  <input
                    type="text"
                    value={formData.availability}
                    onChange={e => updateField('availability', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
                    placeholder="Ex: Lun-Sam: 8h-18h"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle size={22} className="text-green-500" /> Confirmation
            </h2>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  {CATEGORY_OPTIONS.find(c => c.value === formData.category)?.label.split(' ')[0]}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">{formData.name}</h3>
                  <p className="text-gray-500">{CATEGORY_OPTIONS.find(c => c.value === formData.category)?.label}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-gray-600 text-sm mb-3">{formData.description}</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-gray-400" /> {formData.city}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-400" /> {formData.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-gray-400" /> {formData.experience} ans d'expérience
                  </div>
                  <div className="flex items-center gap-2">
                    💰 {formData.priceRange}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-gray-900 mb-2 text-sm">Services sélectionnés :</h4>
                <div className="flex flex-wrap gap-2">
                  {formData.services.map(s => (
                    <span key={s} className="text-xs bg-white text-gray-600 px-3 py-1.5 rounded-full border border-gray-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              <ArrowLeft size={18} /> Retour
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 ? !canProceedStep1 : step === 2 ? !canProceedStep2 : false}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
                (step === 1 && canProceedStep1) || (step === 2 && canProceedStep2)
                  ? 'bg-green-600 text-white hover:bg-green-700 hover:scale-105 active:scale-95 shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Suivant <ArrowRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50"
            >
              {loading ? 'En cours...' : '✓ S\'inscrire'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
