import { useState, useEffect } from "react";
import { Tabs, Tab, Paper } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const TABS = [
  { label: "Каталог", value: "/" },
  { label: "Добавить товар", value: "/new" },
];

function resolveCurrent(path) {
  if (path === "/new") return "/new";
  return "/";
}

export function AppNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [current, setCurrent] = useState(() => resolveCurrent(location.pathname));

  useEffect(() => {
    setCurrent(resolveCurrent(location.pathname));
  }, [location.pathname]);

  return (
    <Paper
      square
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Tabs
        value={current}
        onChange={(_, value) => navigate(value)}
        sx={{ px: 2 }}
        textColor="primary"
        indicatorColor="primary"
      >
        {TABS.map((tab) => (
          <Tab key={tab.value} label={tab.label} value={tab.value} />
        ))}
      </Tabs>
    </Paper>
  );
}