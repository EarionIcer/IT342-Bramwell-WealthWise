import { apiRequest } from "./client";

export function getCurrentUser() {
  return apiRequest("/api/users/me");
}

export function getTransactions() {
  return apiRequest("/api/transactions");
}