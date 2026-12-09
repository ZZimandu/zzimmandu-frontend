import axios from "axios";
import { redirect } from "next/navigation";

export const api = axios.create({
  baseURL: "/api/proxy",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const onLoginPage = window.location.pathname === "/login";
    if (err.response?.status === 401 && !onLoginPage) {
      redirect("/auth/login");
    }
    return Promise.reject(err);
  },
);
