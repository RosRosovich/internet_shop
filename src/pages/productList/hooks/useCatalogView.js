import { useState, useEffect } from "react";

const STORAGE_KEY = "catalogView";
const ALLOWED_VIEWS = ["grid", "list", "categories"];

export function useCatalogView() {
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return ALLOWED_VIEWS.includes(saved) ? saved : "grid";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, view);
  }, [view]);

  return [view, setView];
}