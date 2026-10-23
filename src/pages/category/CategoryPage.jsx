import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Stack, Grid } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ProductAPI from "../../shared/services/productService";
import { ProductCard } from "../productList/components/ProductCard";
import { EmptyState } from "../../shared/components/EmptyState";
import { AppButton } from "../../shared/components/AppButton";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const category = decodeURIComponent(categoryName || "");

  const [products, setProducts] = useState(() => 
    ProductAPI.all().filter((p) => p.category === category)
  );

  useEffect(() => {
    const refresh = () => {
      setProducts(ProductAPI.all().filter((p) => p.category === category));
    };
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [category]);

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <AppButton 
          variant="cancel" 
          startIcon={<ArrowBackIcon />} 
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
                onDelete={() => alert("Удаление товара")} 
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}