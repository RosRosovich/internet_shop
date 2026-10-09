import { Box, Typography } from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";

export function EmptyState({ text = "Ничего нет", icon: Icon = InboxIcon }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 8,
        color: "text.secondary",
        gap: 1,
      }}
    >
      <Icon sx={{ fontSize: 48, opacity: 0.5 }} />
      <Typography variant="body1">{text}</Typography>
    </Box>
  );
}