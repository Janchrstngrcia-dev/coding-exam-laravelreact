import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Welcome, {user?.full_name}!</h1>
      <p>Role: {user?.role?.role_name ?? 'No role assigned'}</p>
    </div>
  );
}