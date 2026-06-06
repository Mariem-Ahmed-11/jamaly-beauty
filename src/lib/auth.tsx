import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';

type User = { name?: string; email: string; isAdmin?: boolean } | null;

type AuthContext = {
  user: User;
  register: (name: string | undefined, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContext | undefined>(undefined);

const USERS_KEY = 'jamaly_users_v1';
const CURRENT_KEY = 'jamaly_current_v1';

function readUsers(): Array<{ name?: string; email: string; password: string; isAdmin?: boolean }> {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function writeUsers(users: Array<{ name?: string; email: string; password: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CURRENT_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  const register = async (name: string | undefined, email: string, password: string, isAdmin = false) => {
    const users = readUsers();
    if (users.find((u) => u.email === email)) throw new Error('Email already registered');
    users.push({ name, email, password, isAdmin });
    writeUsers(users);
    const su: User = { name, email, isAdmin };
    localStorage.setItem(CURRENT_KEY, JSON.stringify(su));
    setUser(su);
    // small delay to mimic async
    await new Promise((r) => setTimeout(r, 200));
  };

  const login = async (email: string, password: string) => {
    const users = readUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    const su: User = { name: found.name, email: found.email, isAdmin: !!found.isAdmin };
    localStorage.setItem(CURRENT_KEY, JSON.stringify(su));
    setUser(su);
    await new Promise((r) => setTimeout(r, 150));
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_KEY);
    setUser(null);
    navigate({ to: '/' });
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export type { User };
