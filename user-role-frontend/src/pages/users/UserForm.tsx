import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import type { Role, UserFormData } from '../../types';

export default function UserForm() {
  const { id }          = useParams();
  const navigate        = useNavigate();
  const isEdit          = Boolean(id);
  const [roles, setRoles] = useState<Role[]>([]);
  const [form, setForm] = useState<UserFormData>({
    full_name: '', email: '', password: '', password_confirmation: '', role_id: null,
  });
  const [errors, setErrors]     = useState<Record<string, string[]>>({});
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    api.get('/roles').then((r) => setRoles(r.data));
    if (isEdit) api.get(`/users/${id}`).then((r) => setForm({ ...r.data, password: '', password_confirmation: '' }));
  }, [id]);

  const validateLocal = () => {
    const e: Record<string, string> = {};
    if (!form.full_name.trim()) e.full_name = 'Full name is required';
    if (!form.email.trim())     e.email     = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!isEdit || form.password) {
      if (form.password.length < 8) e.password = 'Minimum 8 characters';
      if (form.password !== form.password_confirmation) e.password_confirmation = 'Passwords do not match';
    }
    return e;
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const localErrs = validateLocal();
    if (Object.keys(localErrs).length) { setLocalErrors(localErrs); return; }
    setLocalErrors({});
    setErrors({});
    try {
      if (isEdit) await api.put(`/users/${id}`, form);
      else        await api.post('/users', form);
      navigate('/users');
    } catch (err: any) {
      if (err.response?.status === 422) setErrors(err.response.data.errors);
    }
  };

  const inputStyle = { display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', border: '1px solid #cbd5e1', borderRadius: '4px', boxSizing: 'border-box' as const };
  const errStyle   = { color: '#ef4444', fontSize: '0.8rem' };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px' }}>
      <h2>{isEdit ? 'Edit User' : 'Create User'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div>
          <label>Full Name</label>
          <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} style={inputStyle} />
          {(localErrors.full_name || errors.full_name) && <span style={errStyle}>{localErrors.full_name || errors.full_name?.[0]}</span>}
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
          {(localErrors.email || errors.email) && <span style={errStyle}>{localErrors.email || errors.email?.[0]}</span>}
        </div>
        <div>
          <label>Password {isEdit && '(leave blank to keep current)'}</label>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={inputStyle} />
          {(localErrors.password || errors.password) && <span style={errStyle}>{localErrors.password || errors.password?.[0]}</span>}
        </div>
        <div>
          <label>Confirm Password</label>
          <input type="password" value={form.password_confirmation} onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })} style={inputStyle} />
          {localErrors.password_confirmation && <span style={errStyle}>{localErrors.password_confirmation}</span>}
        </div>
        <div>
          <label>Assign Role</label>
          <select value={form.role_id ?? ''} onChange={(e) => setForm({ ...form, role_id: e.target.value ? Number(e.target.value) : null })} style={inputStyle}>
            <option value="">-- No Role --</option>
            {roles.map((r) => <option key={r.id} value={r.id}>{r.role_name}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>
            {isEdit ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={() => navigate('/users')} style={{ background: '#94a3b8', color: '#fff', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}