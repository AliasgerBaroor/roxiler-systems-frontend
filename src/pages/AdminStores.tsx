import { useEffect, useState } from 'react';
import api from '../api';
import SortHeader from '../components/SortHeader';
import { FieldChange } from '../types';
import { Sort, Store } from '../types';

export default function AdminStores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState<Sort>({ by: 'name', order: 'asc' });

  useEffect(() => {
    const timer = setTimeout(() => {
      api
        .get('/stores', { params: { ...filters, sortBy: sort.by, order: sort.order } })
        .then((res) => setStores(res.data));
    }, 300);
    return () => clearTimeout(timer);
  }, [filters, sort]);

  function handleFilter(e: FieldChange) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <>
      <h2>Stores</h2>
      <div className="filters">
        <input name="name" placeholder="Filter by name" value={filters.name} onChange={handleFilter} />
        <input name="email" placeholder="Filter by email" value={filters.email} onChange={handleFilter} />
        <input name="address" placeholder="Filter by address" value={filters.address} onChange={handleFilter} />
      </div>

      <table>
        <thead>
          <tr>
            <SortHeader label="Name" field="name" sort={sort} onSort={setSort} />
            <SortHeader label="Email" field="email" sort={sort} onSort={setSort} />
            <SortHeader label="Address" field="address" sort={sort} onSort={setSort} />
            <SortHeader label="Rating" field="rating" sort={sort} onSort={setSort} />
          </tr>
        </thead>
        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.rating ?? 'No ratings'}</td>
            </tr>
          ))}
          {stores.length === 0 && (
            <tr>
              <td colSpan={4}>No stores found</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
