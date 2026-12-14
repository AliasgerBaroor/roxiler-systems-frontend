import { useState } from 'react';
import api, { errorMessage } from '../api';
import Field from '../components/Field';
import { validatePassword } from '../validate';
import { FieldChange } from '../types';
import type { FormEvent } from 'react';

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(e: FieldChange) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const problem = validatePassword(form.newPassword);
    if (problem) return setError(problem);

    try {
      const { data } = await api.patch('/auth/password', form);
      setSuccess(data.message);
      setForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={handleSubmit}>
      <h2>Update password</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <Field label="Current password">
        <input name="currentPassword" type="password" value={form.currentPassword} onChange={handleChange} required />
      </Field>
      <Field label="New password">
        <input name="newPassword" type="password" value={form.newPassword} onChange={handleChange} required />
      </Field>
      <button type="submit">Update</button>
    </form>
  );
}
