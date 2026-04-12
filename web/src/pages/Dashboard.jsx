import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Alert,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import {
  AccountBalanceWallet,
  TrendingUp,
  TrendingDown,
  Savings,
} from "@mui/icons-material";

import { getCurrentUser, getTransactions } from "../api/dashboard";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(Number(value || 0));
}

function getTransactionAmount(tx) {
  return Number(
    tx.amount ??
      tx.value ??
      tx.total ??
      0
  );
}

function getTransactionType(tx) {
  return String(
    tx.type ??
      tx.transactionType ??
      tx.categoryType ??
      ""
  ).toLowerCase();
}

function getTransactionTitle(tx) {
  return (
    tx.title ||
    tx.description ||
    tx.name ||
    "Untitled transaction"
  );
}

function getTransactionDate(tx) {
  return (
    tx.date ||
    tx.createdAt ||
    tx.transactionDate ||
    ""
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const [userData, transactionsData] = await Promise.all([
          getCurrentUser().catch(() => null),
          getTransactions(),
        ]);

        setUser(userData);

        if (Array.isArray(transactionsData)) {
          setTransactions(transactionsData);
        } else if (Array.isArray(transactionsData?.data)) {
          setTransactions(transactionsData.data);
        } else {
          setTransactions([]);
        }
      } catch (err) {
        if (
          err.message?.toLowerCase().includes("401") ||
          err.message?.toLowerCase().includes("403")
        ) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }

        setError(err.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [navigate]);

  const summary = useMemo(() => {
    const income = transactions
      .filter((tx) => getTransactionType(tx) === "income")
      .reduce((sum, tx) => sum + getTransactionAmount(tx), 0);

    const expense = transactions
      .filter((tx) => getTransactionType(tx) === "expense")
      .reduce((sum, tx) => sum + getTransactionAmount(tx), 0);

    const balance = income - expense;

    return { income, expense, balance };
  }, [transactions]);

  const recentTransactions = useMemo(() => {
    return [...transactions].slice(0, 5);
  }, [transactions]);

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#F8FAFC",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", p: 3 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Dashboard
          </Typography>
          <Typography color="text.secondary">
            Welcome{user?.username ? `, ${user.username}` : ""}.
          </Typography>
        </Box>

        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <AccountBalanceWallet color="primary" />
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Balance
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {formatCurrency(summary.balance)}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <TrendingUp color="success" />
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Total Income
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {formatCurrency(summary.income)}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <TrendingDown color="error" />
                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Total Expenses
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {formatCurrency(summary.expense)}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Typography variant="h6" fontWeight="bold">
                  Recent Transactions
                </Typography>
                <Button size="small" onClick={() => navigate("/transactions")}>
                  View all
                </Button>
              </Stack>

              <Divider sx={{ mb: 2 }} />

              {recentTransactions.length === 0 ? (
                <Typography color="text.secondary">
                  No transactions found yet.
                </Typography>
              ) : (
                <List disablePadding>
                  {recentTransactions.map((tx, index) => {
                    const amount = getTransactionAmount(tx);
                    const type = getTransactionType(tx);
                    const title = getTransactionTitle(tx);
                    const date = getTransactionDate(tx);

                    return (
                      <ListItem
                        key={tx.id ?? index}
                        disableGutters
                        sx={{
                          py: 1.5,
                          borderBottom:
                            index !== recentTransactions.length - 1
                              ? "1px solid #E5E7EB"
                              : "none",
                        }}
                      >
                        <ListItemText
                          primary={title}
                          secondary={date || "No date"}
                        />
                        <Typography
                          fontWeight="bold"
                          color={type === "income" ? "success.main" : "error.main"}
                        >
                          {type === "income" ? "+" : "-"}
                          {formatCurrency(amount)}
                        </Typography>
                      </ListItem>
                    );
                  })}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Savings color="primary" />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    Quick Summary
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    A snapshot of your financial activity.
                  </Typography>
                </Box>
              </Stack>

              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Transactions count
                </Typography>
                <Typography variant="h5" fontWeight="bold">
                  {transactions.length}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Account
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Username
              </Typography>
              <Typography sx={{ mb: 2 }}>
                {user?.username || "Not available"}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Email
              </Typography>
              <Typography>
                {user?.email || "Not available"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}