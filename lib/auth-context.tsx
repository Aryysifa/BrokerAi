"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Role = "borrower" | "lender" | null;

interface User {
  name: string;
  email: string;
}

interface AuthContextValue {
  role: Role;
  user: User | null;
  isLoading: boolean;
  login: (role: "borrower" | "lender", name: string, email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  role: null,
  user: null,
  isLoading: true,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem("auth_role") as Role;
      const storedName = localStorage.getItem("auth_name");
      const storedEmail = localStorage.getItem("auth_email");
      if (storedRole && storedName && storedEmail) {
        setRole(storedRole);
        setUser({ name: storedName, email: storedEmail });
      }
    } catch {
      // localStorage unavailable
    }
    setIsLoading(false);
  }, []);

  const login = (r: "borrower" | "lender", name: string, email: string) => {
    localStorage.setItem("auth_role", r);
    localStorage.setItem("auth_name", name);
    localStorage.setItem("auth_email", email);
    setRole(r);
    setUser({ name, email });
  };

  const logout = () => {
    localStorage.removeItem("auth_role");
    localStorage.removeItem("auth_name");
    localStorage.removeItem("auth_email");
    setRole(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ role, user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
