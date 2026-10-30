import { createSlice, createSelector } from "@reduxjs/toolkit";
import { CATEGORIES } from "../../shared/constants/categories";
import { 
  fetchProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from "../actions/productActions";

const initialState = {
  items: [],
  status: "idle",
  error: null,
  pendingDeleteId: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setPendingDeleteId(state, action) {
      state.pendingDeleteId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => String(p.id) === String(action.payload.id));
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => String(p.id) !== String(action.payload));
        state.pendingDeleteId = null;
      });
  },
});

export const { setPendingDeleteId } = productsSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectPendingDeleteId = (state) => state.products.pendingDeleteId;
export const selectCategories = () => CATEGORIES;

export const selectProductsByCategory = createSelector(
  [selectProducts, (_, category) => category],
  (items, category) => {
    if (!category) return [];
    return items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
);

export default productsSlice.reducer;