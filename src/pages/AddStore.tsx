import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';
import Field from '../components/Field';
import { validateFields, validateName, validateEmail, validateAddress } from '../validate';
import { FieldChange } from '../types';
import type { FormEvent } from 'react';
import { User } from '../types';

const rules = {
  name: validateName,
  email: validateEmail,
  address: validateAddress,
};

const emptyForm = { name: '', email: '', address: '', ownerId: '' };

export default function AddStore() {
  const [form, setForm] = useState(emptyForm);
  const [owners, setOwners] = useState<User[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get('/users', { params: { role: 'owner' } }).then((res) => setOwners(res.data));
  }, []);

  function handleChange(e: FieldChange) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError('');
    setSuccess('');

    const found = validateFields(form, rules);
    setErrors(found);
    if (Object.keys(found).length) return;

    try {
      await api.post('/stores', { ...form, ownerId: form.ownerId || null });
      setSuccess('Store created');
      setForm(emptyForm);
    } catch (err) {
      setServerError(errorMessage(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={handleSubmit} noValidate>
      <h2>Add store</h2>
      {serverError && <p className="error">{serverError}</p>}
      {success && <p className="success">{success}</p>}
      <Field label="Name" error={errors.name}>
        <input name="name" value={form.name} onChange={handleChange} />
      </Field>
      <Field label="Email" error={errors.email}>
        <input name="email" type="email" value={form.email} onChange={handleChange} />
      </Field>
      <Field label="Address" error={errors.address}>
        <textarea name="address" rows={3} value={form.address} onChange={handleChange} />
      </Field>
      <Field label="Store owner">
        <select name="ownerId" value={form.ownerId} onChange={handleChange}>
          <option value="">No owner yet</option>
          {owners.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name} ({o.email})
            </option>
          ))}
        </select>
      </Field>
      <button type="submit">Create store</button>
    </form>
  );
}
