import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { itemsApi } from '../api/endpoints';
import { setItem, updateItem as updateItemAction } from '../features/items/itemsSlice';
import { RootState } from '../app/store';
import { Item, ApiError } from '../types';

export const useItem = (id: string) => {
  const dispatch = useDispatch();
  const cachedItem = useSelector((state: RootState) => state.items.cache[id]);

  const [item, setItemState] = useState<Item | null>(cachedItem || null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItem = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await itemsApi.getItem(id);
      const fetchedItem = response.data;

      setItemState(fetchedItem);
      dispatch(setItem(fetchedItem));
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to fetch item');
    } finally {
      setLoading(false);
    }
  }, [id, dispatch]);

  useEffect(() => {
    fetchItem();
  }, [fetchItem]);

  const update = async (updates: Partial<Item>) => {
    try {
      setUpdating(true);
      setError(null);

      const response = await itemsApi.updateItem(id, updates);
      const updatedItem = response.data;

      setItemState(updatedItem);
      dispatch(updateItemAction(updatedItem));

      return { success: true, data: updatedItem };
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to update item');
      return { success: false, error: apiError.message };
    } finally {
      setUpdating(false);
    }
  };

  const refetch = () => {
    fetchItem();
  };

  return {
    item,
    loading,
    updating,
    error,
    update,
    refetch,
  };
};
