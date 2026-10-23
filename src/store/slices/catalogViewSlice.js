import { createSlice, createSelector } from "@reduxjs/toolkit";

const STORAGE_KEY = "catalogView";

const initialState = {
  view: localStorage.getItem(STORAGE_KEY) || "grid", // "grid" | "list" | "categories"
};

const catalogViewSlice = createSlice({
  name: "catalogView",
  initialState,
  reducers: {}, 
});

export const selectCatalogView = (state) => state.catalogView.view;

export const selectIsGridView = createSelector(
  [selectCatalogView],
  (view) => view === "grid"
);

export const selectIsListView = createSelector(
  [selectCatalogView],
  (view) => view === "list"
);

export const selectIsCategoriesView = createSelector(
  [selectCatalogView],
  (view) => view === "categories"
);

export const selectCatalogViewLabel = createSelector(
  [selectCatalogView],
  (view) => {
    const labels = { grid: "Плитка", list: "Список", categories: "Категории" };
    return labels[view] ?? "Неизвестно";
  }
);

export default catalogViewSlice.reducer;