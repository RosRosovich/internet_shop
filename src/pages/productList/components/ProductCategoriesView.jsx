import { Grid, Card, CardActionArea, Typography } from "@mui/material";
import { FolderOpen as FolderOpenIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCategories, selectProducts } from "../../../store/slices/productsSlice";

export function ProductCategoriesView() {
  const navigate = useNavigate();
  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);

  return (
    <Grid container spacing={2}>
      {categories.map((cat) => {
        const count = products.filter((p) => p.category === cat).length;
        return (
          <Grid item key={cat} xs={12} sm={6} md={4} lg={3}>
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                transition: "0.2s",
                "&:hover": { boxShadow: 3, borderColor: "primary.main" },
              }}
            >
              <CardActionArea
                onClick={() => navigate(`/category/${encodeURIComponent(cat)}`)}
                sx={{
                  height: "100%",
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <FolderOpenIcon
                  color="primary"
                  sx={{ fontSize: 48, mb: 1, opacity: count === 0 ? 0.3 : 1 }}
                />
                <Typography
                  variant="h6"
                  lineHeight={1.2}
                  mb={0.5}
                  color={count === 0 ? "text.secondary" : "text.primary"}
                >
                  {cat}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {count === 0 ? "Нет товаров" : `Товаров: ${count}`}
                </Typography>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}