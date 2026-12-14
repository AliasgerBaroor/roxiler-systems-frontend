import { createContext, ReactNode, useContext, useState } from 'react';
import { Role, SessionUser } from '../types';

interface AuthValue {
  user: SessionUser | null;
  login: (token: string, user: SessionUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() =>
    JSON.parse(localStorage.getItem('user') || 'null')
  );

  function login(token: string, userData: SessionUser) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}

export const homeByRole: Record<Role, string> = {
  admin: '/admin',
  user: '/stores',
  owner: '/owner',
};
