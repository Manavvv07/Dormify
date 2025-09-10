import { useEffect } from 'react';
import { Hero } from '../components/home/Hero';
import { FeaturedProperties } from '../components/home/FeaturedProperties';
import { TrendingCities } from '../components/home/TrendingCities';
import { useAppStore } from '../store/useAppStore';
import { mockProperties } from '../data/mock';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function Home() {
  // Select state and actions from the store
  const { properties, isLoading, error, setProperties, setLoading, setError } = useAppStore();

  // Simulate fetching data on component mount
  useEffect(() => {
    const fetchProperties = () => {
      setLoading(true);
      setError(null);

      setTimeout(() => {
        try {
          // In a real app, this would be an API call
          setProperties(mockProperties);
          setLoading(false);
        } catch (e) {
          setError('Failed to load properties.');
          setLoading(false);
        }
      }, 1500); // 1.5-second delay to simulate network latency
    };

    fetchProperties();
  }, [setProperties, setLoading, setError]);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <ErrorMessage message={error} />;
    }
    return (
      <>
        <FeaturedProperties properties={properties} />
        <TrendingCities />
      </>
    );
  };

  return (
    <main>
      <Hero />
      <div className="container mx-auto px-4">
        {renderContent()}
      </div>
    </main>
  );
}