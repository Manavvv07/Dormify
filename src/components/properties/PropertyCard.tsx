import { motion } from 'framer-motion';
import { Star, MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Property } from '../../types';
import { Button } from '../ui/Button';

interface PropertyCardProps {
  property: Property;
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden group"
    >
      <div className="relative">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
          <Heart className="w-5 h-5" />
        </button>
        {property.featured && (
          <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-medium">
            Featured
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
            {property.title}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500 flex-shrink-0 ml-2">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">
              {property.rating}
            </span>
          </div>
        </div>

        <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-xs sm:text-sm">{property.city}, {property.state}</span>
        </div>

        <div className="flex items-center justify-between mb-4 text-gray-600 dark:text-gray-400">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              <span className="text-xs sm:text-sm">{property.bedrooms}</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              <span className="text-xs sm:text-sm">{property.bathrooms}</span>
            </div>
            <div className="flex items-center">
              <Square className="w-4 h-4 mr-1" />
              <span className="text-xs sm:text-sm">{property.squareFeet}ft²</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              ₹{property.price.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">/month</span>
          </div>
          <Link to={`/property/${property.id}`}>
            <Button size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}