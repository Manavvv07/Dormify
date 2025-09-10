import { create } from 'zustand';
import { Property, User, SearchFilters } from '../types';
import { mockProperties, mockUser, trendingCities as mockCities } from '../data/mock';

interface City {
  id: string;
  name: string;
  state: string;
  image: string;
  studentCount: number;
  avgRent: number;
  trending: boolean;
}

interface AppState {
  user: User | null;
  properties: Property[];
  trendingCities: City[];
  searchFilters: SearchFilters;
  savedProperties: Property[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setProperties: (properties: Property[]) => void;
  updateSearchFilters: (filters: Partial<SearchFilters>) => void;
  toggleSaveProperty: (property: Property) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

// The 'get' parameter is removed from the function below
export const useAppStore = create<AppState>((set) => ({
  user: mockUser,
  properties: [], 
  trendingCities: mockCities,
  searchFilters: {
    priceRange: [0, 50000],
    propertyType: [],
    amenities: [],
  },
  savedProperties: mockProperties.filter(p => mockUser.savedProperties.includes(p.id)),
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),

  setProperties: (properties) => set({ properties }),

  updateSearchFilters: (filters) =>
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters },
    })),

  toggleSaveProperty: (property) =>
    set((state) => {
      const isSaved = state.savedProperties.some((p) => p.id === property.id);
      return {
        savedProperties: isSaved
          ? state.savedProperties.filter((p) => p.id !== property.id)
          : [...state.savedProperties, property],
      };
    }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),
}));