import { Avatar, List, ListItem, ListItemAvatar, ListItemText, Typography } from "@mui/material";

export default function TransactionList({ items }) {
  return (
    <List disablePadding>
      {items.map((item) => {
        const positive = item.amount > 0;
        const Icon = item.icon;
        return (
          <ListItem
            key={item.id}
            divider
            secondaryAction={
              <Typography sx={{ color: positive ? "success.main" : "text.primary", fontWeight: 600 }}>
                {positive ? "+" : "-"}${Math.abs(item.amount).toFixed(2)}
              </Typography>
            }
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: positive ? "success.light" : "primary.light", color: positive ? "success.main" : "primary.main" }}>
                <Icon fontSize="small" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={item.title}
              secondary={`${item.category} • ${item.date}`}
            />
          </ListItem>
        );
      })}
    </List>
  );
}
