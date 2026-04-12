import { Avatar, Card, CardContent, Stack, Typography } from "@mui/material";

export default function MetricCard({ label, amount, change, positive, icon: Icon }) {
  return (
    <Card>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <div>
            <Typography color="text.secondary" variant="body2">{label}</Typography>
            <Typography variant="h5" sx={{ mt: 1 }}>{amount}</Typography>
            <Typography variant="body2" sx={{ mt: 1, color: positive ? "success.main" : "error.main" }}>
              {change}
            </Typography>
          </div>
          <Avatar sx={{ bgcolor: "primary.light", color: "primary.main" }}>
            <Icon fontSize="small" />
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  );
}
