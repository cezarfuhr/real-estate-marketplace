export interface Property {
  id: string;
  userId: string;
  title: string;
  description?: string;
  propertyType: 'house' | 'apartment' | 'commercial' | 'land';
  transactionType: 'sale' | 'rent';
  price: number;
  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  country: string;
  latitude?: number;
  longitude?: number;
  status: string;
  featured: boolean;
  virtualTourUrl?: string;
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
  images?: PropertyImage[];
  user?: User;
}

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  isPrimary: boolean;
  orderIndex: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: string;
  avatarUrl?: string;
}

export interface PropertyFilters {
  propertyType?: string;
  transactionType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  city?: string;
  state?: string;
  lat?: number;
  lng?: number;
  radius?: number;
  search?: string;
}

export interface PaginationData {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PropertyResponse {
  properties: Property[];
  pagination: PaginationData;
}
