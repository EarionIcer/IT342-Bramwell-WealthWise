import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography
} from "@mui/material";

import AppLayout from "../layouts/AppLayout";
import PageHeader from "../components/PageHeader";
import SectionCard from "../components/SectionCard";
import TransactionRow from "../components/TransactionRow";

import {
  getTransactions,
  deleteTransaction
} from "../api/transactions";

export default function Transactions() {

  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();

  const loadTransactions = useCallback(async () => {

    try {

      setLoading(true);
      setError("");

      const response = await getTransactions();

      setTransactions(
        Array.isArray(response?.data)
          ? response.data
          : []
      );

    } catch (err) {

      setError(err.message || "Failed to load transactions");

    } finally {
      setLoading(false);
    }

  }, []);

  useEffect(() => {
    loadTransactions();
  }, [location.state]);

  async function handleDelete(id) {

    try {

      setError("");

      // Optimistic UI update
      setTransactions((prev) =>
        prev.filter((tx) => tx.id !== id)
      );

      await deleteTransaction(id);

      // Optional: reload to guarantee consistency
      loadTransactions();

    } catch (err) {

      setError(err.message || "Delete failed");

      // reload if delete failed
      loadTransactions();

    }
  }

  return (
    <AppLayout>

      <PageHeader
        title="Transactions"
        subtitle="Manage your income and expenses"
        actionLabel="Add Transaction"
        onAction={() => navigate("/transactions/new")}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <SectionCard>

        {loading ? (

          <Stack alignItems="center" sx={{ py: 6 }}>
            <CircularProgress />
          </Stack>

        ) : transactions.length === 0 ? (

          <Box sx={{ textAlign: "center", py: 6 }}>
            <Typography color="text.secondary">
              No transactions yet
            </Typography>
          </Box>

        ) : (

          <>
            {transactions.map((tx) => (
              <TransactionRow
                key={tx.id}
                item={tx}
                onDelete={() => handleDelete(tx.id)}
              />
            ))}
          </>

        )}

      </SectionCard>

    </AppLayout>
  );
}