import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import ProductAPI from "../../shared/services/productService";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { useDocumentTitle } from "../../shared/hooks/useDocumentTitle";
import { ProductListHeader } from "./components/ProductListHeader";
import { ProductGrid } from "./components/ProductGrid";
import { ProductTable } from "./components/ProductTable";
import { useCatalogView } from "./hooks/useCatalogView";

export default function ProductListPage() {
  const [products, setProducts] = useState(() => ProductAPI.all());
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [view, setView] = useCatalogView();
  const navigate = useNavigate();

  useDocumentTitle(`Каталог товаров (${products.length})`);

  useEffect(() => {
    const refresh = () => setProducts([...ProductAPI.all()]);
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      ProductAPI.delete(pendingDeleteId);
      setProducts([...ProductAPI.all()]);
    }
    setPendingDeleteId(null);
  };

  return (
    <Box>
      <ProductListHeader
        count={products.length}
        view={view}
        onViewChange={setView}
      />

      {view === "grid" ? (
        <ProductGrid
          products={products}
          onEdit={(id) => navigate(`/product/${id}/edit`)}
          onDelete={setPendingDeleteId}
        />
      ) : (
        <ProductTable
          products={products}
          onEdit={(id) => navigate(`/product/${id}/edit`)}
          onDelete={setPendingDeleteId}
        />
      )}

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Подтвердите действие"
        message="Удалить товар?"
        confirmText="Удалить"
        cancelText="Отмена"
        confirmVariant="delete"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </Box>
  );
}