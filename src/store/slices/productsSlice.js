import { createSlice } from "@reduxjs/toolkit";
import ProductAPI from "../../shared/services/productService";

const initialState = {
  items: ProductAPI.all(),
  status: "idle",
  error: null,
  pendingDeleteId: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
  },
});

// селекторы
export const selectProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectPendingDeleteId = (state) => state.products.pendingDeleteId;
export const selectProductsCount = (state) => state.products.items.length;

export const {} = productsSlice.actions;

export default productsSlice.reducer;