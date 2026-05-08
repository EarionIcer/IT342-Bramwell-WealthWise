import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import {
  AccountBalanceWallet,
  SpaceDashboard,
  SyncAlt,
  DonutLarge,
  BarChart,
  PersonOutline,
  HelpOutline,
  Logout,
} from "@mui/icons-material";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: <SpaceDashboard fontSize="small" /> },
  { label: "Transactions", path: "/transactions", icon: <SyncAlt fontSize="small" /> },
  { label: "Budgets", path: "/budgets", icon: <DonutLarge fontSize="small" /> },
  { label: "Reports", path: "/reports", icon: <BarChart fontSize="small" /> },
  { label: "Profile", path: "/profile", icon: <PersonOutline fontSize="small" /> },
  { label: "Help", path: "/help", icon: <HelpOutline fontSize="small" /> },
];

export default function AppLayout({ children }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login", { replace: true });
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F5F7FB" }}>
      <Box
        sx={{
          width: 232,
          bgcolor: "#fff",
          borderRight: "1px solid #E5E7EB",
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        <Box sx={{ px: 3, py: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                bgcolor: "#4F46E5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
              }}
            >
              <AccountBalanceWallet fontSize="small" />
            </Box>
            <Box>
              <Typography fontWeight={700} fontSize={18} color="#0F172A">
                WealthWise
              </Typography>
              <Typography fontSize={12} color="#64748B">
                Financial Manager
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        <Stack spacing={0.75} sx={{ p: 2, flex: 1 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={{ textDecoration: "none" }}
            >
              {({ isActive }) => (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 2,
                    py: 1.4,
                    borderRadius: 2,
                    color: isActive ? "#4F46E5" : "#64748B",
                    bgcolor: isActive ? "#EEF2FF" : "transparent",
                    fontWeight: isActive ? 600 : 500,
                    transition: "0.2s",
                    "&:hover": {
                      bgcolor: isActive ? "#EEF2FF" : "#F8FAFC",
                    },
                  }}
                >
                  {item.icon}
                  <Typography fontSize={15}>{item.label}</Typography>
                </Box>
              )}
            </NavLink>
          ))}
        </Stack>

        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="text"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              justifyContent: "flex-start",
              color: "#64748B",
              textTransform: "none",
              px: 2,
              py: 1.2,
              borderRadius: 2,
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Box sx={{ flex: 1, p: 4 }}>{children}</Box>
    </Box>
  );
}