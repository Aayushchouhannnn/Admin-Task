import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useItems } from "../hooks/useItems";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Pagination } from "../components/ui/Pagination";
import { TableRowSkeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { formatDate } from "../utils/format";
import {
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  Search,
  ChevronDown as ChevronDownIcon,
  FileText,
} from "lucide-react";

type SortField = "status" | "createdAt" | null;
type SortDirection = "asc" | "desc";

export const Items = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const { data, total, page, limit, loading, goToPage } = useItems({
    page: 1,
    limit: 10,
    search: debouncedSearch,
    status,
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    goToPage(1);
  }, [debouncedSearch, status]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortField) return 0;

    const direction = sortDirection === "asc" ? 1 : -1;

    if (sortField === "status") {
      return a.status.localeCompare(b.status) * direction;
    }

    if (sortField === "createdAt") {
      return (
        (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) *
        direction
      );
    }

    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 text-secondary-400" />;
    }
    return sortDirection === "asc" ? (
      <ChevronUp className="w-4 h-4 text-primary-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-primary-600" />
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">
            Items
          </h1>
          <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
            Manage and view all items
          </p>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 md:w-[70%]">
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Search
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-secondary-400" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search items..."
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="flex-shrink-0 md:w-[30%]">
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Status
            </label>
            <div className="relative">
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "all" | "active" | "inactive")
                }
                className="input-field appearance-none pr-10"
              >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <ChevronDownIcon className="h-5 w-5 text-secondary-400" />
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
            <thead className="bg-secondary-50 dark:bg-secondary-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Title
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider cursor-pointer hover:text-secondary-700 dark:hover:text-secondary-200 select-none"
                  onClick={() => handleSort("status")}
                >
                  <div className="flex items-center gap-1">
                    Status
                    <SortIcon field="status" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider cursor-pointer hover:text-secondary-700 dark:hover:text-secondary-200 select-none"
                  onClick={() => handleSort("createdAt")}
                >
                  <div className="flex items-center gap-1">
                    Created
                    <SortIcon field="createdAt" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {loading ? (
                <>
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                  <TableRowSkeleton />
                </>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <EmptyState
                      title="No items found"
                      description={
                        search || status !== "all"
                          ? "Try adjusting your search or filters"
                          : "Get started by creating your first item"
                      }
                      icon={
                        <FileText className="h-[50px] w-[50px] text-secondary-400" />
                      }
                    />
                  </td>
                </tr>
              ) : (
                sortedData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-secondary-50 dark:hover:bg-secondary-700/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/items/${item.id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-secondary-900 dark:text-secondary-100">
                        {item.title}
                      </div>
                      <div className="text-sm text-secondary-500 dark:text-secondary-400 truncate max-w-md">
                        {item.description}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge status={item.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-secondary-600 dark:text-secondary-400">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Link
                        to={`/items/${item.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium"
                      >
                        View / Edit
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && data.length > 0 && (
          <Pagination
            currentPage={page}
            totalItems={total}
            itemsPerPage={limit}
            onPageChange={goToPage}
          />
        )}
      </Card>
    </div>
  );
};
