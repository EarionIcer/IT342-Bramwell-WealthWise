import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";
import { createTransaction } from "../api/transactions";

const EXPENSE_CATEGORIES = [
  { value: "FOOD_DINING", label: "Food & Dining" },
  { value: "SHOPPING", label: "Shopping" },
  { value: "TRANSPORTATION", label: "Transportation" },
  { value: "BILLS_UTILITIES", label: "Bills & Utilities" },
  { value: "ENTERTAINMENT", label: "Entertainment" },
  { value: "HEALTHCARE", label: "Healthcare" },
  { value: "EXPENSE_OTHERS", label: "Other Expense" }
];

const INCOME_CATEGORIES = [
  { value: "SALARY", label: "Salary" },
  { value: "INVESTMENT", label: "Investment" },
  { value: "FREELANCE", label: "Freelance" },
  { value: "INCOME_OTHERS", label: "Other Income" }
];

export default function AddTransaction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    type: "EXPENSE",
    description: "",
    amount: "",
    category: "",
    dateAdded: new Date().toISOString().split("T")[0],
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const categories =
    formData.type === "EXPENSE"
      ? EXPENSE_CATEGORIES
      : INCOME_CATEGORIES;

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "type") {
      setFormData((prev) => ({
        ...prev,
        type: value,
        category: "",
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

async function handleSubmit(e) {
  e.preventDefault();
  setError("");
  setSuccess("");

  if (!formData.description || !formData.amount || !formData.type || !formData.category) {
    setError("Please fill in all required fields.");
    return;
  }

  if (Number(formData.amount) <= 0) {
    setError("Amount must be greater than 0.");
    return;
  }

  try {
    setLoading(true);

    await createTransaction({
      type: formData.type,
      description: formData.description,
      amount: Number(formData.amount),
      category: formData.category,
      dateAdded: formData.dateAdded,
    });

    setSuccess("Transaction added successfully.");

    navigate("/transactions", {
      replace: true,
      state: { refresh: true }
    });

  } catch (err) {
    const message = err.message || "Failed to add transaction.";

    if (
      message.toLowerCase().includes("401") ||
      message.toLowerCase().includes("403")
    ) {
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
      return;
    }

    setError(message);
  } finally {
    setLoading(false);
  }
}

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        p: 3,
      }}
    >
      <Card sx={{ width: "100%", maxWidth: 640 }}>
        <CardContent>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h5" fontWeight="bold">
                Add Transaction
              </Typography>
              <Typography color="text.secondary">
                Record a new income or expense.
              </Typography>
            </Box>

            <Button variant="outlined" onClick={() => navigate("/transactions")}>
              Back
            </Button>
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Type"
              name="type"
              select
              fullWidth
              margin="normal"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <MenuItem value="EXPENSE">Expense</MenuItem>
              <MenuItem value="INCOME">Income</MenuItem>
            </TextField>

            <TextField
              label="Description"
              name="description"
              fullWidth
              margin="normal"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <TextField
              label="Amount"
              name="amount"
              type="number"
              fullWidth
              margin="normal"
              value={formData.amount}
              onChange={handleChange}
              required
              inputProps={{ min: 0, step: "0.01" }}
            />

            <TextField
              label="Category"
              name="category"
              select
              fullWidth
              margin="normal"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((category) => (
                <MenuItem key={category.value} value={category.value}>
                  {category.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Date Added"
              name="dateAdded"
              type="date"
              fullWidth
              margin="normal"
              value={formData.dateAdded}
              onChange={handleChange}
              required
              InputLabelProps={{ shrink: true }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Add Transaction"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}