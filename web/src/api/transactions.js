import { apiRequest } from "./client";

export function getTransactions() {
  return apiRequest("/api/transactions");
}

export function createTransaction(data) {
  return apiRequest("/api/transactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}