import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Stack, Grid } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { fetchProducts } from "../../store/actions/productActions";
import { selectProductsStatus, selectProductsByCategory } from "../../store/slices/productsSlice";
import { ProductCard } from "../productList/components/ProductCard";
import { EmptyState } from "../../shared/components/EmptyState";
import { AppButton } from "../../shared/components/AppButton";
import { Loader } from "../../shared/components/Loader";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const category = decodeURIComponent(categoryName || "");
  const status = useSelector(selectProductsStatus);
  const products = useSelector((state) => selectProductsByCategory(state, category));

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  if (status === "loading" || status === "idle") return <Loader text="Загружаем товары…" />;

  return (
    <Box>
      <Stack direction="row" sx={{ alignItems: "center" }} spacing={2} mb={3}>
        <AppButton variant="cancel" startIcon={<ArrowBack />} onClick={() => navigate("/")}>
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
                onDelete={() => alert("Удаление товара")} 
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}