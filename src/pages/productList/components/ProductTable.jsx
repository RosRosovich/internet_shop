import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { formatPrice } from "../../../shared/utils/format";
import { EmptyState } from "../../../shared/components/EmptyState";

export function ProductTable({ products, onDelete, onEdit }) {
  if (products.length === 0) return <EmptyState text="Товаров нет" />;

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Название</TableCell>
            <TableCell align="right">Цена, BYN</TableCell>
            <TableCell>Категория</TableCell>
            <TableCell align="right">Остаток</TableCell>
            <TableCell align="right">Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow
              key={p.id}
              hover
              onDoubleClick={() => onEdit(p.id)}
              sx={{
                cursor: "pointer",
                "&:nth-of-type(odd)": { bgcolor: "action.hover" },
              }}
            >
              <TableCell>{p.id}</TableCell>
              <TableCell>
                <Link component={RouterLink} to={`/product/${p.id}`} underline="hover">
                  {p.name}
                </Link>
              </TableCell>
              <TableCell align="right">{formatPrice(p.price)}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell align="right">{p.stock}</TableCell>
              <TableCell align="right">
                <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                  <Tooltip title="Редактировать">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(p.id);
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Удалить">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(p.id);
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}