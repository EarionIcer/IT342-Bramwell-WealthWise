import { AccountBalanceWallet } from "@mui/icons-material";
import { Box, Paper, Stack, Typography } from "@mui/material";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
        bgcolor: "background.default",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 480 }}>
        <Stack alignItems="center" spacing={1.5} sx={{ mb: 4 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 3,
              bgcolor: "primary.main",
              color: "white",
              display: "grid",
              placeItems: "center",
            }}
          >
            <AccountBalanceWallet sx={{ fontSize: 32 }} />
          </Box>
          <Typography variant="h4">FinTrack</Typography>
          <Typography color="text.secondary" textAlign="center">
            {subtitle}
          </Typography>
        </Stack>
        <Paper sx={{ p: { xs: 3, sm: 4 } }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            {title}
          </Typography>
          {children}
        </Paper>
      </Box>
    </Box>
  );
}
