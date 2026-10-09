import { AppBar, Toolbar, Typography, IconButton, Badge, Box, Avatar } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link as RouterLink } from "react-router-dom";

export function AppHeader() {
  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={1}
      sx={{ bgcolor: "background.paper", zIndex: (t) => t.zIndex.drawer + 1 }}
    >
      <Toolbar>
        <StorefrontIcon sx={{ mr: 1, color: "primary.main" }} />
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ flexGrow: 1, textDecoration: "none", color: "text.primary" }}
        >
          Internet Shop
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton color="inherit" aria-label="Корзина">
            <Badge badgeContent={0} color="primary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main" }}>U</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}