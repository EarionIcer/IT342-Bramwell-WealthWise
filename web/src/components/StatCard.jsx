import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

export default function StatCard({
  label,
  value,
  note,
  noteColor = "#22C55E",
  icon,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography sx={{ color: "#64748B", fontSize: 15, mb: 1 }}>
              {label}
            </Typography>
            <Typography sx={{ fontSize: 20, fontWeight: 700, color: "#0F172A", mb: 1 }}>
              {value}
            </Typography>
            {note && (
              <Typography sx={{ fontSize: 14, color: noteColor }}>
                {note}
              </Typography>
            )}
          </Box>

          {icon && (
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: "#F8FAFC",
                color: "#64748B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {icon}
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}