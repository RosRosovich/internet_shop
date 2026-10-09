import { Button } from "@mui/material";

const VARIANT_MAP = {
  primary: { variant: "contained", color: "primary" },
  cancel: { variant: "outlined", color: "inherit" },
  delete: { variant: "outlined", color: "error" },
  default: { variant: "text", color: "inherit" },
};

export function AppButton({ variant = "default", sx, ...props }) {
  const mui = VARIANT_MAP[variant] ?? VARIANT_MAP.default;
  return <Button {...mui} {...props} sx={{ textTransform: "none", ...sx }} />;
}