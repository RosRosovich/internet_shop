import { Outlet } from "react-router-dom";
import { Box, Container } from "@mui/material";

import { AppHeader } from "./AppHeader";
import { AppNavBar } from "./AppNavBar";

export function AppLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <AppHeader />
      <AppNavBar />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, flex: 1 }}>
        <Outlet />
      </Container>
    </Box>
  );
}