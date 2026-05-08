import { Card, CardContent, Typography } from "@mui/material";

export default function SectionCard({ title, children, sx = {} }) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
        ...sx,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {title && (
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#0F172A", mb: 2 }}>
            {title}
          </Typography>
        )}
        {children}
      </CardContent>
    </Card>
  );
}