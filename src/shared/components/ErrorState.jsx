import { Box, Typography, Button } from "@mui/material";

export function ErrorState({ message, onRetry }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 10, gap: 2, textAlign: "center" }}>
      <Typography variant="h1" color="error" sx={{ fontSize: 64, lineHeight: 1 }}>
        ⚠️
      </Typography>
      <Typography variant="h5">Что-то пошло не так</Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 400 }}>
        {message || "Не удалось загрузить данные с сервера."}
      </Typography>
      {onRetry && (
        <Button variant="contained" onClick={onRetry} sx={{ mt: 2 }}>
          Попробовать снова
        </Button>
      )}
    </Box>
  );
}