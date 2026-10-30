import { ToggleButtonGroup, ToggleButton, Tooltip } from "@mui/material";
import { GridView as GridViewIcon, ViewList as ViewListIcon, Category as CategoryIcon } from "@mui/icons-material";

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