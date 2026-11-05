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
  loading: false,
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
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex((p) => String(p.id) === String(action.payload.id));
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((p) => String(p.id) !== String(action.payload));
        state.pendingDeleteId = null;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setPendingDeleteId } = productsSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.loading;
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