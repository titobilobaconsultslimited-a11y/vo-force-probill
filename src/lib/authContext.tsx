// Authentication Context
"use client";

import { createContext, useContext, useEffect, useState } from "react";

export interface User {
  id: number;
  email: string;
  fullName: string;
}

export interface Company {
  id: number;
  name: string;
}

export interface AuthContextType {
  user: User | null;
  company: Company | null;
  token: string | null;
  isLoading: boolean;
  login: (user: User, company: Company, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedCompany = localStorage.getItem("company");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedCompany && savedToken) {
      setUser(JSON.parse(savedUser));
      setCompany(JSON.parse(savedCompany));
      setToken(savedToken);
    }
    setIsLoading(false);
  }, []);

  const login = (user: User, company: Company, token: string) => {
    setUser(user);
    setCompany(company);
    setToken(token);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("company", JSON.stringify(company));
    localStorage.setItem("token", token);
  };

  const logout = () => {
    setUser(null);
    setCompany(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("company");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        company,
        token,
        isLoading,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
