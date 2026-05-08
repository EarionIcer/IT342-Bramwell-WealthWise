import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  CalendarToday,
  Download,
} from "@mui/icons-material";

import AppLayout from "../layouts/AppLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
import { getTransactions } from "../api/transactions";

function peso(value) {
  return `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function categoryLabel(category) {
  return String(category || "")
    .toUpperCase()
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");
}

function monthLabel(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", { month: "short" });
}

function groupByMonth(transactions) {
  const map = new Map();

  transactions.forEach((tx) => {
    const key = monthLabel(tx.dateAdded);
    if (!key) return;

    if (!map.has(key)) {
      map.set(key, { month: key, income: 0, expenses: 0 });
    }

    const current = map.get(key);
    const amount = Number(tx.amount || 0);

    if (tx.type === "INCOME") {
      current.income += amount;
    } else if (tx.type === "EXPENSE") {
      current.expenses += amount;
    }
  });

  return Array.from(map.values());
}

function SimpleBarChart({ data }) {
  const max = Math.max(
    1,
    ...data.flatMap((item) => [item.income || 0, item.expenses || 0])
  );

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <svg viewBox="0 0 920 280" width="100%" height="280">
        {[0, 1, 2, 3].map((line) => (
          <line
            key={line}
            x1="40"
            y1={50 + line * 50}
            x2="890"
            y2={50 + line * 50}
            stroke="#E5E7EB"
            strokeDasharray="4 4"
          />
        ))}

        {data.map((item, index) => {
          const groupX = 70 + index * 130;
          const incomeHeight = (item.income / max) * 170;
          const expenseHeight = (item.expenses / max) * 170;

          return (
            <g key={item.month}>
              <rect
                x={groupX}
                y={230 - incomeHeight}
                width="38"
                height={incomeHeight}
                rx="6"
                fill="#10B981"
              />
              <rect
                x={groupX + 48}
                y={230 - expenseHeight}
                width="38"
                height={expenseHeight}
                rx="6"
                fill="#EF4444"
              />
              <text x={groupX + 24} y="255" fontSize="14" fill="#94A3B8">
                {item.month}
              </text>
            </g>
          );
        })}
      </svg>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: "#10B981" }} />
          <Typography sx={{ color: "#10B981", fontSize: 14 }}>Income</Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: "#EF4444" }} />
          <Typography sx={{ color: "#EF4444", fontSize: 14 }}>Expenses</Typography>
        </Stack>
      </Stack>
    </Box>
  );
}

function SimpleLineChart({ values, labels, color = "#3B82F6", fill = false }) {
  const max = Math.max(1, ...values);
  const points = values
    .map((value, index) => {
      const x = 40 + index * (820 / Math.max(values.length - 1, 1));
      const y = 220 - (value / max) * 140;
      return `${x},${y}`;
    })
    .join(" ");

  const lastX = 40 + (values.length - 1) * (820 / Math.max(values.length - 1, 1));
  const area = `40,220 ${points} ${lastX},220`;

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <svg viewBox="0 0 920 260" width="100%" height="260">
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

        {labels.map((label, index) => {
          const x = 40 + index * (820 / Math.max(labels.length - 1, 1));
          return (
            <text key={label + index} x={x} y="245" fontSize="14" fill="#94A3B8">
              {label}
            </text>
          );
        })}

        {fill && <polygon points={area} fill={color} opacity="0.15" />}
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="3"
        />

        {values.map((value, index) => {
          const x = 40 + index * (820 / Math.max(values.length - 1, 1));
          const y = 220 - (value / max) * 140;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="4"
              fill="#fff"
              stroke={color}
              strokeWidth="2"
            />
          );
        })}
      </svg>
    </Box>
  );
}

function SimplePieChart({ items }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let start = 0;

  const segments = items.map((item) => {
    const portion = item.value / Math.max(total, 1);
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
    <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center">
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
              strokeWidth="24"
              strokeDasharray={`${item.dash} 282.6`}
              strokeDashoffset={item.offset}
            />
          ))}
        </g>
      </svg>

      <Box sx={{ width: "100%" }}>
        {items.map((item) => (
          <Typography
            key={item.label}
            sx={{ color: item.color, fontSize: 14, mb: 1.5 }}
          >
            {item.label} {item.percent}%
          </Typography>
        ))}
      </Box>
    </Stack>
  );
}

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [period, setPeriod] = useState("Monthly");

  useEffect(() => {
    async function loadTransactions() {
      try {
        const response = await getTransactions();
        setTransactions(Array.isArray(response?.data) ? response.data : []);
      } catch (err) {
        setError(err.message || "Failed to fetch reports");
      }
    }

    loadTransactions();
  }, []);

  const summary = useMemo(() => {
    let income = 0;
    let expenses = 0;

    transactions.forEach((tx) => {
      const amount = Number(tx.amount || 0);
      if (tx.type === "INCOME") income += amount;
      if (tx.type === "EXPENSE") expenses += amount;
    });

    const savings = income - expenses;
    const avgDaily = expenses / 30;

    return {
      income,
      expenses,
      savings,
      avgDaily,
    };
  }, [transactions]);

  const monthlyData = useMemo(() => groupByMonth(transactions), [transactions]);

  const savingsTrend = monthlyData.map((item) => item.income - item.expenses);
  const savingsLabels = monthlyData.map((item) => item.month);

  const yearlyOverview = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const values = months.map((month) => {
      const found = monthlyData.find((item) => item.month === month);
      return found ? found.expenses : 0;
    });
    return { months, values };
  }, [monthlyData]);

  const breakdown = useMemo(() => {
    const totals = {};

    transactions
      .filter((tx) => tx.type === "EXPENSE")
      .forEach((tx) => {
        const key = tx.category || "OTHER";
        totals[key] = (totals[key] || 0) + Number(tx.amount || 0);
      });

    const total = Object.values(totals).reduce((sum, value) => sum + value, 0);

    const colors = ["#EF4444", "#F59E0B", "#3B82F6", "#8B5CF6", "#EC4899", "#10B981"];

    return Object.entries(totals).map(([category, amount], index) => ({
      label: categoryLabel(category),
      value: amount,
      percent: total > 0 ? ((amount / total) * 100).toFixed(1) : "0.0",
      trend: "-5.2%",
      color: colors[index % colors.length],
    }));
  }, [transactions]);

  return (
    <AppLayout>
      <PageHeader
        title="Reports"
        subtitle="Analyze your spending patterns and trends"
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      <SectionCard sx={{ mb: 3 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={2}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CalendarToday sx={{ color: "#64748B", fontSize: 20 }} />
            <Typography sx={{ color: "#334155", fontWeight: 500 }}>
              Period:
            </Typography>

            {["Weekly", "Monthly", "Yearly"].map((item) => (
              <Chip
                key={item}
                label={item}
                clickable
                onClick={() => setPeriod(item)}
                sx={{
                  borderRadius: 2,
                  bgcolor: period === item ? "#2563EB" : "#F1F5F9",
                  color: period === item ? "#fff" : "#334155",
                  fontWeight: 600,
                }}
              />
            ))}
          </Stack>

          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              startIcon={<Download />}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                px: 2,
                py: 1,
                borderColor: "#CBD5E1",
                color: "#334155",
              }}
            >
              Export PDF
            </Button>

            <Button
              variant="contained"
              startIcon={<Download />}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                px: 2,
                py: 1,
                bgcolor: "#2563EB",
                boxShadow: "none",
              }}
            >
              Export CSV
            </Button>
          </Stack>
        </Stack>
      </SectionCard>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <StatCard
            label="Total Income"
            value={peso(summary.income)}
            note="Last 6 months"
            noteColor="#64748B"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard
            label="Total Expenses"
            value={peso(summary.expenses)}
            note="Last 6 months"
            noteColor="#64748B"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard
            label="Total Savings"
            value={peso(summary.savings)}
            note="Last 6 months"
            noteColor="#64748B"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatCard
            label="Avg. Daily Spending"
            value={peso(summary.avgDaily)}
            note="Last 30 days"
            noteColor="#64748B"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={6}>
          <SectionCard title="Income vs Expenses">
            <SimpleBarChart data={monthlyData} />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <SectionCard title="Spending by Category">
            <SimplePieChart items={breakdown} />
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={6}>
          <SectionCard title="Savings Trend">
            <SimpleLineChart
              values={savingsTrend.length ? savingsTrend : [0]}
              labels={savingsLabels.length ? savingsLabels : ["Jan"]}
              color="#3B82F6"
            />
          </SectionCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <SectionCard title="Yearly Spending Overview">
            <SimpleLineChart
              values={yearlyOverview.values}
              labels={yearlyOverview.months}
              color="#8B5CF6"
              fill
            />
          </SectionCard>
        </Grid>
      </Grid>

      <SectionCard title="Category Breakdown">
        <Box sx={{ overflowX: "auto" }}>
          <Grid
            container
            sx={{
              pb: 1.5,
              borderBottom: "1px solid #E5E7EB",
              color: "#334155",
              fontWeight: 600,
            }}
          >
            <Grid item xs={5}>
              <Typography>Category</Typography>
            </Grid>
            <Grid item xs={2}>
              <Typography>Amount</Typography>
            </Grid>
            <Grid item xs={2}>
              <Typography>Percentage</Typography>
            </Grid>
            <Grid item xs={3}>
              <Typography align="right">Trend</Typography>
            </Grid>
          </Grid>

          {breakdown.map((item) => (
            <Grid
              container
              key={item.label}
              sx={{
                py: 2,
                borderBottom: "1px solid #EEF2F7",
                alignItems: "center",
              }}
            >
              <Grid item xs={5}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      bgcolor: item.color,
                    }}
                  />
                  <Typography sx={{ fontWeight: 600, color: "#0F172A" }}>
                    {item.label}
                  </Typography>
                </Stack>
              </Grid>

              <Grid item xs={2}>
                <Typography>{peso(item.value)}</Typography>
              </Grid>

              <Grid item xs={2}>
                <Typography>{item.percent}%</Typography>
              </Grid>

              <Grid item xs={3}>
                <Typography align="right" sx={{ color: "#16A34A" }}>
                  {item.trend}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Box>
      </SectionCard>
    </AppLayout>
  );
}