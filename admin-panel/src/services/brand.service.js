import { authFetch } from "./authFetch";

export const getBrands = () => authFetch("/brands/all");

export const createBrand = (body) =>
  authFetch("/brands", { method: "POST", body });

export const updateBrand = (id, body) =>
  authFetch(`/brands/${id}`, { method: "PATCH", body });

export const deleteBrand = (id) =>
  authFetch(`/brands/${id}`, { method: "DELETE" });
