import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import type { RoleFormData } from '../../types';

export default function RoleForm() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const isEdit       = Boolean(id);
  const [form, setForm] = useState<RoleFormData>({ role_name: '', description: '' });
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (isEdit) api.get(`/roles/${id}`).then((r) => setForm(r.data));
  }, [id]);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    try {
      if (isEdit) await api.put(`/roles/${id}`, form);
      else        await api.post('/roles', form);
      navigate('/roles');
    } catch (err: any) {
      if (err.response?.status === 422) setErrors(err.response.data.errors);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px' }}>
      <h2>{isEdit ? 'Edit Role' : 'Create Role'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div>
          <label>Role Name</label>
          <input value={form.role_name} onChange={(e) => setForm({ ...form, role_name: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', border: '1px solid #cbd5e1', borderRadius: '4px', boxSizing: 'border-box' }} />
          {errors.role_name && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.role_name[0]}</span>}
        </div>
        <div>
          <label>Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', border: '1px solid #cbd5e1', borderRadius: '4px', boxSizing: 'border-box', minHeight: '80px' }} />
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>
            {isEdit ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={() => navigate('/roles')} style={{ background: '#94a3b8', color: '#fff', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}