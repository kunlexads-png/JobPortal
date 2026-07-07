import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="text-center py-20 md:py-32 space-y-6 animate-fade-in" id="not-found-page">
      <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 rounded-full w-16 h-16 flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <div className="space-y-2">
        <h1 className="font-display text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Page Not Found</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
          The directory or page endpoint you are trying to visit does not exist or has been modified.
        </p>
      </div>
      <div>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-indigo-500/10"
        >
          <Home className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
