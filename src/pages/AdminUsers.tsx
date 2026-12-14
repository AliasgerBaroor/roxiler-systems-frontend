import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import SortHeader from '../components/SortHeader';
import { FieldChange } from '../types';
import { Sort, User } from '../types';

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState<Sort>({ by: 'name', order: 'asc' });

  useEffect(() => {
    const timer = setTimeout(() => {
      api
        .get('/users', { params: { ...filters, sortBy: sort.by, order: sort.order } })
        .then((res) => setUsers(res.data));
    }, 300);
    return () => clearTimeout(timer);
  }, [filters, sort]);

  function handleFilter(e: FieldChange) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <>
      <h2>Users</h2>
      <div className="filters">
        <input name="name" placeholder="Filter by name" value={filters.name} onChange={handleFilter} />
        <input name="email" placeholder="Filter by email" value={filters.email} onChange={handleFilter} />
        <input name="address" placeholder="Filter by address" value={filters.address} onChange={handleFilter} />
        <select name="role" value={filters.role} onChange={handleFilter}>
          <option value="">All roles</option>
          <option value="admin">Admin</option>
          <option value="user">Normal user</option>
          <option value="owner">Store owner</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <SortHeader label="Name" field="name" sort={sort} onSort={setSort} />
            <SortHeader label="Email" field="email" sort={sort} onSort={setSort} />
            <SortHeader label="Address" field="address" sort={sort} onSort={setSort} />
            <SortHeader label="Role" field="role" sort={sort} onSort={setSort} />
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
              <td>
                <Link to={`/admin/users/${u.id}`}>View</Link>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={5}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
