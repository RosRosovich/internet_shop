import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Stack, Grid } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { fetchProducts, deleteProduct } from "../../store/actions/productActions";
import {
  selectProductsLoading,
  selectProductsError,
  selectProductsByCategory,
  selectPendingDeleteId,
  setPendingDeleteId,
} from "../../store/slices/productsSlice";
import { ProductCard } from "../productList/components/ProductCard";
import { ConfirmDialog } from "../../shared/components/ConfirmDialog";
import { EmptyState } from "../../shared/components/EmptyState";
import { AppButton } from "../../shared/components/AppButton";
import { Loader } from "../../shared/components/Loader";
import { ErrorState } from "../../shared/components/ErrorState";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const category = decodeURIComponent(categoryName || "");
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const products = useSelector((state) =>
    selectProductsByCategory(state, category)
  );
  const pendingDeleteId = useSelector(selectPendingDeleteId);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      dispatch(deleteProduct(pendingDeleteId));
    }
  };

  if (error)
    return <ErrorState message={error} onRetry={() => dispatch(fetchProducts())} />;
  if (loading && products.length === 0)
    return <Loader text="Загружаем товары…" />;

  return (
    <Box>
      <Stack direction="row" sx={{ alignItems: "center" }} spacing={2} mb={3}>
        <AppButton
          variant="cancel"
          startIcon={<ArrowBack />}
          onClick={() => navigate("/")}
        >
          Назад в каталог
        </AppButton>
        <Typography variant="h4">Категория: {category}</Typography>
      </Stack>

      {products.length === 0 ? (
        <EmptyState text="В этой категории пока нет товаров" />
      ) : (
        <Grid container spacing={2}>
          {products.map((p) => (
            <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard
                product={p}
                onEdit={(id) => navigate(`/product/${id}/edit`)}
                onDelete={(id) => dispatch(setPendingDeleteId(id))}
              />
            </Grid>
          ))}
        </Grid>
      )}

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