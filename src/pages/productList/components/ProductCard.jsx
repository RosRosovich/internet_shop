import {
  Card,
  CardActionArea,
  CardContent,
  Box,
  Typography,
  IconButton,
  Stack,
  Tooltip,
  Chip,
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../../shared/utils/format";

export function ProductCard({ product, onEdit, onDelete }) {
  const navigate = useNavigate();

  const handleAction = (e, fn) => {
    e.stopPropagation();
    fn(product.id);
  };

  const initial = product.name?.[0]?.toUpperCase() ?? "?";

  return (
    <Card
      sx={{
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/product/${product.id}`)}
        sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <Box
          sx={{
            height: 130,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: (t) =>
              `linear-gradient(135deg, ${t.palette.primary.light}33, ${t.palette.primary.main}55)`,
            fontSize: 52,
            fontWeight: 800,
            color: "primary.main",
            letterSpacing: "-0.04em",
          }}
        >
          {initial}
        </Box>

        <CardContent sx={{ width: "100%", flex: 1 }}>
          <Typography variant="subtitle1" noWrap title={product.name} fontWeight={600}>
            {product.name}
          </Typography>
          <Typography variant="body1" fontWeight={700} color="primary.main" mt={0.5}>
            {formatPrice(product.price)} BYN
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" mt={1}>
            <Chip
              label={product.category}
              size="small"
              variant="outlined"
              sx={{ maxWidth: "100%" }}
            />
            <Typography variant="caption" color="text.secondary" noWrap>
              {product.stock} шт.
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>

      <Stack direction="row" spacing={0.5} sx={{ position: "absolute", top: 8, right: 8 }}>
        <Tooltip title="Редактировать">
          <IconButton
            size="small"
            onClick={(e) => handleAction(e, onEdit)}
            sx={{
              bgcolor: "background.paper",
              boxShadow: 1,
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить">
          <IconButton
            size="small"
            color="error"
            onClick={(e) => handleAction(e, onDelete)}
            sx={{
              bgcolor: "background.paper",
              boxShadow: 1,
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Card>
  );
}