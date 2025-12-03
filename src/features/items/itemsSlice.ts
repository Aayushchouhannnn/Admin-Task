import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Item } from '../../types';

interface ItemsState {
  cache: Record<string, Item>;
  lastFetch: number | null;
}

const initialState: ItemsState = {
  cache: {},
  lastFetch: null,
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<Item[]>) => {
      action.payload.forEach((item) => {
        state.cache[item.id] = item;
      });
      state.lastFetch = Date.now();
    },
    setItem: (state, action: PayloadAction<Item>) => {
      state.cache[action.payload.id] = action.payload;
    },
    updateItem: (state, action: PayloadAction<Item>) => {
      if (state.cache[action.payload.id]) {
        state.cache[action.payload.id] = action.payload;
      }
    },
    clearCache: (state) => {
      state.cache = {};
      state.lastFetch = null;
    },
  },
});

export const { setItems, setItem, updateItem, clearCache } = itemsSlice.actions;
export default itemsSlice.reducer;
