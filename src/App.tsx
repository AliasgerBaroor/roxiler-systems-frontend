import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth, homeByRole } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminUserDetail from './pages/AdminUserDetail';
import AdminStores from './pages/AdminStores';
import AddUser from './pages/AddUser';
import AddStore from './pages/AddStore';
import StoreList from './pages/StoreList';
import OwnerDashboard from './pages/OwnerDashboard';

export default function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/users/new" element={<ProtectedRoute roles={['admin']}><AddUser /></ProtectedRoute>} />
          <Route path="/admin/users/:id" element={<ProtectedRoute roles={['admin']}><AdminUserDetail /></ProtectedRoute>} />
          <Route path="/admin/stores" element={<ProtectedRoute roles={['admin']}><AdminStores /></ProtectedRoute>} />
          <Route path="/admin/stores/new" element={<ProtectedRoute roles={['admin']}><AddStore /></ProtectedRoute>} />

          <Route path="/stores" element={<ProtectedRoute roles={['user']}><StoreList /></ProtectedRoute>} />
          <Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />
          <Route path="/password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to={user ? homeByRole[user.role] : '/login'} replace />} />
        </Routes>
      </main>
    </>
  );
}
