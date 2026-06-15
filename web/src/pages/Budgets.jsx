import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  LinearProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Edit,
  DeleteOutline,
  WarningAmber,
  CheckCircleOutline,
} from "@mui/icons-material";

import AppLayout from "../layouts/AppLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
import { getTransactions } from "../api/transactions";
import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../api/budgets";

const EXPENSE_CATEGORIES = [
  { value: "FOOD_DINING", label: "Food & Dining" },
  { value: "SHOPPING", label: "Shopping" },
  { value: "TRANSPORTATION", label: "Transportation" },
  { value: "BILLS_UTILITIES", label: "Bills & Utilities" },
  { value: "ENTERTAINMENT", label: "Entertainment" },
  { value: "HEALTHCARE", label: "Healthcare" },
  { value: "EXPENSE_OTHERS", label: "Other Expense" },
];

function peso(value) {
  return `₱${Number(value || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function categoryLabel(category) {
  const found = EXPENSE_CATEGORIES.find((item) => item.value === category);
  return found ? found.label : category;
}

function BudgetProgressCard({ item, spent, onEdit, onDelete }) {
  const limit = Number(item.limitAmount || 0);
  const ratio = limit > 0 ? spent / limit : 0;
  const percent = Math.min(Math.round(ratio * 100), 100);
  const remaining = limit - spent;
  const approaching = ratio >= 0.8 && ratio < 1;
  const over = ratio >= 1;

  let statusText = "On Track";
  let statusColor = "#22C55E";
  let statusIcon = <CheckCircleOutline sx={{ fontSize: 18 }} />;
  let barColor = "#22C55E";

  if (approaching) {
    statusText = "Approaching Limit";
    statusColor = "#F59E0B";
    statusIcon = <WarningAmber sx={{ fontSize: 18 }} />;
    barColor = "#F59E0B";
  }

  if (over) {
    statusText = "Over Budget";
    statusColor = "#EF4444";
    statusIcon = <WarningAmber sx={{ fontSize: 18 }} />;
    barColor = "#EF4444";
  }

  return (
    <SectionCard sx={{ mb: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#0F172A" }}>
              {categoryLabel(item.category)}
            </Typography>
            <Chip
              label="monthly"
              size="small"
              sx={{
                height: 22,
                fontSize: 12,
                bgcolor: "#F1F5F9",
                color: "#64748B",
              }}
            />
          </Stack>

          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ color: statusColor, display: "flex", alignItems: "center" }}>
              {statusIcon}
            </Box>
            <Typography sx={{ color: statusColor, fontSize: 14, fontWeight: 500 }}>
              {statusText}
            </Typography>
          </Stack>
        </Box>

        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" sx={{ color: "#64748B" }} onClick={() => onEdit(item)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" sx={{ color: "#EF4444" }} onClick={() => onDelete(item.id)}>
            <DeleteOutline fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1.5 }}
      >
        <Typography sx={{ color: "#64748B", fontSize: 15 }}>
          {peso(spent)} / {peso(limit)}
        </Typography>
        <Typography sx={{ color: "#0F172A", fontSize: 15, fontWeight: 600 }}>
          {percent}%
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={Math.min(percent, 100)}
        sx={{
          height: 10,
          borderRadius: 999,
          bgcolor: "#E5E7EB",
          mb: 1.5,
          "& .MuiLinearProgress-bar": {
            borderRadius: 999,
            backgroundColor: barColor,
          },
        }}
      />

      <Typography sx={{ color: "#64748B", fontSize: 14 }}>
        {remaining >= 0
          ? `${peso(remaining)} remaining`
          : `${peso(Math.abs(remaining))} over budget`}
      </Typography>
    </SectionCard>
  );
}

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    limitAmount: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setError("");

      const [budgetResponse, transactionResponse] = await Promise.all([
        getBudgets(),
        getTransactions(),
      ]);

      setBudgets(Array.isArray(budgetResponse?.data) ? budgetResponse.data : []);
      setTransactions(Array.isArray(transactionResponse?.data) ? transactionResponse.data : []);
    } catch (err) {
      setError(err.message || "Failed to fetch budgets");
    }
  }

  const spentByCategory = useMemo(() => {
    const totals = {};

    transactions
      .filter((tx) => tx.type === "EXPENSE")
      .forEach((tx) => {
        const category = tx.category;
        if (!category) return;
        totals[category] = (totals[category] || 0) + Number(tx.amount || 0);
      });

    return totals;
  }, [transactions]);

  const totals = useMemo(() => {
    const totalBudgets = budgets.length;
    const totalLimit = budgets.reduce((sum, item) => sum + Number(item.limitAmount || 0), 0);
    const totalSpent = budgets.reduce(
      (sum, item) => sum + Number(spentByCategory[item.category] || 0),
      0
    );

    return {
      totalBudgets,
      totalLimit,
      totalSpent,
    };
  }, [budgets, spentByCategory]);

  function handleOpenCreate() {
    setEditingBudget(null);
    setFormData({
      category: "",
      limitAmount: "",
    });
    setOpenDialog(true);
  }

  function handleOpenEdit(budget) {
    setEditingBudget(budget);
    setFormData({
      category: budget.category,
      limitAmount: budget.limitAmount,
    });
    setOpenDialog(true);
  }

  function handleCloseDialog() {
    setOpenDialog(false);
    setEditingBudget(null);
    setFormData({
      category: "",
      limitAmount: "",
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit() {
    try {
      setError("");
      setSaved("");

      if (!formData.category || !formData.limitAmount) {
        setError("Please fill in all required fields.");
        return;
      }

      const payload = {
        category: formData.category,
        limitAmount: Number(formData.limitAmount),
      };

      if (editingBudget) {
        await updateBudget(editingBudget.id, payload);
        setSaved("Budget updated successfully.");
      } else {
        await createBudget(payload);
        setSaved("Budget created successfully.");
      }

      handleCloseDialog();
      await loadData();

      setTimeout(() => setSaved(""), 2500);
    } catch (err) {
      setError(err.message || "Failed to save budget");
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      setSaved("");

      await deleteBudget(id);
      setSaved("Budget deleted successfully.");
      await loadData();

      setTimeout(() => setSaved(""), 2500);
    } catch (err) {
      setError(err.message || "Failed to delete budget");
    }
  }

  return (
    <AppLayout>
      <PageHeader
        title="Budgets"
        subtitle="Manage your spending limits by category"
        actionLabel="Add Budget"
        onAction={handleOpenCreate}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      {saved && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
          {saved}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <StatCard label="Total Budgets" value={totals.totalBudgets} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard label="Total Budget Limit" value={peso(totals.totalLimit)} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard label="Total Spent" value={peso(totals.totalSpent)} />
        </Grid>
      </Grid>

      <Box>
        {budgets.length === 0 ? (
          <SectionCard>
            <Typography sx={{ color: "#64748B" }}>
              No budgets found. Create your first budget to get started.
            </Typography>
          </SectionCard>
        ) : (
          budgets.map((item) => (
            <BudgetProgressCard
              key={item.id}
              item={item}
              spent={Number(spentByCategory[item.category] || 0)}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </Box>

      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingBudget ? "Edit Budget" : "Add Budget"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              select
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              fullWidth
            >
              {EXPENSE_CATEGORIES.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Budget Limit"
              name="limitAmount"
              type="number"
              value={formData.limitAmount}
              onChange={handleChange}
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseDialog} sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              textTransform: "none",
              bgcolor: "#2563EB",
              boxShadow: "none",
            }}
          >
            {editingBudget ? "Save Changes" : "Create Budget"}
          </Button>
        </DialogActions>
      </Dialog>
    </AppLayout>
  );
}