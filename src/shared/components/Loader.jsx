import { Box, CircularProgress, Typography } from "@mui/material";

export function Loader({ text = "Загрузка данных…" }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 10, gap: 2 }}>
      <CircularProgress />
      <Typography color="text.secondary">{text}</Typography>
    </Box>
  );
}