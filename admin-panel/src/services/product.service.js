import { authFetch } from "./authFetch";

export const getProducts = (params) =>
  authFetch(`/products/admin/all?${new URLSearchParams(params)}`);

export const getProduct = (id) => authFetch(`/products/admin/${id}`);

export const getProductStats = () => authFetch("/products/admin/stats");

export const createProduct = (body) =>
  authFetch("/products", { method: "POST", body });

export const updateProduct = (id, body) =>
  authFetch(`/products/${id}`, { method: "PATCH", body });

export const deleteProduct = (id) =>
  authFetch(`/products/${id}`, { method: "DELETE" });
