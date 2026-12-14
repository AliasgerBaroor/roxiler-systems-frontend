import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { useAuth, homeByRole } from '../context/AuthContext';
import { AuthResponse } from '../types';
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

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e: FieldChange) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError('');

    const found = validateFields(form, rules);
    setErrors(found);
    if (Object.keys(found).length) return;

    try {
      const { data } = await api.post<AuthResponse>('/auth/signup', form);
      login(data.token, data.user);
      navigate(homeByRole[data.user.role]);
    } catch (err) {
      setServerError(errorMessage(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={handleSubmit} noValidate>
      <h2>Sign up</h2>
      {serverError && <p className="error">{serverError}</p>}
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
      <button type="submit">Sign up</button>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}
