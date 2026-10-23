import { Stack, Typography, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { AppButton } from "../../../shared/components/AppButton";
import { ViewSwitcher } from "./ViewSwitcher";

export function ProductListHeader({ count, view, onViewChange }) {
  const navigate = useNavigate();

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", sm: "center" }}
      spacing={2}
      mb={3}
    >
      <Box>
        <Typography variant="h4">Каталог товаров</Typography>
        <Typography variant="body2" color="text.secondary">
          Всего: {count}
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} alignItems="center">
        <ViewSwitcher view={view} onChange={onViewChange} />
        
        <AppButton
          variant="primary"
          startIcon={<AddIcon />}
          onClick={() => navigate("/new")}
        >
          Добавить товар
        </AppButton>
      </Stack>
    </Stack>
  );
}