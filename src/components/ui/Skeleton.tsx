export const Skeleton = ({ className = '' }: { className?: string }) => {
  return (
    <div
      className={`animate-pulse bg-secondary-200 dark:bg-secondary-700 rounded ${className}`}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="stat-card">
      <Skeleton className="h-4 w-24 mb-4" />
      <Skeleton className="h-8 w-16" />
    </div>
  );
};

export const TableRowSkeleton = () => {
  return (
    <tr className="border-b border-secondary-200 dark:border-secondary-700">
      <td className="px-6 py-4">
        <Skeleton className="h-4 w-48" />
      </td>
      <td className="px-6 py-4">
        <Skeleton className="h-5 w-16" />
      </td>
      <td className="px-6 py-4">
        <Skeleton className="h-4 w-24" />
      </td>
      <td className="px-6 py-4">
        <Skeleton className="h-8 w-20" />
      </td>
    </tr>
  );
};

export const PageSkeleton = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-secondary-600 dark:text-secondary-400">Loading...</p>
      </div>
    </div>
  );
};
