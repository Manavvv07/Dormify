import React from 'react';
import { motion } from 'framer-motion';

export function Community() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Student community features coming soon...
          </p>
        </motion.div>
      </div>
    </div>
  );
}