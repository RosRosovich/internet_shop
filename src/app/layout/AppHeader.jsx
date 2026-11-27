import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Avatar,
  Tooltip,
  useTheme,
} from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Link as RouterLink } from "react-router-dom";
import { useThemeMode } from "../../shared/context/ThemeModeContext";

export function AppHeader() {
  const { mode, toggleMode } = useThemeMode();
  const theme = useTheme();
  const isDark = mode === "dark";

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        bgcolor: "transparent", // фон задаётся в theme.MuiAppBar (blur)
        borderBottom: 1,
        borderColor: "divider",
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <StorefrontIcon sx={{ color: "primary.main" }} />
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: "none",
            color: "text.primary",
            letterSpacing: "-0.02em",
          }}
        >
          Internet Shop
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title={isDark ? "Светлая тема" : "Тёмная тема"}>
            <IconButton
              onClick={toggleMode}
              aria-label="Переключить тему"
              sx={{
                transition: "transform 300ms ease",
                "&:hover": { transform: "rotate(20deg)" },
              }}
            >
              {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Корзина">
            <IconButton color="inherit" aria-label="Корзина">
              <Badge badgeContent={0} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "primary.main",
              color: theme.palette.getContrastText(theme.palette.primary.main),
              fontWeight: 700,
            }}
          >
            U
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}