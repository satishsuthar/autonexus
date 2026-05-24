import { apiRequest } from "../../services/api";
import type { AuthSession, LoginResponse } from "../../types/auth";

export function login(email: string, password: string) {
  return apiRequest<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
}

export function demoLogin() {
  return apiRequest<LoginResponse>("/auth/demo-login", {
    method: "POST"
  });
}

export function register(input: {
  companyName: string;
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}) {
  return apiRequest<LoginResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export function getCurrentUser() {
  return apiRequest<AuthSession>("/auth/me");
}

export function logout() {
  return apiRequest<void>("/auth/logout", {
    method: "POST",
    skipJson: true
  });
}
