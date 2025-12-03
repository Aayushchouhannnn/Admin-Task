import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { itemsApi } from '../api/endpoints';
import { setItems } from '../features/items/itemsSlice';
import { Item, PaginationParams, ApiError } from '../types';

export const useItems = (params: PaginationParams = {}) => {
  const dispatch = useDispatch();
  const [data, setData] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(params.page || 1);
  const [limit] = useState(params.limit || 10);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);

      const response = await itemsApi.getItems({
        page,
        limit,
        search: params.search,
        status: params.status,
      });

      const items = response.data.data || [];
      const totalCount = response.data.total || items.length;

      setData(items);
      setTotal(totalCount);
      dispatch(setItems(items));
    } catch (err) {
      const apiError = err as ApiError;
      toast.error(apiError.message || 'Failed to fetch items');
    } finally {
      setLoading(false);
    }
  }, [page, limit, params.search, params.status, dispatch]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const refetch = () => {
    fetchItems();
  };

  const nextPage = () => {
    if (page * limit < total) {
      setPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const goToPage = (newPage: number) => {
    setPage(newPage);
  };

  return {
    data,
    total,
    page,
    limit,
    loading,
    refetch,
    nextPage,
    prevPage,
    goToPage,
    hasNextPage: page * limit < total,
    hasPrevPage: page > 1,
  };
};
