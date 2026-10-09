import { Grid } from "@mui/material";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "../../../shared/components/EmptyState";

export function ProductGrid({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return <EmptyState text="Товаров нет" />;
  }

  return (
    <Grid container spacing={2}>
      {products.map((p) => (
        <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
          <ProductCard product={p} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  );
}