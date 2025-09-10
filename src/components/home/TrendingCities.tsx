import { motion } from 'framer-motion';
import { TrendingUp, Users } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function TrendingCities() {
  const cities = useAppStore((state) => state.trendingCities);

  return (
    <section className="py-20 bg-white dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
          >
            Trending Cities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Popular destinations where students love to live and study
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {cities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative bg-white dark:bg-slate-700 rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
            >
              <div className="relative h-40 sm:h-48">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {city.trending && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Trending
                  </div>
                )}

                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg sm:text-xl font-bold">{city.name}</h3>
                  <p className="text-xs sm:text-sm opacity-90">{city.state}</p>
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-xs sm:text-sm">{city.studentCount.toLocaleString('en-IN')} students</span>
                  </div>
                  <div className="text-right">
                    <div className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                      ₹{city.avgRent.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">avg/month</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}