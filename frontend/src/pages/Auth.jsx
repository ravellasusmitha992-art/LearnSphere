
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

import api from '../api';
import { useAuth } from '../AuthContext';

export default function Auth({ register = false }) {
  const [f, setF] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  const ch = (e) => {
    setF({ ...f, [e.target.name]: e.target.value });
  };

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setErr('');

    try {
      const { data } = await api.post(
        `/auth/${register ? 'register' : 'login'}`,
        f
      );

      login(data);
      nav('/');
    } catch (x) {
      setErr(
        x.response?.data?.message || 'Unable to connect to server'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-panel">
        <div className="auth-logo">
          <GraduationCap /> Learn<span>Sphere</span>
        </div>

        <p className="kicker">LEARNING MANAGEMENT PLATFORM</p>

        <h1>{register ? 'Create your account' : 'Welcome back'}</h1>

        <p className="muted">
          {register
            ? 'Start learning with a structured course experience.'
            : 'Sign in to continue your learning journey.'}
        </p>

        <form onSubmit={submit}>
          {register && (
            <label>
              Full name
              <input
                name="fullName"
                value={f.fullName}
                onChange={ch}
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={f.email}
              onChange={ch}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              minLength="8"
              value={f.password}
              onChange={ch}
              required
            />
          </label>

          {err && <p className="error">{err}</p>}

          <button className="primary full-btn" disabled={busy}>
            {busy
              ? 'Please wait...'
              : register
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <p className="auth-switch">
          {register
            ? 'Already have an account?'
            : 'New to LearnSphere?'}{' '}
          <Link to={register ? '/login' : '/register'}>
            {register ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </section>
    </div>
  );
}
