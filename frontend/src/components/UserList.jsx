export default function UserList({ users = [], onDelete }) {
  if (!users.length) return <p>No users found.</p>;
  return (
    <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Email</th>
          <th>Admin</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u._id}>
            <td>{u.email}</td>
            <td>{u.isAdmin ? 'Yes' : 'No'}</td>
            <td><button onClick={() => onDelete(u._id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
