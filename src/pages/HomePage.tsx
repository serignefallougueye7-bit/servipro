// ==================== HOME PAGE - Sénégal ====================
import { useState, useEffect } from 'react';
import { Search, MessageCircle, Shield, Clock, Users, Star, ArrowRight, ChevronRight } from 'lucide-react';
import { ProviderCard, CategoryCard } from '../components/UI';
import { Provider } from '../api/types';
import { useApp } from '../context/AppContext';
import { api } from '../api/apiClient';

export function HomePage() {
  const { setCurrentPage, setSearchQuery } = useApp();
  const [featuredProviders, setFeaturedProviders] = useState<Provider[]>([]);
  const [allProviders, setAllProviders] = useState<Provider[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [featured, all, cats] = await Promise.all([
          api.getFeaturedProviders(),
          api.getAllProviders(),
          api.getCategories(),
        ]);
        setFeaturedProviders(featured);
        setAllProviders(all);
        setCategories(cats);
      } catch (err) {
        console.error('Erreur chargement:', err);
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(heroSearch);
    setCurrentPage('browse');
  };

  const stats = [
    { icon: Users, value: `${allProviders.length}+`, label: 'Prestataires', color: 'from-green-500 to-green-600' },
    { icon: Star, value: '4.5+', label: 'Note moyenne', color: 'from-amber-500 to-amber-600' },
    { icon: Shield, value: '83%', label: 'Vérifiés', color: 'from-blue-500 to-blue-600' },
    { icon: Clock, value: '5min', label: 'Contact direct', color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero - Sénégal */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #00853f 0%, #fdef42 50%, #e31b23 100%)' }}>
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6 animate-fade-in">
              🇸🇳 Plateforme #1 de services au Sénégal
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight animate-fade-in-up">
              Jërejëf ! Trouvez le
              <br />
              <span className="text-yellow-300">prestataire idéal</span>
              <br />
              près de chez vous
            </h1>

            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
              Connectez-vous directement avec des professionnels vérifiés à Dakar, Thiès, Saint-Louis et partout au Sénégal. 
              Contactez-les via WhatsApp en un clic.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10 animate-fade-in-up delay-300">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={e => setHeroSearch(e.target.value)}
                    placeholder="Électricien à Dakar, Plombier à Thiès..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-yellow-300/50 shadow-2xl text-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-4 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl text-lg whitespace-nowrap"
                >
                  Rechercher
                </button>
              </div>
            </form>

            {/* Quick tags */}
            <div className="flex flex-wrap justify-center gap-2 animate-fade-in-up delay-400">
              {['Électricien Dakar', 'Plombier Thiès', 'Designer', 'Peintre Mbour', 'Maçon', 'Climatisation'].map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    setSearchQuery(tag);
                    setCurrentPage('browse');
                  }}
                  className="bg-white/15 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full hover:bg-white/25 transition-colors border border-white/20"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="relative -mb-1">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path fill="white" d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-xl border border-gray-100 text-center">
              <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3`}>
                <stat.icon size={22} />
              </div>
              <div className="text-2xl font-black text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Nos <span className="text-green-600">Catégories</span> de Services
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Trouvez le professionnel qu'il vous faut parmi nos catégories
          </p>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-gray-100">
                <div className="w-14 h-14 bg-gray-200 rounded-xl mb-4" />
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Providers */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                Prestataires <span className="text-green-600">en Vedette</span> 🇸🇳
              </h2>
              <p className="text-gray-500">Les meilleurs professionnels recommandés par nos clients</p>
            </div>
            <button
              onClick={() => setCurrentPage('browse')}
              className="hidden sm:flex items-center gap-2 text-green-600 font-semibold hover:gap-3 transition-all"
            >
              Voir tout <ArrowRight size={18} />
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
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
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProviders.slice(0, 3).map(provider => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <button
              onClick={() => setCurrentPage('browse')}
              className="inline-flex items-center gap-2 text-green-600 font-semibold"
            >
              Voir tous les prestataires <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Comment ça <span className="text-green-600">marche</span> ?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Trois étapes simples pour trouver et contacter un prestataire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              icon: Search,
              title: 'Recherchez',
              desc: 'Trouvez le service dont vous avez besoin : électricien à Dakar, plombier à Thiès...',
              color: 'from-green-500 to-green-600',
            },
            {
              step: '02',
              icon: Users,
              title: 'Comparez',
              desc: 'Consultez les profils, avis et tarifs en FCFA pour choisir le meilleur prestataire.',
              color: 'from-yellow-500 to-yellow-600',
            },
            {
              step: '03',
              icon: MessageCircle,
              title: 'Contactez via WhatsApp',
              desc: 'Contactez directement le prestataire sur WhatsApp pour discuter de votre projet.',
              color: 'from-red-500 to-red-600',
            },
          ].map((item, i) => (
            <div key={i} className="relative group">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon size={28} />
                </div>
                <div className="text-5xl font-black text-gray-100 absolute top-6 right-6">{item.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #00853f, #006630)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            🇸🇳 Vous êtes professionnel au Sénégal ?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Rejoignez ServiPro Sénégal et trouvez de nouveaux clients facilement. Inscription gratuite !
          </p>
          <button
            onClick={() => setCurrentPage('register')}
            className="bg-yellow-400 text-gray-900 font-bold px-10 py-4 rounded-2xl text-lg hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            Devenir Prestataire →
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Ce que disent nos <span className="text-green-600">clients</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Fatou D.', text: 'J\'ai trouvé un excellent électricien à Dakar en moins de 5 minutes. Le contact WhatsApp direct est vraiment pratique !', rating: 5, avatar: '👩🏾‍💼' },
            { name: 'Oumar N.', text: 'Service incroyable ! J\'ai pu rénover ma maison à Thiès grâce à ServiPro. Les prestataires sont de qualité. Jërejëf !', rating: 5, avatar: '👨🏾' },
            { name: 'Awa S.', text: 'La plateforme est facile à utiliser et les prestataires sont vérifiés. Bravo à toute l\'équipe de ServiPro Sénégal !', rating: 5, avatar: '👩🏾' },
          ].map((testimonial, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{testimonial.avatar}</span>
                <span className="font-semibold text-gray-900">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
