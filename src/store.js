import { configureStore } from '@reduxjs/toolkit'
import productReducer from './utils/productSlice'

export default configureStore({
  reducer: {
    products: productReducer,
  },
})  