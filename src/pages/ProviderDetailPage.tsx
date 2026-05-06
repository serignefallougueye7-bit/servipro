// ==================== PROVIDER DETAIL PAGE - Sénégal ====================
import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Calendar, Star, ChevronLeft, Send } from 'lucide-react';
import { WhatsAppButton, RatingStars } from '../components/UI';
import { api } from '../api/apiClient';
import { useApp } from '../context/AppContext';

export function ProviderDetailPage() {
  const { selectedProviderId, setCurrentPage, addNotification } = useApp();
  const [provider, setProvider] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ authorName: '', rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (!selectedProviderId) {
      setCurrentPage('browse');
      return;
    }
    const load = async () => {
      setLoading(true);
      try {
        const [p, r] = await Promise.all([
          api.getProvider(selectedProviderId),
          api.getReviews(selectedProviderId),
        ]);
        setProvider(p);
        setReviews(r || []);
      } catch (err) {
        console.error('Erreur chargement:', err);
      }
      setLoading(false);
    };
    load();
  }, [selectedProviderId, setCurrentPage]);

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.authorName.trim() || !newReview.comment.trim()) return;
    await api.addReview({
      providerId: selectedProviderId!,
      ...newReview,
      date: new Date().toISOString().split('T')[0],
    });
    try {
      const updatedReviews = await api.getReviews(selectedProviderId!);
      const updatedProvider = await api.getProvider(selectedProviderId!);
      setReviews(updatedReviews);
      setProvider(updatedProvider);
      setNewReview({ authorName: '', rating: 5, comment: '' });
      setShowReviewForm(false);
      addNotification('Avis ajouté avec succès ! 🇸🇳', 'success');
    } catch (err) {
      addNotification('Erreur lors de l\'ajout de l\'avis.', 'error');
    }
  };

  if (loading || !provider) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-40 mb-8" />
          <div className="h-64 bg-gray-200 rounded-2xl mb-6" />
          <div className="space-y-4">
            <div className="h-5 bg-gray-200 rounded w-full" />
            <div className="h-5 bg-gray-200 rounded w-3/4" />
            <div className="h-5 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  const categoryNames: Record<string, string> = {
    electricien: 'Électricien',
    plombier: 'Plombier',
    designer: 'Designer',
    peintre: 'Peintre',
    menuisier: 'Menuisier',
    jardinier: 'Jardinier',
    macon: 'Maçon',
    climatiseur: 'Climatisation',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Back button */}
      <button
        onClick={() => setCurrentPage('browse')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 font-medium transition-colors"
      >
        <ChevronLeft size={20} /> Retour aux prestataires
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 mb-6">
            <div className="h-64 relative overflow-hidden">
              <img src={provider.imageUrl} alt={provider.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  {provider.isVerified && (
                    <span className="flex items-center gap-1 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      <CheckCircle size={12} /> Vérifié
                    </span>
                  )}
                  {provider.isFeatured && (
                    <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ Top Prestataire
                    </span>
                  )}
                </div>
                <h1 className="text-3xl font-black text-white">{provider.name}</h1>
                <p className="text-white/80 text-sm">{categoryNames[provider.category]} • {provider.subcategory}</p>
              </div>
            </div>

            <div className="p-6">
              {/* Rating & Meta */}
              <div className="flex flex-wrap items-center gap-6 mb-6 pb-6 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <RatingStars rating={provider.rating} size={20} />
                  <span className="text-gray-400">({provider.reviewCount} avis)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={16} /> {provider.city} 🇸🇳
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock size={16} /> {provider.availability}
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={16} /> {provider.experience} ans d'expérience
                </div>
              </div>

              {/* Description */}
              <h2 className="text-xl font-bold text-gray-900 mb-3">À propos</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{provider.description}</p>

              {/* Services */}
              <h2 className="text-xl font-bold text-gray-900 mb-3">Services proposés</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {provider.services.map((service: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                    <CheckCircle size={16} className="shrink-0" style={{ color: '#00853f' }} />
                    <span className="text-gray-700 text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Avis des clients</h2>
                <p className="text-gray-500 text-sm">{reviews.length} avis</p>
              </div>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="font-medium px-4 py-2 rounded-xl text-sm transition-colors"
                style={{ background: '#e6f7ee', color: '#00853f' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#00853f'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#e6f7ee'; e.currentTarget.style.color = '#00853f'; }}
              >
                {showReviewForm ? 'Annuler' : '+ Ajouter un avis'}
              </button>
            </div>

            {/* Review form */}
            {showReviewForm && (
              <form onSubmit={handleAddReview} className="bg-gray-50 rounded-xl p-5 mb-6 animate-slide-down">
                <h3 className="font-bold text-gray-900 mb-4">Laisser un avis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Votre nom</label>
                    <input
                      type="text"
                      value={newReview.authorName}
                      onChange={e => setNewReview(prev => ({ ...prev, authorName: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      placeholder="Ex: Moussa K."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={28}
                            className={star <= newReview.rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Votre avis</label>
                  <textarea
                    value={newReview.comment}
                    onChange={e => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 resize-none"
                    rows={3}
                    placeholder="Partagez votre expérience..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 text-white font-medium px-6 py-2.5 rounded-xl transition-colors"
                  style={{ background: '#00853f' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#006630')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#00853f')}
                >
                  <Send size={16} /> Publier l'avis
                </button>
              </form>
            )}

            {/* Reviews list */}
            {reviews.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <Star size={40} className="mx-auto mb-3 fill-gray-200 text-gray-200" />
                <p>Aucun avis pour le moment. Soyez le premier !</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="bg-gray-50 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ background: '#e6f7ee', color: '#00853f' }}>
                          {review.authorName.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-900">{review.authorName}</span>
                          <span className="text-xs text-gray-400 ml-2">{review.date}</span>
                        </div>
                      </div>
                      <RatingStars rating={review.rating} size={14} />
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
            <h3 className="font-bold text-gray-900 text-lg mb-4">Contact</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-gray-400" />
                <span className="text-gray-600 text-sm">{provider.address}, {provider.city}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gray-400" />
                <span className="text-gray-600 text-sm">{provider.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gray-400" />
                <span className="text-gray-600 text-sm">{provider.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-gray-400" />
                <span className="text-gray-600 text-sm">{provider.availability}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="text-sm text-gray-500 mb-1">Tarif indicatif</div>
              <div className="text-xl font-bold" style={{ color: '#00853f' }}>{provider.priceRange}</div>
            </div>

            <WhatsAppButton phone={provider.whatsapp} name={provider.name} size="large" />
          </div>
        </div>
      </div>
    </div>
  );
}
