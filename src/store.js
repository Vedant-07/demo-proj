import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./utils/productSlice";
import userReducer from "./utils/userSlice";

export default configureStore({
  reducer: {
    products: productReducer,
    user: userReducer,
  },
});
