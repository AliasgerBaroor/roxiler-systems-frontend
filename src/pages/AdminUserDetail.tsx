import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { User } from '../types';

export default function AdminUserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="card narrow">
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Address:</strong> {user.address}</p>
      <p><strong>Role:</strong> {user.role}</p>
      {user.role === 'owner' && (
        <p><strong>Store rating:</strong> {user.rating ?? 'No ratings yet'}</p>
      )}
      <Link to="/admin/users">Back to users</Link>
    </div>
  );
}
