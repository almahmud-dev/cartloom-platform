"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as authService from "../services/auth.service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    authService
      .refresh()
      .then((res) => setUser(res.data.user))
      .catch(() => router.replace("/login"));
  }, [router]);

  async function logout() {
    await authService.logout();
    router.replace("/login");
  }

  const can = (permission) =>
    !permission || user.permissions.includes(permission);

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <AuthContext.Provider value={{ user, logout, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
