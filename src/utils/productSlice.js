import { createSlice } from '@reduxjs/toolkit'

export const productSlice = createSlice({
  name: 'products',
  initialState: null,
  reducers: {
    removeProduct: (state, action) => {
      console.log('remove product')
      state = action.payload
    },
    updateProduct: (state, action) => {
      state = action.payload
    },
    addAllProducts: (state, action) => {
      return action.payload
    },
    addProduct: (state, action) => {
      state = action.payload
    },
  },
})

export const { addProduct,removeProduct,updateProduct, addAllProducts } = productSlice.actions

export default productSlice.reducer