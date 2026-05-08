import { apiRequest } from "./client";

function getUserEmail() {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    throw new Error("No user email found");
  }
  return encodeURIComponent(email);
}

export function getBudgets() {
  return apiRequest(`/api/budgets?email=${getUserEmail()}`);
}

export function getBudgetById(id) {
  return apiRequest(`/api/budgets/${id}?email=${getUserEmail()}`);
}

export function createBudget(data) {
  const email = localStorage.getItem("userEmail");

  const params = new URLSearchParams({
    email,
    category: data.category,
    limitAmount: String(data.limitAmount),
  });

  return apiRequest(`/api/budgets?${params.toString()}`, {
    method: "POST",
  });
}

export function updateBudget(id, data) {
  const email = localStorage.getItem("userEmail");

  const params = new URLSearchParams({
    email,
    category: data.category,
    limitAmount: String(data.limitAmount),
  });

  return apiRequest(`/api/budgets/${id}?${params.toString()}`, {
    method: "PUT",
  });
}

export function deleteBudget(id) {
  return apiRequest(`/api/budgets/${id}?email=${getUserEmail()}`, {
    method: "DELETE",
  });
}