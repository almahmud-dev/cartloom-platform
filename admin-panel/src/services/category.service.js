import { authFetch } from "./authFetch";

export const getCategories = () => authFetch("/categories/all");

export const createCategory = (body) =>
  authFetch("/categories", { method: "POST", body });

export const updateCategory = (id, body) =>
  authFetch(`/categories/${id}`, { method: "PATCH", body });

export const deleteCategory = (id) =>
  authFetch(`/categories/${id}`, { method: "DELETE" });
