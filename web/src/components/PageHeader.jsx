import { Box, Button, Stack, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

export default function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", md: "center" }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <Box>
        <Typography
          sx={{ fontSize: 24, fontWeight: 700, color: "#0F172A", mb: 0.5 }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "#64748B", fontSize: 16 }}>
          {subtitle}
        </Typography>
      </Box>

      {actionLabel && (
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAction}
          sx={{
            bgcolor: "#2563EB",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 3,
            px: 2.5,
            py: 1.2,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#1D4ED8",
              boxShadow: "none",
            },
          }}
        >
          {actionLabel.replace(/^\+\s*/, "")}
        </Button>
      )}
    </Stack>
  );
}