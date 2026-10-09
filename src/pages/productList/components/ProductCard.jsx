import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../../shared/utils/format";

export function ProductCard({ product, onEdit, onDelete }) {
  const navigate = useNavigate();

  const stop = (e, fn) => {
    e.stopPropagation();
    fn(product.id);
  };

  return (
    <Card
      sx={{
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 4,
        },
      }}
    >
      <CardActionArea
        onClick={() => navigate(`/product/${product.id}`)}
        sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <CardMedia
          sx={{
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "action.hover",
            fontSize: 42,
            fontWeight: 600,
            color: "primary.main",
          }}
        >
          {product.name?.[0] ?? "?"}
        </CardMedia>

        <CardContent sx={{ width: "100%" }}>
          <Typography variant="subtitle1" noWrap title={product.name}>
            {product.name}
          </Typography>
          <Typography variant="body1" fontWeight={600} color="text.primary">
            {formatPrice(product.price)} BYN
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {product.category} · {product.stock} шт.
          </Typography>
        </CardContent>
      </CardActionArea>

      <Stack
        direction="row"
        spacing={0.5}
        sx={{ position: "absolute", top: 8, right: 8 }}
      >
        <Tooltip title="Редактировать">
          <IconButton
            size="small"
            onClick={(e) => stop(e, onEdit)}
            sx={{ bgcolor: "background.paper", "&:hover": { bgcolor: "action.hover" } }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить">
          <IconButton
            size="small"
            color="error"
            onClick={(e) => stop(e, onDelete)}
            sx={{ bgcolor: "background.paper", "&:hover": { bgcolor: "action.hover" } }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Card>
  );
}