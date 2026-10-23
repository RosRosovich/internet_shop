import { createSlice, createSelector } from "@reduxjs/toolkit";
import ProductAPI from "../../shared/services/productService";
import { CATEGORIES } from "../../shared/constants/categories";

const initialState = {
  items: ProductAPI.all(),
  status: "idle",
  error: null,
  pendingDeleteId: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export const selectProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectPendingDeleteId = (state) => state.products.pendingDeleteId;

export const selectCategories = () => CATEGORIES;

export const selectProductsByCategory = createSelector(
  [selectProducts, (_, category) => category],
  (items, category) => {
    if (!category) return [];
    return items.filter((p) => p.category === category);
  }
);

export default productsSlice.reducer;