// ==================== BROWSE PAGE - Sénégal ====================
import { useState, useEffect, useMemo } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { ProviderCard } from '../components/UI';
import { api } from '../api/apiClient';
import { useApp } from '../context/AppContext';

const CITIES = [
  'Toutes les villes', 'Dakar', 'Thiès', 'Saint-Louis', 'Mbour',
  'Kaolack', 'Ziguinchor', 'Touba', 'Rufisque', 'Diourbel', 'Tambacounda',
];
const SORT_OPTIONS = [
  { value: 'rating', label: 'Mieux notés' },
  { value: 'reviews', label: 'Plus d\'avis' },
  { value: 'experience', label: 'Plus d\'expérience' },
  { value: 'name', label: 'Par ordre alphabétique' },
];

export function BrowsePage() {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useApp();
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [city, setCity] = useState('Toutes les villes');
  const [sortBy, setSortBy] = useState('rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [data, cats] = await Promise.all([
          api.getAllProviders(),
          api.getCategories(),
        ]);
        setProviders(data);
        setCategories(cats);
      } catch (err) {
        console.error('Erreur chargement:', err);
      }
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const filteredProviders = useMemo(() => {
    let result = [...providers];

    // Search
    if (localSearch.trim()) {
      const q = localSearch.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.services.some((s: string) => s.toLowerCase().includes(q))
      );
    }

    // Category
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // City
    if (city !== 'Toutes les villes') {
      result = result.filter(p => p.city === city);
    }

    // Verified only
    if (verifiedOnly) {
      result = result.filter(p => p.isVerified);
    }

    // Sort
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'experience':
        result.sort((a, b) => b.experience - a.experience);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [providers, localSearch, selectedCategory, city, verifiedOnly, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  const categoryNames: Record<string, string> = {
    '': 'Toutes catégories',
    electricien: '⚡ Électricien',
    plombier: '🔧 Plombier',
    designer: '🎨 Designer',
    peintre: '🖌️ Peintre',
    menuisier: '🪚 Menuisier',
    jardinier: '🌿 Jardinier',
    macon: '🧱 Maçon',
    climatiseur: '❄️ Climatisation',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
          Prestataires 🇸🇳
        </h1>
        <p className="text-gray-500">
          {filteredProviders.length} prestataire{filteredProviders.length !== 1 ? 's' : ''} disponible{filteredProviders.length !== 1 ? 's' : ''} au Sénégal
        </p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              placeholder="Rechercher un prestataire, service ou ville au Sénégal..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 text-lg"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => { setLocalSearch(''); setSearchQuery(''); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3.5 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            Rechercher
          </button>
        </div>
      </form>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat.id
                ? 'bg-green-600 text-white shadow-lg shadow-green-500/30'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {categoryNames[cat.id] || cat.icon} {cat.name}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              selectedCategory === cat.id ? 'bg-white/20' : 'bg-gray-100'
            }`}>
              {cat.count}
            </span>
          </button>
        ))}
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory('')}
            className="flex items-center gap-1 px-3 py-2 rounded-full text-sm bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            <X size={14} /> Réinitialiser
          </button>
        )}
      </div>

      {/* Filters toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm font-medium"
      >
        <SlidersHorizontal size={16} /> Filtres avancés
        <span className={`transform transition-transform ${showFilters ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {/* Filters panel */}
      {showFilters && (
        <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-200 animate-slide-down">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
              <select
                value={city}
                onChange={e => setCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              >
                {CITIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Trier par</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-500/50"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setVerifiedOnly(!verifiedOnly)}
                  className={`w-12 h-7 rounded-full transition-colors relative ${verifiedOnly ? 'bg-green-600' : 'bg-gray-300'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow absolute top-1 transition-transform ${verifiedOnly ? 'left-6' : 'left-1'}`} />
                </div>
                <span className="text-sm font-medium text-gray-700">Vérifiés uniquement</span>
              </label>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => { setCity('Toutes les villes'); setSortBy('rating'); setVerifiedOnly(false); setSelectedCategory(''); setLocalSearch(''); setSearchQuery(''); }}
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md animate-pulse overflow-hidden">
              <div className="h-48 bg-gray-200" />
              <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-1/2" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredProviders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun résultat trouvé</h3>
          <p className="text-gray-500 mb-6">Essayez de modifier vos critères de recherche</p>
          <button
            onClick={() => { setLocalSearch(''); setSearchQuery(''); setSelectedCategory(''); setCity('Toutes les villes'); }}
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map(provider => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      )}
    </div>
  );
}
