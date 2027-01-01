import { api } from "./api";

export const getProducts = (params = {}) =>
  api(`/products?${new URLSearchParams(params)}`);

export const getProduct = (slug) =>
  api(`/products/${encodeURIComponent(slug)}`);

export const getBrands = () => api("/brands");
