import { apiRequest } from "./client";

function getUserEmail() {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    throw new Error("No user email found");
  }
  return encodeURIComponent(email);
}

export function getCurrentUser() {
  return apiRequest(`/api/user/me?email=${getUserEmail()}`);
}

export function getTransactions() {
  return apiRequest(`/api/transactions?email=${getUserEmail()}`);
}