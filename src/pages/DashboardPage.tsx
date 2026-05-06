// ==================== DASHBOARD PAGE - Sénégal ====================
import { useState, useEffect } from 'react';
import { BarChart3, Users, Star, TrendingUp, UserCheck, AlertCircle, Settings, Phone, MapPin } from 'lucide-react';
import { api } from '../api/apiClient';
import { Provider } from '../api/types';

export function DashboardPage() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [data] = await Promise.all([
          api.getAllProviders(),
          api.getStats(),
        ]);
        setProviders(data);
        let reviews = 0;
        data.forEach(p => { reviews += p.reviewCount; });
        setTotalReviews(reviews);
      } catch (err) {
        console.error('Erreur chargement:', err);
      }
      setLoading(false);
    };
    load();
  }, []);

  const dashboardStats = [
    { label: 'Total Prestataires', value: providers.length, icon: Users, color: 'from-green-500 to-green-600', change: '+2 ce mois' },
    { label: 'Total Avis', value: totalReviews, icon: Star, color: 'from-amber-500 to-amber-600', change: '+8 cette semaine' },
    { label: 'Vérifiés', value: providers.filter(p => p.isVerified).length, icon: UserCheck, color: 'from-blue-500 to-blue-600', change: `${Math.round(providers.filter(p => p.isVerified).length / (providers.length || 1) * 100)}% du total` },
    { label: 'En Vedette', value: providers.filter(p => p.isFeatured).length, icon: TrendingUp, color: 'from-red-500 to-red-600', change: 'Top prestataires' },
  ];

  const cityStats = providers.reduce((acc, p) => {
    acc[p.city] = (acc[p.city] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryStats = providers.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryNames: Record<string, string> = {
    electricien: '⚡ Électricien',
    plombier: '🔧 Plombier',
    designer: '🎨 Designer',
    peintre: '🖌️ Peintre',
    menuisier: '🪚 Menuisier',
    jardinier: '🌿 Jardinier',
    macon: '🧱 Maçon',
    climatiseur: '❄️ Climatisation',
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-gray-200 rounded w-64" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900">🇸🇳 Tableau de Bord</h1>
          <p className="text-gray-500 mt-1">Vue d'ensemble de ServiPro Sénégal</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-medium">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Backend connecté
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {dashboardStats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                <stat.icon size={22} />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{stat.change}</span>
            </div>
            <div className="text-3xl font-black text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Category Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <BarChart3 size={20} className="text-green-600" /> Répartition par Catégorie
          </h3>
          <div className="space-y-3">
            {Object.entries(categoryStats)
              .sort(([, a], [, b]) => b - a)
              .map(([cat, count]) => {
                const percentage = (count / providers.length) * 100;
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{categoryNames[cat] || cat}</span>
                      <span className="text-gray-500">{count} ({Math.round(percentage)}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-1000"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* City Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <MapPin size={20} className="text-green-600" /> Répartition par Ville 🇸🇳
          </h3>
          <div className="space-y-3">
            {Object.entries(cityStats)
              .sort(([, a], [, b]) => b - a)
              .map(([city, count]) => {
                const percentage = (count / providers.length) * 100;
                return (
                  <div key={city}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{city}</span>
                      <span className="text-gray-500">{count} prestataire{count > 1 ? 's' : ''}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-1000"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Providers List */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
            <Users size={20} className="text-green-600" /> Liste des Prestataires 🇸🇳
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Prestataire</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Catégorie</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ville</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Note</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Avis</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {providers.map(provider => (
                <tr key={provider.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={provider.imageUrl} alt={provider.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{provider.name}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-1">
                          <Phone size={10} /> {provider.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{categoryNames[provider.category]}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{provider.city}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-bold text-sm text-amber-600">{provider.rating}</span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">{provider.reviewCount}</td>
                  <td className="px-6 py-4 text-center">
                    {provider.isVerified ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                        <UserCheck size={12} /> Vérifié
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                        <AlertCircle size={12} /> En attente
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* System Info */}
      <div className="mt-8 rounded-2xl p-6 text-white" style={{ background: 'linear-gradient(135deg, #00853f, #006630)' }}>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Settings size={20} /> Informations Système 🇸🇳
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-white/60 mb-1">Base de données</div>
            <div className="font-bold text-lg">SQLite</div>
            <div className="text-white/40 text-xs mt-1">Serveur Node.js</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-white/60 mb-1">API REST</div>
            <div className="font-bold text-lg">Express.js</div>
            <div className="text-white/40 text-xs mt-1">localhost:4000/api</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-white/60 mb-1">Contact</div>
            <div className="font-bold text-lg">WhatsApp +221</div>
            <div className="text-white/40 text-xs mt-1">Contact direct Sénégal</div>
          </div>
        </div>
      </div>
    </div>
  );
}
