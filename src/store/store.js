import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./slices/productsSlice";
import catalogViewReducer from "./slices/catalogViewSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    catalogView: catalogViewReducer,
  },
  devTools: import.meta.env.DEV,
});

export default store;