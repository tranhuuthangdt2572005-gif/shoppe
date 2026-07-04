import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const favoritePayload = (product) => ({
  id: product.id,
  title: product.title,
  price: product.price,
  image: product.image,
  category: product.category,
  rating: product.rating,
});

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const product = favoritePayload(action.payload);
      const exists = state.items.some((item) => item.id === product.id);

      if (exists) {
        state.items = state.items.filter((item) => item.id !== product.id);
        return;
      }

      state.items.unshift(product);
    },
    removeFavorite: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export const selectFavoriteItems = (state) => state.favorites.items;
export const selectFavoriteCount = (state) => state.favorites.items.length;
export const selectIsFavorite = (productId) => (state) =>
  state.favorites.items.some((item) => item.id === productId);

export default favoritesSlice.reducer;
