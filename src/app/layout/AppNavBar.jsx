import { useState, useEffect } from "react";
import { Tabs, Tab, Paper } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const TABS = [
  { label: "Каталог", value: "/" },
  { label: "Добавить товар", value: "/new" },
];

export function AppNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const resolveCurrent = (path) => {
    if (path === "/new") return "/new";
    if (path.startsWith("/product")) return "/";
    return "/";
  };

  const [current, setCurrent] = useState(() => resolveCurrent(location.pathname));

  useEffect(() => {
    setCurrent(resolveCurrent(location.pathname));
  }, [location.pathname]);

  return (
    <Paper square elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Tabs
        value={current}
        onChange={(_, v) => navigate(v)}
        sx={{ px: 2 }}
        textColor="primary"
        indicatorColor="primary"
      >
        {TABS.map((t) => (
          <Tab key={t.value} label={t.label} value={t.value} />
        ))}
      </Tabs>
    </Paper>
  );
}