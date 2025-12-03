import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 dark:bg-secondary-900 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400">404</h1>
        <h2 className="mt-4 text-3xl font-bold text-secondary-900 dark:text-secondary-100">
          Page Not Found
        </h2>
        <p className="mt-2 text-secondary-600 dark:text-secondary-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/dashboard" className="btn-primary mt-8 inline-block">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};
