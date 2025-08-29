import { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import UserList from '../components/UserList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.isAdmin) return;
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await API.get('/users');
        setUsers(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await API.delete(`/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <p>Welcome {user?.email || 'user'}</p>
      <button onClick={logout}>Logout</button>

      {user?.isAdmin ? (
        <section>
          <h2>Users</h2>
          {loading ? <p>Loading users...</p> : <UserList users={users} onDelete={handleDelete} />}
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </section>
      ) : (
        <p>You are not an admin.</p>
      )}
    </div>
  );
}
