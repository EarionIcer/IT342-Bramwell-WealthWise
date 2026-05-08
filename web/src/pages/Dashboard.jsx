import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  AccountBalanceWallet,
  TrendingUp,
  TrendingDown,
  WarningAmber,
  Refresh,
} from "@mui/icons-material";

import AppLayout from "../layouts/AppLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
import TransactionRow from "../components/TransactionRow";

import { getCurrentUser, getTransactions } from "../api/dashboard";
import { getBudgets } from "../api/budgets";

function peso(value) {
  return `₱${Number(value || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatCategory(category) {
  return String(category || "")
    .toUpperCase()
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");
}

function groupTransactionsByMonth(transactions) {
  const monthMap = new Map();

  transactions.forEach((tx) => {
    if (!tx.dateAdded) return;

    const date = new Date(tx.dateAdded);
    if (Number.isNaN(date.getTime())) return;

    const key = date.toLocaleString("en-US", {
      month: "short",
      year: "numeric",
    });

    if (!monthMap.has(key)) {
      monthMap.set(key, 0);
    }

    if (tx.type === "EXPENSE") {
      monthMap.set(key, monthMap.get(key) + Number(tx.amount || 0));
    }
  });

  return Array.from(monthMap.entries())
    .slice(-6)
    .map(([label, value]) => ({ label, value }));
}

function SimpleTrendChart({ data }) {
  if (!data.length) {
    return (
      <Typography sx={{ color: "#64748B" }}>
        No spending trend data yet.
      </Typography>
    );
  }

  const max = Math.max(...data.map((item) => item.value), 1);

  const points = data
    .map((item, index) => {
      const x = 40 + index * (820 / Math.max(data.length - 1, 1));
      const y = 220 - (item.value / max) * 150;
      return `${x},${y}`;
    })
    .join(" ");

  const lastX = 40 + (data.length - 1) * (820 / Math.max(data.length - 1, 1));
  const areaPoints = `40,220 ${points} ${lastX},220`;

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <svg viewBox="0 0 920 260" width="100%" height="280">
        {[0, 1, 2, 3].map((line) => (
          <line
            key={line}
            x1="40"
            y1={50 + line * 42}
            x2="890"
            y2={50 + line * 42}
            stroke="#E5E7EB"
            strokeDasharray="4 4"
          />
        ))}

        {data.map((item, index) => {
          const x = 40 + index * (820 / Math.max(data.length - 1, 1));
          return (
            <text key={item.label} x={x} y="245" fontSize="14" fill="#94A3B8">
              {item.label.split(" ")[0]}
            </text>
          );
        })}

        <polygon points={areaPoints} fill="#3B82F6" opacity="0.15" />
        <polyline
          points={points}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
        />
      </svg>
    </Box>
  );
}

function SimpleDonutChart({ items }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);

  if (!items.length || total === 0) {
    return (
      <Typography sx={{ color: "#64748B" }}>
        No category spending data yet.
      </Typography>
    );
  }

  let start = 0;
  const segments = items.map((item) => {
    const portion = item.value / total;
    const dash = portion * 282.6;
    const segment = {
      ...item,
      dash,
      offset: -start,
    };
    start += dash;
    return segment;
  });

  return (
    <Stack direction={{ xs: "column", lg: "row" }} spacing={3} alignItems="center">
      <svg width="220" height="220" viewBox="0 0 120 120">
        <g transform="rotate(-90 60 60)">
          {segments.map((item) => (
            <circle
              key={item.label}
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke={item.color}
              strokeWidth="18"
              strokeDasharray={`${item.dash} 282.6`}
              strokeDashoffset={item.offset}
            />
          ))}
        </g>
        <circle cx="60" cy="60" r="24" fill="#fff" />
      </svg>

      <Box sx={{ width: "100%" }}>
        {items.map((item) => (
          <Stack
            key={item.label}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1.25 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: item.color,
                }}
              />
              <Typography sx={{ color: "#64748B" }}>{item.label}</Typography>
            </Stack>
            <Typography sx={{ fontWeight: 600, color: "#0F172A" }}>
              {peso(item.value)}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const loadDashboardData = useCallback(async () => {
    try {
      setError("");

      const [userData, txData, budgetData] = await Promise.all([
        getCurrentUser(),
        getTransactions(),
        getBudgets(),
      ]);

      setUser(userData);
      setTransactions(Array.isArray(txData?.data) ? txData.data : []);
      setBudgets(Array.isArray(budgetData?.data) ? budgetData.data : []);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || "Failed to load dashboard");
    }
  }, []);

  useEffect(() => {

    loadDashboardData();

    const interval = setInterval(() => {

      const token = localStorage.getItem("token");

      if (!token) return; // stop polling if logged out

      loadDashboardData();

    }, 15000);

    return () => clearInterval(interval);

  }, [loadDashboardData]);

  const summary = useMemo(() => {
    const income = transactions
      .filter((tx) => tx.type === "INCOME")
      .reduce((sum, tx) => sum + Number(tx.amount || 0), 0);

    const expenses = transactions
      .filter((tx) => tx.type === "EXPENSE")
      .reduce((sum, tx) => sum + Number(tx.amount || 0), 0);

    return {
      balance: income - expenses,
      income,
      expenses,
    };
  }, [transactions]);

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)))
      .slice(0, 5);
  }, [transactions]);

  const trendData = useMemo(() => {
    return groupTransactionsByMonth(transactions);
  }, [transactions]);

  const categoryBreakdown = useMemo(() => {
    const totals = {};

    transactions
      .filter((tx) => tx.type === "EXPENSE")
      .forEach((tx) => {
        const key = tx.category || "OTHER";
        totals[key] = (totals[key] || 0) + Number(tx.amount || 0);
      });

    const colors = ["#EF4444", "#F59E0B", "#3B82F6", "#8B5CF6", "#EC4899", "#10B981"];

    return Object.entries(totals)
      .map(([category, value], index) => ({
        label: formatCategory(category),
        value,
        color: colors[index % colors.length],
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [transactions]);

  const budgetAlert = useMemo(() => {
    if (!budgets.length) return null;

    const spentByCategory = {};

    transactions
      .filter((tx) => tx.type === "EXPENSE")
      .forEach((tx) => {
        if (!tx.category) return;
        spentByCategory[tx.category] =
          (spentByCategory[tx.category] || 0) + Number(tx.amount || 0);
      });

    const alerts = budgets.map((budget) => {
      const spent = spentByCategory[budget.category] || 0;
      const limit = Number(budget.limitAmount || 0);
      const ratio = limit > 0 ? spent / limit : 0;

      return {
        category: budget.category,
        spent,
        limit,
        ratio,
        remaining: limit - spent,
      };
    });

    const topAlert = alerts
      .filter((item) => item.ratio >= 0.8)
      .sort((a, b) => b.ratio - a.ratio)[0];

    return topAlert || null;
  }, [budgets, transactions]);

  return (
    <AppLayout>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back${user?.username ? `, ${user.username}` : ""}! Here's your financial overview.`}
        actionLabel="Add Transaction"
        onAction={() => navigate("/transactions/new")}
      />

      <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography sx={{ color: "#64748B", fontSize: 14 }}>
          Last updated: {lastUpdated || "Loading..."}
        </Typography>

        <Button
          size="small"
          startIcon={<Refresh />}
          onClick={loadDashboardData}
          sx={{ textTransform: "none" }}
        >
          Refresh
        </Button>
      </Stack>

      {budgetAlert && (
        <Alert
          icon={<WarningAmber />}
          sx={{
            mb: 3,
            borderRadius: 3,
            bgcolor: "#FEF3C7",
            color: "#B45309",
            border: "1px solid #F59E0B",
            "& .MuiAlert-icon": { color: "#F59E0B" },
          }}
        >
          <Typography sx={{ fontWeight: 700, mb: 0.25 }}>Budget Alert</Typography>
          <Typography>
            You are approaching your budget limit for {formatCategory(budgetAlert.category)}.
            {budgetAlert.remaining >= 0
              ? ` ${peso(budgetAlert.remaining)} remaining.`
              : ` Over budget by ${peso(Math.abs(budgetAlert.remaining))}.`}
          </Typography>
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <StatCard
            label="Total Balance"
            value={peso(summary.balance)}
            note="Live from your transactions"
            noteColor="#22C55E"
            icon={<AccountBalanceWallet />}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            label="Income"
            value={peso(summary.income)}
            note="Updated automatically"
            noteColor="#22C55E"
            icon={<TrendingUp />}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            label="Expenses"
            value={peso(summary.expenses)}
            note="Updated automatically"
            noteColor="#EF4444"
            icon={<TrendingDown />}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={8}>
          <SectionCard title="Spending Trend">
            <SimpleTrendChart data={trendData} />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={4}>
          <SectionCard title="Category Breakdown">
            <SimpleDonutChart items={categoryBreakdown} />
          </SectionCard>
        </Grid>
      </Grid>

      <SectionCard title="Recent Transactions">
        {recentTransactions.length === 0 ? (
          <Typography sx={{ color: "#64748B" }}>
            No transactions found yet.
          </Typography>
        ) : (
          <>
            {recentTransactions.map((item) => (
              <TransactionRow key={item.id} item={item} />
            ))}
            <Box sx={{ pt: 2 }}>
              <Button
                variant="text"
                onClick={() => navigate("/transactions")}
                sx={{ textTransform: "none", fontWeight: 600 }}
              >
                View all transactions
              </Button>
            </Box>
          </>
        )}
      </SectionCard>
    </AppLayout>
  );
}