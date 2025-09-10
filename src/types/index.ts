export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  images: string[];
  amenities: string[];
  description: string;
  availableFrom: string;
  propertyType: 'apartment' | 'house' | 'studio' | 'shared';
  rating: number;
  reviews: Review[];
  coordinates: {
    lat: number;
    lng: number;
  };
  owner: PropertyOwner;
  featured: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface PropertyOwner {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseTime: string;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  savedProperties: string[];
  searchHistory: SearchQuery[];
  profileCompletion: number;
  badges: string[];
}

export interface SearchQuery {
  id: string;
  query: string;
  filters: SearchFilters;
  timestamp: string;
}

export interface SearchFilters {
  city?: string;
  priceRange: [number, number];
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: string[];
  amenities?: string[];
  availableFrom?: string;
}