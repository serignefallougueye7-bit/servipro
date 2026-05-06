// ==================== TYPES ====================

export interface Provider {
  id: string;
  name: string;
  category: CategoryType;
  subcategory: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  availability: string;
  experience: number;
  imageUrl: string;
  services: string[];
  isVerified: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  providerId: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
}

export type CategoryType = 'electricien' | 'plombier' | 'designer' | 'peintre' | 'menuisier' | 'jardinier' | 'macon' | 'climatiseur';

export interface Category {
  id: CategoryType;
  name: string;
  icon: string;
  description: string;
  color: string;
  count: number;
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  providerId: string;
  category: CategoryType;
  description: string;
  address: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  createdAt: string;
}

export type Page = 'home' | 'browse' | 'detail' | 'register' | 'dashboard';

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
