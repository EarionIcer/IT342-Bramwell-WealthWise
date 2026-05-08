import { apiRequest } from "./client";

function getUserEmail() {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    throw new Error("No user email found");
  }
  return encodeURIComponent(email);
}

export function getTransactions() {
  return apiRequest(`/api/transactions?email=${getUserEmail()}`);
}

export function getTransactionById(id) {
  return apiRequest(`/api/transactions/${id}?email=${getUserEmail()}`);
}

export function createTransaction(data) {
  return apiRequest(`/api/transactions?email=${getUserEmail()}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteTransaction(id) {
  return apiRequest(`/api/transactions/${id}?email=${getUserEmail()}`, {
    method: "DELETE",
  });
}