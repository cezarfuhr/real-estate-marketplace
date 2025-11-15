import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export interface PropertyQuery {
  page?: number;
  limit?: number;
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
  radius?: number; // em km
  amenities?: string[];
  search?: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PropertyLocation {
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  country: string;
  coordinates: Coordinates;
}

export interface PropertyData {
  title: string;
  description?: string;
  propertyType: 'house' | 'apartment' | 'commercial' | 'land';
  transactionType: 'sale' | 'rent';
  price: number;
  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  location: PropertyLocation;
  virtualTourUrl?: string;
  videoUrl?: string;
  amenities?: string[];
}
