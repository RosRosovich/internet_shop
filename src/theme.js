import { createTheme } from "@mui/material/styles";

const sharedTypography = {
  fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  h4: { fontWeight: 700, letterSpacing: "-0.02em" },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
  button: { textTransform: "none", fontWeight: 600 },
};

const sharedComponents = {
  MuiButton: {
    styleOverrides: {
      root: { textTransform: "none", fontWeight: 600, borderRadius: 10 },
    },
  },
  MuiTab: {
    styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
  },
  MuiCard: {
    styleOverrides: { root: { borderRadius: 14 } },
  },
  MuiTextField: {
    defaultProps: { size: "small" },
  },
  MuiCssBaseline: {
    styleOverrides: `
      *, *::before, *::after {
        transition:
          background-color 350ms ease,
          color 350ms ease,
          border-color 350ms ease,
          box-shadow 350ms ease;
      }
      body { min-height: 100vh; }
    `,
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#7c3aed", light: "#a78bfa", dark: "#5b21b6" },
    secondary: { main: "#06b6d4" },
    background: { default: "#f7f7fb", paper: "#ffffff" },
    text: { primary: "#1a1a2e", secondary: "#6b7280" },
    divider: "rgba(0,0,0,0.08)",
  },
  shape: { borderRadius: 12 },
  typography: sharedTypography,
  components: {
    ...sharedComponents,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(255,255,255,0.75)",
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#a78bfa", light: "#c4b5fd", dark: "#7c3aed" },
    secondary: { main: "#22d3ee" },
    background: { default: "#0f0f17", paper: "#1a1a24" },
    text: { primary: "#f1f1f6", secondary: "#9ca3af" },
    divider: "rgba(255,255,255,0.08)",
  },
  shape: { borderRadius: 12 },
  typography: sharedTypography,
  components: {
    ...sharedComponents,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(15,15,23,0.75)",
        },
      },
    },
  },
});