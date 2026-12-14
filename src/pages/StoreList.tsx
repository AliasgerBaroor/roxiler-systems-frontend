import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';
import SortHeader from '../components/SortHeader';
import { FieldChange } from '../types';
import { Sort, Store } from '../types';

function RatingCell({ store, onSaved }: { store: Store; onSaved: () => void }) {
  const [value, setValue] = useState(store.my_rating ? String(store.my_rating) : '');
  const [error, setError] = useState('');

  async function handleSave() {
    setError('');
    try {
      await api.post('/ratings', { storeId: store.id, rating: Number(value) });
      onSaved();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="rating-cell">
      <select value={value} onChange={(e) => setValue(e.target.value)}>
        <option value="">Rate</option>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
      <button disabled={!value} onClick={handleSave}>
        {store.my_rating ? 'Update' : 'Submit'}
      </button>
      {error && <small className="error">{error}</small>}
    </div>
  );
}

export default function StoreList() {
  const [stores, setStores] = useState<Store[]>([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [sort, setSort] = useState<Sort>({ by: 'name', order: 'asc' });

  function loadStores() {
    return api
      .get('/stores', { params: { ...search, sortBy: sort.by, order: sort.order } })
      .then((res) => setStores(res.data));
  }

  useEffect(() => {
    const timer = setTimeout(loadStores, 300);
    return () => clearTimeout(timer);
  }, [search, sort]);

  function handleSearch(e: FieldChange) {
    setSearch({ ...search, [e.target.name]: e.target.value });
  }

  return (
    <>
      <h2>Stores</h2>
      <div className="filters">
        <input name="name" placeholder="Search by name" value={search.name} onChange={handleSearch} />
        <input name="address" placeholder="Search by address" value={search.address} onChange={handleSearch} />
      </div>

      <table>
        <thead>
          <tr>
            <SortHeader label="Store" field="name" sort={sort} onSort={setSort} />
            <SortHeader label="Address" field="address" sort={sort} onSort={setSort} />
            <SortHeader label="Overall rating" field="rating" sort={sort} onSort={setSort} />
            <th>Your rating</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.rating ?? 'No ratings'}</td>
              <td>{s.my_rating ?? '-'}</td>
              <td>
                <RatingCell key={`${s.id}-${s.my_rating}`} store={s} onSaved={loadStores} />
              </td>
            </tr>
          ))}
          {stores.length === 0 && (
            <tr>
              <td colSpan={5}>No stores found</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
