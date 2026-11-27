import { createSlice, createSelector } from "@reduxjs/toolkit";

const STORAGE_KEY = "catalogView";
const ALLOWED_VIEWS = ["grid", "list", "categories"];

function readInitialView() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return ALLOWED_VIEWS.includes(saved) ? saved : "grid";
}

const catalogViewSlice = createSlice({
  name: "catalogView",
  initialState: { view: readInitialView() },
  reducers: {
    setCatalogView(state, action) {
      if (!ALLOWED_VIEWS.includes(action.payload)) return;
      state.view = action.payload;
      localStorage.setItem(STORAGE_KEY, action.payload);
    },
  },
});

export const { setCatalogView } = catalogViewSlice.actions;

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
  (view) =>
    ({ grid: "Плитка", list: "Список", categories: "Категории" }[view] ??
      "Неизвестно")
);

export default catalogViewSlice.reducer;