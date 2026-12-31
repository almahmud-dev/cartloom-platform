import { authFetch } from "./authFetch";

export function uploadImage(file) {
  const body = new FormData();
  body.append("image", file);

  return authFetch("/uploads", { method: "POST", body });
}
