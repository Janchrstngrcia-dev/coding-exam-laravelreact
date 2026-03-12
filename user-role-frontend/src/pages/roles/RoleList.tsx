import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import type { Role } from '../../types';

export default function RoleList() {
  const [roles, setRoles] = useState<Role[]>([]);

  const fetchRoles = () => api.get('/roles').then((r) => setRoles(r.data));

  useEffect(() => { fetchRoles(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this role?')) return;
    await api.delete(`/roles/${id}`);
    fetchRoles();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2>Roles</h2>
        <Link to="/roles/create"><button style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>+ New Role</button></Link>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Role Name</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Description</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>{role.role_name}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>{role.description}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/roles/${role.id}/edit`}><button style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>Edit</button></Link>
                <button onClick={() => handleDelete(role.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}