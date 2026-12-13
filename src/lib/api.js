export const CONTACT_API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/contact/";

export const API_ROOT = CONTACT_API_URL.replace(/\/contact\/?$/, "");

export const AUTH_LOGIN_URL = `${API_ROOT}/auth/login/`;
export const AUTH_ME_URL = `${API_ROOT}/auth/me/`;

export function contactDetailUrl(id) {
  return `${CONTACT_API_URL.replace(/\/$/, "")}/${id}/`;
}
