import { useState, useEffect } from "react";

const STORAGE_KEY = "catalogView";

export function useCatalogView() {
  const [view, setView] = useState(
    () => localStorage.getItem(STORAGE_KEY) || "grid"
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, view);
  }, [view]);

  return [view, setView];
}