import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStats } from '../hooks/useStats';
import { useItems } from '../hooks/useItems';
import { StatCard, Card } from '../components/ui/Card';
import { CardSkeleton, TableRowSkeleton } from '../components/ui/Skeleton';
import { Badge } from '../components/ui/Badge';
import { formatDate, formatNumber } from '../utils/format';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileText, Plus, CheckCircle, XCircle, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';

type SortField = 'status' | 'createdAt' | null;
type SortDirection = 'asc' | 'desc';

export const Dashboard = () => {
  const { stats, loading: statsLoading } = useStats();
  const { data: recentItems, loading: itemsLoading } = useItems({ page: 1, limit: 5 });
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = [...recentItems].sort((a, b) => {
    if (!sortField) return 0;

    const direction = sortDirection === 'asc' ? 1 : -1;

    if (sortField === 'status') {
      return a.status.localeCompare(b.status, undefined, { sensitivity: 'base' }) * direction;
    }

    if (sortField === 'createdAt') {
      return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * direction;
    }

    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 text-secondary-400" />;
    }
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-primary-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-primary-600" />
    );
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="pb-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-secondary-100">
          Dashboard
        </h1>
        <p className="mt-2 text-sm sm:text-base text-secondary-600 dark:text-secondary-400">
          Overview of your items and statistics
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statsLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              title="Total Items"
              value={formatNumber(stats?.total || 0)}
              icon={<FileText className="w-8 h-8" />}
            />
            <StatCard
              title="Created This Week"
              value={formatNumber(stats?.createdThisWeek || 0)}
              icon={<Plus className="w-8 h-8" />}
            />
            <StatCard
              title="Active"
              value={formatNumber(stats?.activeCount || 0)}
              icon={<CheckCircle className="w-8 h-8" />}
            />
            <StatCard
              title="Inactive"
              value={formatNumber(stats?.inactiveCount || 0)}
              icon={<XCircle className="w-8 h-8" />}
            />
          </>
        )}
      </div>

      {stats?.trend && stats.trend.length > 0 && (
        <Card className="p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-4 sm:mb-6">
            Items Created (Last 7 Days)
          </h2>
          <div className="w-full overflow-x-auto">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.trend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-secondary-300 dark:stroke-secondary-700" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: 'currentColor', fontSize: 12 }}
                  className="text-secondary-600 dark:text-secondary-400"
                />
                <YAxis
                  tick={{ fill: 'currentColor', fontSize: 12 }}
                  className="text-secondary-600 dark:text-secondary-400"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--tooltip-bg)',
                    border: '1px solid var(--tooltip-border)',
                    borderRadius: '0.5rem',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: '#2563eb', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-semibold text-secondary-900 dark:text-secondary-100">
              Recent Items
            </h2>
            <Link
              to="/items"
              className="text-sm sm:text-base text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium transition-colors"
            >
              View all →
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
            <thead className="bg-secondary-50 dark:bg-secondary-800/50">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Title
                </th>
                <th
                  className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider cursor-pointer hover:text-secondary-700 dark:hover:text-secondary-200 select-none"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center gap-1">
                    Status
                    <SortIcon field="status" />
                  </div>
                </th>
                <th
                  className="hidden sm:table-cell px-4 sm:px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider cursor-pointer hover:text-secondary-700 dark:hover:text-secondary-200 select-none"
                  onClick={() => handleSort('createdAt')}
                >
                  <div className="flex items-center gap-1">
                    Created
                    <SortIcon field="createdAt" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {itemsLoading ? (
                <>
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                </>
              ) : recentItems.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 sm:px-6 py-8 text-center text-secondary-500 dark:text-secondary-400 text-sm sm:text-base">
                    No items found
                  </td>
                </tr>
              ) : (
                sortedData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-secondary-50 dark:hover:bg-secondary-700/50 transition-colors"
                  >
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <Link
                        to={`/items/${item.id}`}
                        className="text-sm sm:text-base font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 line-clamp-1"
                      >
                        {item.title}
                      </Link>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <Badge status={item.status} />
                    </td>
                    <td className="hidden sm:table-cell px-4 sm:px-6 py-3 sm:py-4 text-sm text-secondary-600 dark:text-secondary-400">
                      {formatDate(item.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
