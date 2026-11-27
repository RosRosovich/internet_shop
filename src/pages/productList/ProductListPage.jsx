import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../../store/actions/productActions";
import {
  selectProducts,
  selectProductsLoading,
  selectProductsError,
  selectPendingDeleteId,
  setPendingDeleteId,
} from "../../store/slices/productsSlice";
import {
  selectCatalogView,
  setCatalogView,
} from "../../store/slices/catalogViewSlice";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { Loader } from "../../shared/components/Loader";
import { ErrorState } from "../../shared/components/ErrorState";
import { useDocumentTitle } from "../../shared/hooks/useDocumentTitle";
import { ProductListHeader } from "./components/ProductListHeader";
import { ProductGrid } from "./components/ProductGrid";
import { ProductTable } from "./components/ProductTable";
import { ProductCategoriesView } from "./components/ProductCategoriesView";

export default function ProductListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const pendingDeleteId = useSelector(selectPendingDeleteId);
  const view = useSelector(selectCatalogView);

  useDocumentTitle(`Каталог товаров (${products.length})`);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      dispatch(deleteProduct(pendingDeleteId));
    }
  };

  const commonProps = {
    products,
    onEdit: (id) => navigate(`/product/${id}/edit`),
    onDelete: (id) => dispatch(setPendingDeleteId(id)),
  };

  if (error) {
    return <ErrorState message={error} onRetry={() => dispatch(fetchProducts())} />;
  }

  if (loading && products.length === 0) {
    return <Loader text="Загружаем каталог…" />;
  }

  return (
    <Box>
      <ProductListHeader
        count={products.length}
        view={view}
        onViewChange={(v) => dispatch(setCatalogView(v))}
      />

      {view === "grid" && <ProductGrid {...commonProps} />}
      {view === "list" && <ProductTable {...commonProps} />}
      {view === "categories" && <ProductCategoriesView />}

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Подтвердите действие"
        message="Удалить товар?"
        confirmText="Удалить"
        cancelText="Отмена"
        confirmVariant="delete"
        onConfirm={confirmDelete}
        onCancel={() => dispatch(setPendingDeleteId(null))}
      />
    </Box>
  );
}