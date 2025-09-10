import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sign Up</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Sign-up functionality coming soon...
        </p>
        <Link to="/login" className="text-blue-600 dark:text-sky-400 hover:underline">
          Go to Login
        </Link>
      </motion.div>
    </div>
  );
}