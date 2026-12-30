import { api } from "./api";
import { refresh } from "./auth.service";

// access token 15 minute e expire hoy, tai prottek bar notun token nichi
async function withToken(path, options = {}) {
  const { data } = await refresh();
  return api(path, { ...options, token: data.accessToken });
}

export const getStaff = () => withToken("/users?role=staff");

export const createStaff = (body) =>
  withToken("/users/staff", { method: "POST", body });

export const setStaffStatus = (id, isActive) =>
  withToken(`/users/${id}/status`, { method: "PATCH", body: { isActive } });
