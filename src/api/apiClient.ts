// ============================================================
// API CLIENT - Données Sénégalaises en local + Backend optionnel
// ============================================================

import { Provider, Review, Category } from '../api/types';
import { senegalProviders, senegalReviews, senegalCategories } from './localData';

const BACKEND_URL = 'http://localhost:4000/api';
let backendAvailable = false;

// ============================================================
// LOCAL STORAGE HELPERS
// ============================================================

function loadProviders(): Provider[] {
  const stored = localStorage.getItem('servipro_providers_sn');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  localStorage.setItem('servipro_providers_sn', JSON.stringify(senegalProviders));
  return senegalProviders;
}

function saveProviders(providers: Provider[]) {
  localStorage.setItem('servipro_providers_sn', JSON.stringify(providers));
}

function loadReviews(): Review[] {
  const stored = localStorage.getItem('servipro_reviews_sn');
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  localStorage.setItem('servipro_reviews_sn', JSON.stringify(senegalReviews));
  return senegalReviews;
}

function saveReviews(reviews: Review[]) {
  localStorage.setItem('servipro_reviews_sn', JSON.stringify(reviews));
}

function loadCategories(): Category[] {
  const allProviders = loadProviders();
  return senegalCategories.map(cat => ({
    ...cat,
    count: allProviders.filter(p => p.category === cat.id).length,
  }));
}

// ============================================================
// BACKEND DETECTION
// ============================================================

async function isBackendOnline(): Promise<boolean> {
  if (backendAvailable) return true;
  try {
    const res = await fetch(`${BACKEND_URL}/health`, { signal: AbortSignal.timeout(1500) });
    backendAvailable = res.ok;
    return backendAvailable;
  } catch {
    backendAvailable = false;
    return false;
  }
}

// ============================================================
// PROVIDER API
// ============================================================

export async function getAllProviders(): Promise<Provider[]> {
  if (await isBackendOnline()) {
    try {
      const res = await fetch(`${BACKEND_URL}/providers?limit=100`);
      const json = await res.json();
      return json.data.map((p: any) => mapProviderFromBackend(p));
    } catch {}
  }
  return loadProviders();
}

export async function getProvider(id: string): Promise<Provider | undefined> {
  if (await isBackendOnline()) {
    try {
      const res = await fetch(`${BACKEND_URL}/providers/${id}`);
      if (res.ok) {
        const json = await res.json();
        return mapProviderFromBackend(json.data);
      }
    } catch {}
  }
  return loadProviders().find(p => p.id === id);
}

export async function getProvidersByCategory(category: string): Promise<Provider[]> {
  return loadProviders().filter(p => p.category === category);
}

export async function searchProviders(query: string): Promise<Provider[]> {
  const q = query.toLowerCase();
  return loadProviders().filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.city.toLowerCase().includes(q) ||
    p.services.some(s => s.toLowerCase().includes(q))
  );
}

export async function getFeaturedProviders(): Promise<Provider[]> {
  return loadProviders().filter(p => p.isFeatured);
}

export async function registerProvider(data: Partial<Provider>): Promise<Provider> {
  if (await isBackendOnline()) {
    try {
      const res = await fetch(`${BACKEND_URL}/providers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name, category: data.category, subcategory: data.subcategory,
          description: data.description, phone: data.phone, whatsapp: data.whatsapp,
          email: data.email, address: data.address, city: data.city,
          price_range: data.priceRange, availability: data.availability,
          experience: data.experience, image_url: data.imageUrl, services: data.services,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        return mapProviderFromBackend(json.data);
      }
    } catch {}
  }

  // Local fallback
  const providers = loadProviders();
  const newProvider: Provider = {
    id: String(Date.now()),
    name: data.name || '',
    category: data.category || 'electricien',
    subcategory: data.subcategory || '',
    description: data.description || '',
    phone: data.phone || '',
    whatsapp: data.whatsapp || '',
    email: data.email || '',
    address: data.address || '',
    city: data.city || 'Dakar',
    rating: 0, reviewCount: 0,
    priceRange: data.priceRange || '',
    availability: data.availability || '',
    experience: data.experience || 1,
    imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    services: data.services || [],
    isVerified: false, isFeatured: false,
    createdAt: new Date().toISOString().split('T')[0],
  };
  providers.push(newProvider);
  saveProviders(providers);
  return newProvider;
}

export async function updateProvider(id: string, data: Partial<Provider>): Promise<Provider> {
  const providers = loadProviders();
  const idx = providers.findIndex(p => p.id === id);
  if (idx === -1) throw new Error('Prestataire non trouvé');
  Object.assign(providers[idx], data);
  saveProviders(providers);
  return providers[idx];
}

export async function deleteProvider(id: string): Promise<void> {
  saveProviders(loadProviders().filter(p => p.id !== id));
}

// ============================================================
// REVIEWS API
// ============================================================

export async function fetchReviews(providerId: string): Promise<Review[]> {
  if (await isBackendOnline()) {
    try {
      const res = await fetch(`${BACKEND_URL}/reviews?provider_id=${providerId}&limit=100`);
      const json = await res.json();
      return json.data.map((r: any) => ({
        id: String(r.id), providerId: String(r.provider_id),
        authorName: r.author_name, rating: r.rating,
        comment: r.comment, date: r.created_at?.split('T')[0] || '',
      }));
    } catch {}
  }
  return loadReviews().filter(r => r.providerId === providerId);
}

export async function submitReview(data: Omit<Review, 'id'>): Promise<Review> {
  if (await isBackendOnline()) {
    try {
      const res = await fetch(`${BACKEND_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider_id: parseInt(data.providerId),
          author_name: data.authorName,
          rating: data.rating,
          comment: data.comment,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        return {
          id: String(json.data.id), providerId: String(json.data.provider_id),
          authorName: json.data.author_name, rating: json.data.rating,
          comment: json.data.comment, date: json.data.created_at?.split('T')[0] || '',
        };
      }
    } catch {}
  }

  // Local fallback
  const reviews = loadReviews();
  const newReview: Review = { id: 'r' + Date.now(), ...data };
  reviews.push(newReview);
  saveReviews(reviews);

  // Update provider rating
  const providers = loadProviders();
  const providerReviews = reviews.filter(r => r.providerId === data.providerId);
  const provider = providers.find(p => p.id === data.providerId);
  if (provider) {
    const avg = providerReviews.reduce((sum: number, r: Review) => sum + r.rating, 0) / providerReviews.length;
    provider.rating = Math.round(avg * 10) / 10;
    provider.reviewCount = providerReviews.length;
    saveProviders(providers);
  }

  return newReview;
}

// ============================================================
// CATEGORIES API
// ============================================================

export async function fetchCategories(): Promise<Category[]> {
  return loadCategories();
}

// ============================================================
// STATS API
// ============================================================

export async function getStats() {
  const providers = loadProviders();
  const reviews = loadReviews();
  return {
    totalProviders: providers.length,
    verifiedCount: providers.filter(p => p.isVerified).length,
    avgRating: providers.length
      ? Math.round(providers.reduce((s: number, p: Provider) => s + p.rating, 0) / providers.length * 10) / 10
      : 0,
    totalReviews: reviews.length,
    byCategory: Object.entries(
      providers.reduce((acc: Record<string, number>, p: Provider) => {
        acc[p.category] = (acc[p.category] || 0) + 1; return acc;
      }, {})
    ).map(([category, count]) => ({ category, count })),
    byCity: Object.entries(
      providers.reduce((acc: Record<string, number>, p: Provider) => {
        acc[p.city] = (acc[p.city] || 0) + 1; return acc;
      }, {})
    ).map(([city, count]) => ({ city, count })),
  };
}

// ============================================================
// MAPPER
// ============================================================

function mapProviderFromBackend(p: any): Provider {
  return {
    id: String(p.id), name: p.name, category: p.category,
    subcategory: p.subcategory, description: p.description,
    phone: p.phone, whatsapp: p.whatsapp, email: p.email,
    address: p.address, city: p.city, rating: p.rating,
    reviewCount: p.review_count, priceRange: p.price_range,
    availability: p.availability, experience: p.experience,
    imageUrl: p.image_url,
    services: typeof p.services === 'string' ? JSON.parse(p.services) : p.services,
    isVerified: p.is_verified === 1, isFeatured: p.is_featured === 1,
    createdAt: p.created_at,
  };
}

// ============================================================
// EXPORT
// ============================================================

export const api = {
  getAllProviders,
  getProvider,
  getProvidersByCategory,
  searchProviders,
  getFeaturedProviders,
  registerProvider,
  updateProvider,
  deleteProvider,
  getReviews: fetchReviews,
  addReview: submitReview,
  getCategories: fetchCategories,
  getStats,
};
