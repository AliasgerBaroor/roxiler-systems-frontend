import { useState } from 'react';
import api, { errorMessage } from '../api';
import Field from '../components/Field';
import { validateFields, validateName, validateEmail, validateAddress, validatePassword } from '../validate';
import { FieldChange } from '../types';
import type { FormEvent } from 'react';

const rules = {
  name: validateName,
  email: validateEmail,
  address: validateAddress,
  password: validatePassword,
};

const emptyForm = { name: '', email: '', address: '', password: '', role: 'user' };

export default function AddUser() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');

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
      await api.post('/users', form);
      setSuccess('User created');
      setForm(emptyForm);
    } catch (err) {
      setServerError(errorMessage(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={handleSubmit} noValidate>
      <h2>Add user</h2>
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
      <Field label="Password" error={errors.password}>
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </Field>
      <Field label="Role">
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="user">Normal user</option>
          <option value="admin">Admin</option>
          <option value="owner">Store owner</option>
        </select>
      </Field>
      <button type="submit">Create user</button>
    </form>
  );
}
