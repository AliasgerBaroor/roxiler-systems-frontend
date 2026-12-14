import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';

interface OwnerData {
  stores: {
    id: number;
    name: string;
    address: string;
    average_rating: number | null;
    total_ratings: number;
  }[];
  raters: {
    id: number;
    name: string;
    email: string;
    rating: number;
    store_name: string;
  }[];
}

export default function OwnerDashboard() {
  const [data, setData] = useState<OwnerData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/owner')
      .then((res) => setData(res.data))
      .catch((err) => setError(errorMessage(err)));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <>
      <h2>Dashboard</h2>

      {data.stores.length === 0 && <p>No store is linked to your account yet.</p>}

      <div className="stats">
        {data.stores.map((s) => (
          <div className="card stat" key={s.id}>
            <h3>{s.average_rating ?? '-'}</h3>
            <p>{s.name}</p>
            <small>{s.total_ratings} rating(s)</small>
          </div>
        ))}
      </div>

      <h3>Users who rated your store</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Store</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {data.raters.map((r) => (
            <tr key={`${r.id}-${r.store_name}`}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.store_name}</td>
              <td>{r.rating}</td>
            </tr>
          ))}
          {data.raters.length === 0 && (
            <tr>
              <td colSpan={4}>No ratings yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
