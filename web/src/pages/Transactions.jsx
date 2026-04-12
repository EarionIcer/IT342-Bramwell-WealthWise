import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Stack,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Paper,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { getTransactions } from "../api/transactions";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(Number(value || 0));
}

function getTransactionAmount(tx) {
  return Number(tx.amount ?? tx.value ?? tx.total ?? 0);
}

function getTransactionType(tx) {
  return String(tx.type ?? tx.transactionType ?? tx.categoryType ?? "").toLowerCase();
}

function getTransactionTitle(tx) {
  return tx.title || tx.description || tx.name || "Untitled transaction";
}

function getTransactionCategory(tx) {
  return tx.category || tx.categoryName || tx.type || "Uncategorized";
}

function getTransactionDate(tx) {
  return tx.date || tx.createdAt || tx.transactionDate || "";
}

function normalizeTransactions(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.content)) return payload.content;
  return [];
}

export default function Transactions() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTransactions() {
      try {
        setLoading(true);
        setError("");

        const response = await getTransactions();
        setTransactions(normalizeTransactions(response));
      } catch (err) {
        const message = err.message || "Failed to load transactions";

        if (message.toLowerCase().includes("401") || message.toLowerCase().includes("403")) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }

        setError(message);
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, [navigate]);

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return transactions;

    return transactions.filter((tx) => {
      const title = getTransactionTitle(tx).toLowerCase();
      const category = String(getTransactionCategory(tx)).toLowerCase();
      const type = getTransactionType(tx).toLowerCase();
      const date = String(getTransactionDate(tx)).toLowerCase();

      return (
        title.includes(keyword) ||
        category.includes(keyword) ||
        type.includes(keyword) ||
        date.includes(keyword)
      );
    });
  }, [transactions, search]);

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#F8FAFC",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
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
            Transactions
          </Typography>
          <Typography color="text.secondary">
            View and track all your financial activity.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
            <Button variant="contained" onClick={() => navigate("/transactions/new")}>
                Add Transaction
            </Button>
          <Button variant="outlined" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", md: "center" }}
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Typography variant="h6" fontWeight="bold">
              All Transactions
            </Typography>

            <TextField
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              sx={{ width: { xs: "100%", md: 320 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>

          {filteredTransactions.length === 0 ? (
            <Typography color="text.secondary">
              No transactions found.
            </Typography>
          ) : (
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Title</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell align="right"><strong>Amount</strong></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredTransactions.map((tx, index) => {
                    const title = getTransactionTitle(tx);
                    const category = getTransactionCategory(tx);
                    const type = getTransactionType(tx);
                    const date = getTransactionDate(tx);
                    const amount = getTransactionAmount(tx);

                    return (
                      <TableRow key={tx.id ?? index} hover>
                        <TableCell>{title}</TableCell>
                        <TableCell>{category}</TableCell>
                        <TableCell>
                          <Chip
                            label={type || "unknown"}
                            color={type === "income" ? "success" : type === "expense" ? "error" : "default"}
                            size="small"
                            sx={{ textTransform: "capitalize" }}
                          />
                        </TableCell>
                        <TableCell>{date || "No date"}</TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            fontWeight: "bold",
                            color:
                              type === "income"
                                ? "success.main"
                                : type === "expense"
                                ? "error.main"
                                : "text.primary",
                          }}
                        >
                          {type === "income" ? "+" : type === "expense" ? "-" : ""}
                          {formatCurrency(amount)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}