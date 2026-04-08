import type { User } from "@supabase/supabase-js";

const LOCAL_ADMIN_SESSION_KEY = "spice-garden-local-admin-session";

export const LOCAL_ADMIN_EMAIL = "your_email@example.com";
export const LOCAL_ADMIN_PASSWORD = "Admin@123";

export const isLocalAdminEnabled = () => {
  if (typeof window === "undefined") return false;
  return window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
};

export const matchesLocalAdminCredentials = (email: string, password: string) =>
  email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL && password === LOCAL_ADMIN_PASSWORD;

export const saveLocalAdminSession = () => {
  if (!isLocalAdminEnabled()) return;
  localStorage.setItem(LOCAL_ADMIN_SESSION_KEY, "true");
};

export const clearLocalAdminSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(LOCAL_ADMIN_SESSION_KEY);
};

export const hasLocalAdminSession = () => {
  if (!isLocalAdminEnabled()) return false;
  return localStorage.getItem(LOCAL_ADMIN_SESSION_KEY) === "true";
};

export const getLocalAdminUser = (): User | null => {
  if (!hasLocalAdminSession()) return null;

  return {
    id: "local-admin",
    app_metadata: { provider: "local-dev" },
    user_metadata: { full_name: "Local Admin" },
    aud: "authenticated",
    created_at: new Date(0).toISOString(),
    email: LOCAL_ADMIN_EMAIL,
  } as User;
};
