import { Box, CircularProgress, Typography } from "@mui/material";

export function Loader({ text = "Загрузка…", fullHeight = false }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: fullHeight ? 0 : 6,
        minHeight: fullHeight ? "60vh" : "auto",
        color: "text.secondary",
      }}
    >
      <CircularProgress size={40} thickness={4} />
      {text && <Typography variant="body2">{text}</Typography>}
    </Box>
  );
}