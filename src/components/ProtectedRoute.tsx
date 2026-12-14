import { Navigate } from 'react-router-dom';
import { useAuth, homeByRole } from '../context/AuthContext';
import type { ReactNode } from 'react';
import { Role } from '../types';

export default function ProtectedRoute({ roles, children }: { roles?: Role[]; children: ReactNode }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homeByRole[user.role]} replace />;

  return children;
}
