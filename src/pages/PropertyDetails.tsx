import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockProperties } from '../data/mock'; // Using mock data for lookup
import { ArrowLeft, Star, Bed, Bath, Square, Wifi, Wind, Utensils, WashingMachine, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';

// A simple map placeholder
const amenityIcons: { [key: string]: React.ElementType } = {
  WiFi: Wifi,
  AC: Wind,
  Meals: Utensils,
  Laundry: WashingMachine,
  Security: ShieldCheck,
};

export function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  
  // In a real app, you might fetch this data. Here, we find it in our mock list.
  const property = mockProperties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Property not found</h1>
          <Link to="/search">
            <Button>Back to Search</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-12"
    >
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/search" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to search results
        </Link>
        
        {/* Title and Header Info */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{property.title}</h1>
          <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
              <span>{property.rating}</span>
            </div>
            <span>{property.address}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <motion.img 
            src={property.images[0]} 
            alt={property.title}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
            layoutId={`property-image-${property.id}`}
          />
          {/* Add more images if available */}
        </div>

        {/* Property Details & Booking */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {/* Description */}
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">About this property</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">{property.description}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-y dark:border-gray-700 py-6 mb-8">
              <div className="flex flex-col items-center">
                <Bed className="w-8 h-8 mb-2 text-blue-600 dark:text-sky-400"/>
                <span className="font-semibold">{property.bedrooms} Bedroom</span>
              </div>
              <div className="flex flex-col items-center">
                <Bath className="w-8 h-8 mb-2 text-blue-600 dark:text-sky-400"/>
                <span className="font-semibold">{property.bathrooms} Bathroom</span>
              </div>
              <div className="flex flex-col items-center">
                <Square className="w-8 h-8 mb-2 text-blue-600 dark:text-sky-400"/>
                <span className="font-semibold">{property.squareFeet} sqft</span>
              </div>
               <div className="flex flex-col items-center">
                <ShieldCheck className="w-8 h-8 mb-2 text-blue-600 dark:text-sky-400"/>
                <span className="font-semibold">Verified</span>
              </div>
            </div>

            {/* Amenities */}
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Amenities</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {property.amenities.map(amenity => {
                const Icon = amenityIcons[amenity] || Star;
                return (
                  <li key={amenity} className="flex items-center text-gray-700 dark:text-gray-300">
                    <Icon className="w-5 h-5 mr-3 text-green-500" />
                    {amenity}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl">
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">₹{property.price.toLocaleString('en-IN')}</span>
                <span className="text-gray-600 dark:text-gray-400">/month</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">All bills included. No hidden fees.</p>
              <Button size="lg" className="w-full">Book Now</Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}