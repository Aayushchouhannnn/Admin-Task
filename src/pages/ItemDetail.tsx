import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useItem } from "../hooks/useItem";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ItemForm } from "../components/forms/ItemForm";
import { PageSkeleton } from "../components/ui/Skeleton";
import { formatDateTime } from "../utils/format";
import { AlertTriangle } from "lucide-react";

export const ItemDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { item, loading, updating, error, update } = useItem(id!);

  if (loading) {
    return <PageSkeleton />;
  }

  if (error || !item) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-danger-100 dark:bg-danger-900/20 mb-4">
              <AlertTriangle className="h-6 w-6 text-danger-600" />
            </div>
            <h2 className="text-xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">
              Item Not Found
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-6">
              {error || "The item you are looking for does not exist."}
            </p>
            <Link to="/items" className="btn-primary">
              Back to Items
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const handleSave = async (updates: Partial<typeof item>) => {
    const result = await update(updates);
    if (result.success) {
      toast.success("Item updated successfully!");
      setTimeout(() => {
        navigate("/items");
      }, 1000);
    } else {
      toast.error(result.error || "Failed to update item");
    }
    return result;
  };

  return (
    <div className="space-y-6">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link
              to="/items"
              className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400"
            >
              Items
            </Link>
          </li>
          <li>
            <span className="text-secondary-400 dark:text-secondary-500">
              /
            </span>
          </li>
          <li>
            <span className="text-secondary-900 dark:text-secondary-100 font-medium">
              {item.title}
            </span>
          </li>
        </ol>
      </nav>

      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">
          Item Details
        </h1>
        <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
          View and edit item information
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-4">
              Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  ID
                </label>
                <p className="mt-1 text-sm text-secondary-900 dark:text-secondary-100 font-mono">
                  {item.id}
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  Status
                </label>
                <div className="mt-1">
                  <Badge status={item.status} />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  Created
                </label>
                <p className="mt-1 text-sm text-secondary-900 dark:text-secondary-100">
                  {formatDateTime(item.createdAt)}
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                  Last Updated
                </label>
                <p className="mt-1 text-sm text-secondary-900 dark:text-secondary-100">
                  {formatDateTime(item.updatedAt)}
                </p>
              </div>

              {item.metadata && Object.keys(item.metadata).length > 0 && (
                <div>
                  <label className="text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                    Metadata
                  </label>
                  <div className="mt-2 space-y-2">
                    {item.metadata.category && (
                      <div className="text-sm">
                        <span className="text-secondary-600 dark:text-secondary-400">
                          Category:{" "}
                        </span>
                        <span className="text-secondary-900 dark:text-secondary-100">
                          {item.metadata.category}
                        </span>
                      </div>
                    )}
                    {item.metadata.tags && item.metadata.tags.length > 0 && (
                      <div>
                        <span className="text-sm text-secondary-600 dark:text-secondary-400">
                          Tags:{" "}
                        </span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {item.metadata.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-secondary-100 text-secondary-800 dark:bg-secondary-700 dark:text-secondary-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-6">
              Edit Item
            </h2>
            <ItemForm item={item} onSave={handleSave} isUpdating={updating} />
          </Card>
        </div>
      </div>
    </div>
  );
};
