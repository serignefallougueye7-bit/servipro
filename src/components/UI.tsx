// ==================== REUSABLE COMPONENTS - Sénégal ====================
import { Star, MessageCircle, CheckCircle, MapPin, Clock } from 'lucide-react';
import { Provider } from '../api/types';
import { useApp } from '../context/AppContext';

// ==================== RATING STARS ====================
export function RatingStars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.floor(rating)
              ? 'fill-amber-400 text-amber-400'
              : star - 0.5 <= rating
              ? 'fill-amber-300 text-amber-300'
              : 'fill-gray-200 text-gray-200'
          }
        />
      ))}
      <span className="ml-1 text-sm font-semibold text-gray-700">{rating}</span>
    </div>
  );
}

// ==================== WHATSAPP BUTTON ====================
export function WhatsAppButton({ phone, name, size = 'normal' }: { phone: string; name: string; size?: 'normal' | 'large' }) {
  const message = encodeURIComponent(`Salaam ${name}, je vous contacte depuis ServiPro Sénégal 🇸🇳. J'aimerais avoir plus d'informations sur vos services.`);
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 whatsapp-pulse ${
        size === 'large' ? 'px-8 py-4 text-lg' : 'px-5 py-2.5 text-sm'
      }`}
      style={{ background: '#25d366' }}
      onMouseEnter={e => (e.currentTarget.style.background = '#128c7e')}
      onMouseLeave={e => (e.currentTarget.style.background = '#25d366')}
    >
      <MessageCircle size={size === 'large' ? 24 : 18} />
      WhatsApp
    </a>
  );
}

// ==================== PROVIDER CARD ====================
export function ProviderCard({ provider }: { provider: Provider }) {
  const { setSelectedProviderId } = useApp();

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
    <div
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer hover:-translate-y-1"
      onClick={() => setSelectedProviderId(provider.id)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={provider.imageUrl}
          alt={provider.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {provider.isVerified && (
            <span className="flex items-center gap-1 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
              <CheckCircle size={12} /> Vérifié
            </span>
          )}
          {provider.isFeatured && (
            <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-full">
              ⭐ Top
            </span>
          )}
        </div>

        {/* Category */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
            {categoryNames[provider.category]}
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#00853f' }}>
            {provider.priceRange}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-600 transition-colors">{provider.name}</h3>
          <span className="text-xs text-gray-400 flex items-center gap-1 shrink-0">
            <MapPin size={12} /> {provider.city}
          </span>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{provider.description}</p>

        {/* Services */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {provider.services.slice(0, 3).map((service, i) => (
            <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
              {service}
            </span>
          ))}
          {provider.services.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-md font-medium text-white" style={{ background: '#00853f' }}>
              +{provider.services.length - 3}
            </span>
          )}
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <RatingStars rating={provider.rating} size={14} />
            <span className="text-xs text-gray-400 ml-1">({provider.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <Clock size={12} /> {provider.availability.split(':')[0]}
          </div>
        </div>

        {/* WhatsApp */}
        <div className="mt-3" onClick={(e) => e.stopPropagation()}>
          <WhatsAppButton phone={provider.whatsapp} name={provider.name} />
        </div>
      </div>
    </div>
  );
}

// ==================== CATEGORY CARD ====================
export function CategoryCard({ category }: { category: { id: string; name: string; icon: string; description: string; color: string; count: number } }) {
  const { setSelectedCategory } = useApp();

  return (
    <button
      onClick={() => setSelectedCategory(category.id)}
      className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 text-left"
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
        {category.icon}
      </div>
      <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-green-600 transition-colors">{category.name}</h3>
      <p className="text-gray-500 text-sm mb-2">{category.description}</p>
      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ background: '#00853f' }}>
        {category.count} prestataire{category.count > 1 ? 's' : ''}
      </span>
    </button>
  );
}
