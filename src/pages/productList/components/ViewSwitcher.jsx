import { ToggleButtonGroup, ToggleButton, Tooltip } from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import CategoryIcon from "@mui/icons-material/Category";

export function ViewSwitcher({ view, onChange }) {
  return (
    <ToggleButtonGroup
      value={view}
      exclusive
      onChange={(_, v) => v && onChange(v)}
      size="small"
      aria-label="Переключатель вида"
    >
      <ToggleButton value="grid" aria-label="Плитка">
        <Tooltip title="Плитка"><GridViewIcon fontSize="small" /></Tooltip>
      </ToggleButton>
      <ToggleButton value="list" aria-label="Список">
        <Tooltip title="Список"><ViewListIcon fontSize="small" /></Tooltip>
      </ToggleButton>
      <ToggleButton value="categories" aria-label="Категории">
        <Tooltip title="Категории"><CategoryIcon fontSize="small" /></Tooltip>
      </ToggleButton>
    </ToggleButtonGroup>
  );
}