import { useEffect, useState } from 'react';
import api from '../api';

interface Stats {
  users: number;
  stores: number;
  ratings: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.get('/dashboard/admin').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <>
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="card stat">
          <h3>{stats.users}</h3>
          <p>Total users</p>
        </div>
        <div className="card stat">
          <h3>{stats.stores}</h3>
          <p>Total stores</p>
        </div>
        <div className="card stat">
          <h3>{stats.ratings}</h3>
          <p>Total ratings</p>
        </div>
      </div>
    </>
  );
}
