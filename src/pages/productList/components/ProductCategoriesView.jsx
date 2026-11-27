import { Grid, Card, CardActionArea, Typography, Box } from "@mui/material";
import { FolderOpen as FolderOpenIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectCategories,
  selectProducts,
} from "../../../store/slices/productsSlice";

export function ProductCategoriesView() {
  const navigate = useNavigate();
  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);

  return (
    <Grid container spacing={2}>
      {categories.map((cat) => {
        const count = products.filter((p) => p.category === cat).length;
        const isEmpty = count === 0;

        return (
          <Grid item key={cat} xs={12} sm={6} md={4} lg={3}>
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                transition: "0.2s",
                "&:hover": { boxShadow: 4, borderColor: "primary.main" },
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
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1.5,
                    bgcolor: "action.hover",
                  }}
                >
                  <FolderOpenIcon
                    color="primary"
                    sx={{ fontSize: 34, opacity: isEmpty ? 0.3 : 1 }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  lineHeight={1.2}
                  mb={0.5}
                  color={isEmpty ? "text.secondary" : "text.primary"}
                >
                  {cat}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {isEmpty ? "Нет товаров" : `Товаров: ${count}`}
                </Typography>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}