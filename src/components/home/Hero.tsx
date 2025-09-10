import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/useAppStore';

export function Hero() {
  const navigate = useNavigate();
  const updateSearchFilters = useAppStore((state) => state.updateSearchFilters);

  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [budget, setBudget] = useState('');
  const [error, setError] = useState('');

  const handleSearch = () => {
    if (!location) {
      setError('Please enter a location to search.');
      return;
    }
    setError('');

    // Update the global search filters
    const priceRange = budget.split('-').map(p => parseInt(p.replace(/[^0-9]/g, ''), 10));
    updateSearchFilters({
      city: location,
      availableFrom: date,
      ...(budget && { priceRange: [priceRange[0], priceRange[1] || 100000] }),
    });

    // Navigate to the search results page
    navigate('/search');
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-students-walking-on-university-campus-4614-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Find Your Perfect
          <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Student Accommodation
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 text-gray-200 px-4"
        >
          Discover premium student accommodations across India's top educational cities
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Delhi, Mumbai, Bangalore..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            >
              <option value="">Budget Range</option>
              <option value="5000-15000">₹5,000 - ₹15,000</option>
              <option value="15000-25000">₹15,000 - ₹25,000</option>
              <option value="25000-40000">₹25,000 - ₹40,000</option>
              <option value="40000">₹40,000+</option>
            </select>

            <Button size="lg" className="w-full sm:col-span-2 lg:col-span-1" onClick={handleSearch}>
              <Search className="w-5 h-5 mr-2" />
              Search
            </Button>
          </div>
        </motion.div>
        
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center text-red-300 bg-red-900/30 rounded-lg p-2 text-sm mb-8"
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            {error}
          </motion.div>
        )}

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 text-center px-4"
        >
          <div>
            <div className="text-2xl sm:text-3xl font-bold mb-2">25,000+</div>
            <div className="text-gray-300 text-sm sm:text-base">Properties</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold mb-2">200+</div>
            <div className="text-gray-300 text-sm sm:text-base">Universities</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold mb-2">1,00,000+</div>
            <div className="text-gray-300 text-xs sm:text-base">Happy Students</div>
          </div>
        </motion.div>
      </div>
      {/* ... (Scroll Indicator remains the same) ... */}
    </section>
  );
}