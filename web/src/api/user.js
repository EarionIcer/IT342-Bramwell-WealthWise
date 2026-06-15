import { apiRequest } from "./client";

export function getProfile(email) {
  return apiRequest(`/api/user/me?email=${encodeURIComponent(email)}`);
}