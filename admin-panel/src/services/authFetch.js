import { api } from "./api";
import { refresh } from "./auth.service";

export async function authFetch(path, options = {}) {
  const { data } = await refresh();
  return api(path, { ...options, token: data.accessToken });
}
