import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={{ padding: '1rem', background: '#1e293b', color: '#fff', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
      <Link to="/users" style={{ color: '#fff', textDecoration: 'none' }}>Users</Link>
      <Link to="/roles" style={{ color: '#fff', textDecoration: 'none' }}>Roles</Link>
      <span style={{ marginLeft: 'auto' }}>Welcome, <strong>{user?.full_name}</strong></span>
      <button onClick={handleLogout} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
        Logout
      </button>
    </nav>
  );
}