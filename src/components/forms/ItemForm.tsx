import { useState, FormEvent } from "react";
import { Item } from "../../types";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

interface ItemFormProps {
  item: Item;
  onSave: (
    updates: Partial<Item>
  ) => Promise<{ success: boolean; error?: string }>;
  isUpdating: boolean;
}

export const ItemForm = ({ item, onSave, isUpdating }: ItemFormProps) => {
  const [formData, setFormData] = useState({
    title: item.title,
    description: item.description,
    status: item.status,
  });

  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.title.trim()) {
      setFormError("Title is required");
      return;
    }

    const result = await onSave(formData);
    if (!result.success) {
      setFormError(result.error || "Failed to save");
    }
  };

  const hasChanges =
    formData.title !== item.title ||
    formData.description !== item.description ||
    formData.status !== item.status;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />

      <div>
        <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
          Status
        </label>
        <div className="relative">
          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value as "active" | "inactive",
              })
            }
            className="input-field appearance-none pr-10"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              className="h-5 w-5 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          rows={6}
          className="input-field resize-none"
        />
      </div>

      {formError && (
        <div className="p-3 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg">
          <p className="text-sm text-danger-600 dark:text-danger-400">
            {formError}
          </p>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        isLoading={isUpdating}
        disabled={!hasChanges || isUpdating}
        className="w-full"
      >
        Save Changes
      </Button>
    </form>
  );
};
