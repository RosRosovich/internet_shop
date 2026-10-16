import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "catalogView";

const initialState = {
  view: localStorage.getItem(STORAGE_KEY) || "grid",
};

const catalogViewSlice = createSlice({
  name: "catalogView",
  initialState,
  reducers: {},
});

export const selectCatalogView = (state) => state.catalogView.view;
export const selectIsGridView = (state) => state.catalogView.view === "grid";
export const selectIsListView = (state) => state.catalogView.view === "list";

export default catalogViewSlice.reducer;