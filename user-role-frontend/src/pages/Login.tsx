import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email)    e.email    = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email format';
    if (!password) e.password = 'Password is required';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    try {
      await login(email, password);
      navigate('/');
    } catch {
      setApiError('Invalid email or password');
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f1f5f9',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#ffffff',
        padding: '2.5rem',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
      }}>
        <h2 style={{ textAlign: 'center', margin: 0, color: '#1e293b', fontSize: '1.8rem' }}>
          Login
        </h2>

        {apiError && (
          <div style={{ background: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: '6px', fontSize: '0.9rem' }}>
            {apiError}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontWeight: 600, color: '#475569', fontSize: '0.9rem' }}>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              padding: '0.7rem 1rem',
              border: errors.email ? '1px solid #ef4444' : '1px solid #cbd5e1',
              borderRadius: '6px',
              fontSize: '1rem',
              outline: 'none',
              background: '#f8fafc',
            }}
          />
          {errors.email && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.email}</span>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontWeight: 600, color: '#475569', fontSize: '0.9rem' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{
              padding: '0.7rem 1rem',
              border: errors.password ? '1px solid #ef4444' : '1px solid #cbd5e1',
              borderRadius: '6px',
              fontSize: '1rem',
              outline: 'none',
              background: '#f8fafc',
            }}
          />
          {errors.password && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.password}</span>}
        </div>

        <button type="submit" style={{
          padding: '0.8rem',
          background: '#3b82f6',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '1rem',
          fontWeight: 600,
          cursor: 'pointer',
          marginTop: '0.5rem',
        }}>
          Login
        </button>
      </form>
    </div>
  );
}