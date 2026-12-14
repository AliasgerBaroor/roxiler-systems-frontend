
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, homeByRole } from '../context/AuthContext';
import { Role } from '../types';

const links: Record<Role, { to: string; label: string }[]> = {
  admin: [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/stores', label: 'Stores' },
    { to: '/admin/users/new', label: 'Add User' },
    { to: '/admin/stores/new', label: 'Add Store' },
  ],
  user: [{ to: '/stores', label: 'Stores' }],
  owner: [{ to: '/owner', label: 'Dashboard' }],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link to={user ? homeByRole[user.role] : '/login'} className="brand">
        Store Ratings
      </Link>

      {user && (
        <nav className="nav-links">
          {links[user.role].map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
          <Link to="/password">Password</Link>
          <button className="link-button" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      )}
    </header>
  );
}
