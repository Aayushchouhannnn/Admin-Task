import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return <div className={`card ${className}`}>{children}</div>;
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export const StatCard = ({ title, value, icon, trend }: StatCardProps) => {
  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm sm:text-base font-medium text-secondary-600 dark:text-secondary-400 truncate">
            {title}
          </p>
          <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-secondary-100 tracking-tight">
            {value}
          </p>
          {trend && (
            <p
              className={`mt-2 text-xs sm:text-sm font-medium ${
                trend.isPositive ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'
              }`}
            >
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 text-primary-600 dark:text-primary-400 opacity-80 group-hover:opacity-100 transition-opacity">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
