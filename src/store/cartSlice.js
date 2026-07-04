import { createSlice } from '@reduxjs/toolkit';

const makeCartKey = (item) =>
  `${item.id}-${item.selectedSize || 'default'}-${item.selectedColor || 'default'}`;

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const incoming = {
        ...action.payload,
        cartKey: makeCartKey(action.payload),
      };
      const existing = state.items.find((item) => item.cartKey === incoming.cartKey);

      if (existing) {
        existing.quantity += incoming.quantity || 1;
        return;
      }

      state.items.push({
        ...incoming,
        quantity: incoming.quantity || 1,
      });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.cartKey !== action.payload);
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((cartItem) => cartItem.cartKey === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((cartItem) => cartItem.cartKey === action.payload);
      if (!item) return;

      if (item.quantity <= 1) {
        state.items = state.items.filter((cartItem) => cartItem.cartKey !== action.payload);
        return;
      }

      item.quantity -= 1;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;
