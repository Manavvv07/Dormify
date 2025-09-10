import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { mockProperties } from '../data/mock'; // In a real app, you'd fetch all properties
import { PropertyCard } from '../components/properties/PropertyCard';
import { Search as SearchIcon } from 'lucide-react';

export function Search() {
  const { searchFilters } = useAppStore();
  
  // In a real app, you would fetch properties based on filters.
  // Here, we simulate by filtering the full mock list.
  const filteredProperties = useMemo(() => {
    return mockProperties.filter(property => {
      const { city, priceRange, availableFrom } = searchFilters;

      if (city && !property.city.toLowerCase().includes(city.toLowerCase())) {
        return false;
      }
      if (priceRange && (property.price < priceRange[0] || property.price > priceRange[1])) {
        return false;
      }
      if (availableFrom && new Date(property.availableFrom) > new Date(availableFrom)) {
        return false;
      }
      return true;
    });
  }, [searchFilters]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Search Results
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Showing {filteredProperties.length} properties matching your criteria.
          </p>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-2xl">
              <SearchIcon className="mx-auto w-16 h-16 text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No Properties Found</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your search filters to find your perfect student home.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}