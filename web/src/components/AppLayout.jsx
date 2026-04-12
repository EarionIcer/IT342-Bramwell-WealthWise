import { useMemo, useState } from "react";
import { Link as RouterLink, Outlet, useLocation } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon, AccountBalanceWallet } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { navItems } from "../data";

const drawerWidth = 260;

export default function AppLayout() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const currentLabel = useMemo(() => {
    return navItems.find((item) => item.path === location.pathname)?.label || "Dashboard";
  }, [location.pathname]);

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 2.5, py: 2.5 }}>
        <Avatar sx={{ bgcolor: "primary.main" }}>
          <AccountBalanceWallet />
        </Avatar>
        <div>
          <Typography variant="h6">FinTrack</Typography>
          <Typography variant="body2" color="text.secondary">Personal finance manager</Typography>
        </div>
      </Stack>
      <Divider />
      <List sx={{ px: 1.5, py: 2 }}>
        {navItems.map(({ label, path, icon: Icon }) => (
          <ListItemButton
            key={path}
            component={RouterLink}
            to={path}
            selected={location.pathname === path}
            onClick={() => setOpen(false)}
            sx={{ mb: 0.5, borderRadius: 3 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}><Icon /></ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ mt: "auto", p: 2.5 }}>
        <Box sx={{ p: 2, borderRadius: 3, bgcolor: "primary.50", border: "1px dashed", borderColor: "primary.main" }}>
          <Typography variant="subtitle2">Budget status</Typography>
          <Typography variant="body2" color="text.secondary">You are on track this month. Keep it up.</Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      {isDesktop ? (
        <Drawer
          variant="permanent"
          PaperProps={{ sx: { width: drawerWidth, boxSizing: "border-box" } }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          PaperProps={{ sx: { width: drawerWidth } }}
        >
          {drawerContent}
        </Drawer>
      )}

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppBar position="sticky" elevation={0} color="inherit" sx={{ borderBottom: "1px solid #E2E8F0" }}>
          <Toolbar sx={{ gap: 1.5 }}>
            {!isDesktop && (
              <IconButton onClick={() => setOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6">{currentLabel}</Typography>
              <Typography variant="body2" color="text.secondary">Track spending, budgets, and financial goals.</Typography>
            </Box>
            <Avatar sx={{ bgcolor: "primary.main" }}>A</Avatar>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: { xs: 2, md: 3 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
