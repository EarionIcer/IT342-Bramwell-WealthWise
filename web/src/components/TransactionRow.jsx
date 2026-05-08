import { Box, Stack, Typography } from "@mui/material";
import {
  Restaurant,
  ShoppingBag,
  DirectionsCar,
  HomeWork,
  Movie,
  AttachMoney,
} from "@mui/icons-material";

function getIcon(category) {
  const value = String(category || "").toUpperCase();

  if (value.includes("FOOD")) return <Restaurant fontSize="small" />;
  if (value.includes("SHOP")) return <ShoppingBag fontSize="small" />;
  if (value.includes("TRANSPORT")) return <DirectionsCar fontSize="small" />;
  if (value.includes("BILLS")) return <HomeWork fontSize="small" />;
  if (value.includes("ENTERTAIN")) return <Movie fontSize="small" />;
  return <AttachMoney fontSize="small" />;
}

function getCategoryLabel(category) {
  return String(category || "Other")
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function TransactionRow({ item }) {
  const isIncome = item.type === "INCOME";
  const amount = Number(item.amount || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{
        py: 2,
        borderTop: "1px solid #EEF2F7",
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            bgcolor: isIncome ? "#DCFCE7" : "#FEE2E2",
            color: isIncome ? "#22C55E" : "#EF4444",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {getIcon(item.category)}
        </Box>

        <Box>
          <Typography sx={{ fontWeight: 600, color: "#0F172A" }}>
            {item.description}
          </Typography>
          <Typography sx={{ fontSize: 14, color: "#64748B" }}>
            {getCategoryLabel(item.category)}
          </Typography>
        </Box>
      </Stack>

      <Box sx={{ textAlign: "right" }}>
        <Typography
          sx={{
            fontWeight: 700,
            color: isIncome ? "#22C55E" : "#EF4444",
          }}
        >
          {isIncome ? "+" : "-"}₱{amount}
        </Typography>
        <Typography sx={{ fontSize: 14, color: "#64748B" }}>
          {item.dateAdded}
        </Typography>
      </Box>
    </Stack>
  );
}