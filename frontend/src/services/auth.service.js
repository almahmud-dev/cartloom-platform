import { api } from "./api";

export const register = (body) =>
  api("/auth/register", { method: "POST", body });

export const login = (body) => api("/auth/login", { method: "POST", body });

export const refresh = () => api("/auth/refresh", { method: "POST" });

export const logout = () => api("/auth/logout", { method: "POST" });
