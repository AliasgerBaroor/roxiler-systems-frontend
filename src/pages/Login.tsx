import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { useAuth, homeByRole } from '../context/AuthContext';
import { AuthResponse } from '../types';
import Field from '../components/Field';
import { FieldChange } from '../types';
import type { FormEvent } from 'react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e: FieldChange) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post<AuthResponse>('/auth/login', form);
      login(data.token, data.user);
      navigate(homeByRole[data.user.role]);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <form className="card narrow" onSubmit={handleSubmit}>
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <Field label="Email">
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </Field>
      <Field label="Password">
        <input name="password" type="password" value={form.password} onChange={handleChange} required />
      </Field>
      <button type="submit">Login</button>
      <p>
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </form>
  );
}
