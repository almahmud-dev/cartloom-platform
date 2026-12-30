import { api } from "./api";

export const login = (body) =>
  api("/auth/admin/login", { method: "POST", body });

export const refresh = () => api("/auth/admin/refresh", { method: "POST" });

export const logout = () => api("/auth/admin/logout", { method: "POST" });
