import { isValidToken } from "./jwt";

export function getToken() {
  return localStorage.getItem("token");
}

export function setToken(token) {
  localStorage.setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
}

export function isAuthenticated() {
  const token = getToken();

  if (!token || !isValidToken(token)) {
    clearToken();
    return false;
  }

  return true;
}