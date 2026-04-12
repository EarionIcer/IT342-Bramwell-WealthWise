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

export default function AddTransaction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.title ||
      !formData.amount ||
      !formData.type ||
      !formData.category ||
      !formData.date
    ) {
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
        title: formData.title,
        amount: Number(formData.amount),
        type: formData.type,
        category: formData.category,
        date: formData.date,
        description: formData.description,
      });

      setSuccess("Transaction added successfully.");

      setTimeout(() => {
        navigate("/transactions");
      }, 800);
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
              label="Title"
              name="title"
              fullWidth
              margin="normal"
              value={formData.title}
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
              label="Type"
              name="type"
              select
              fullWidth
              margin="normal"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </TextField>

            <TextField
              label="Category"
              name="category"
              fullWidth
              margin="normal"
              value={formData.category}
              onChange={handleChange}
              required
            />

            <TextField
              label="Date"
              name="date"
              type="date"
              fullWidth
              margin="normal"
              value={formData.date}
              onChange={handleChange}
              required
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="Description"
              name="description"
              fullWidth
              margin="normal"
              multiline
              minRows={3}
              value={formData.description}
              onChange={handleChange}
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