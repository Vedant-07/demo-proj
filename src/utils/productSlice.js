import { createSlice } from "@reduxjs/toolkit";

export const productSlice = createSlice({
  name: "products",
  initialState: null,
  reducers: {
    removeProduct: (state, action) => {
      return state.filter((p) => p.id !== action.payload);
    },
    removeAllProducts: (state, action) => {
      return null;
    },
    updateProduct: (state, action) => {
      const index = state.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload };
      }
    },
    addAllProducts: (state, action) => {
      return action.payload;
    },
    addProduct: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const {
  addProduct,
  removeProduct,
  removeAllProducts,
  updateProduct,
  addAllProducts,
} = productSlice.actions;

export default productSlice.reducer;
