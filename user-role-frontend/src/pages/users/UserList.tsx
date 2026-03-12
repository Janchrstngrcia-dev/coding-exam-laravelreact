import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import type { User } from '../../types';

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = () => api.get('/users').then((r) => setUsers(r.data));
  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/users/${id}`);
    fetchUsers();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2>Users</h2>
        <Link to="/users/create"><button style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>+ New User</button></Link>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Full Name</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Email</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Role</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #e2e8f0' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>{user.full_name}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>{user.email}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>{user.role?.role_name ?? '—'}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/users/${user.id}/edit`}><button style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>Edit</button></Link>
                <button onClick={() => handleDelete(user.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}