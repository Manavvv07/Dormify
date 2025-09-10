import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { PropertyCard } from '../components/properties/PropertyCard';
import { Button } from '../components/ui/Button';

export function Dashboard() {
  const { user, savedProperties } = useAppStore();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Please log in</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            You need to be logged in to view your dashboard.
          </p>
          <Link to="/login">
            <Button size="lg">Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4 mb-10">
            <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user.name}!</h1>
              <p className="text-gray-600 dark:text-gray-400">Here's your personalized dashboard.</p>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Your Saved Properties</h2>
            {savedProperties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {savedProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No saved properties yet.</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 mb-6">Start searching to find and save your favorite student homes.</p>
                <Link to="/search">
                  <Button variant="outline">Find Properties</Button>
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}