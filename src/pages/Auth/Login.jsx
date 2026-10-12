import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '@/styles/Login.css';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Sign in - Dracoola Multimedia';
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setProcessing(true);
    setError('');

    // Simulasi login / API call
    setTimeout(() => {
      setProcessing(false);
      // Di sini nanti bisa dihubungkan ke API Laravel: axios.post('http://localhost:8000/api/login', { email, password })
      navigate('/');
    }, 600);
  }

  return (
    <div className="auth-page-container">
      <div className="frame">
        <div className="brand">
          <div className="brand__glow"></div>

          <svg className="corner corner--tl" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 44C2 20 20 2 44 2" stroke="#c9a24a" strokeWidth="1.2" />
            <path d="M2 30C2 14 14 2 30 2" stroke="#c9a24a" strokeWidth="1" />
            <circle cx="2" cy="44" r="2.5" fill="#c9a24a" />
          </svg>
          <svg className="corner corner--br" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 44C2 20 20 2 44 2" stroke="#c9a24a" strokeWidth="1.2" />
            <path d="M2 30C2 14 14 2 30 2" stroke="#c9a24a" strokeWidth="1" />
            <circle cx="2" cy="44" r="2.5" fill="#c9a24a" />
          </svg>

          <div className="wordmark">
            <Link to="/">
              <img 
                src="/images/logo.png" 
                alt="Dracoola Logo"
              />
            </Link>
          </div>
          <p className="brand__tagline">Immortalize your site — domain &amp; hosting yang selalu hidup.</p>
        </div>

        <div className="form-side">
          <h1>Sign in</h1>
          <p className="lead">Masukkan email dan kata sandi Anda.</p>

          {error && <div className="status-message">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <div className="control">
                <input
                  id="email"
                  type="email"
                  placeholder="nama@contoh.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="control">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-pass"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M6.5 6.7C4 8.3 1.5 12 1.5 12s3.5 7 10.5 7c2 0 3.7-.5 5.1-1.3M17.9 17.9C20.4 16.3 22.5 12 22.5 12S19.5 5.6 13 5.1" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="row-between">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="checkbox">
                  <svg viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5L4 7.5L8.5 2" stroke="#1a1408" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                Ingat saya
              </label>
              <Link to="/forgot-password" className="link">
                Lupa kata sandi?
              </Link>
            </div>

            <button type="submit" className="submit" disabled={processing}>
              {processing ? 'Memproses…' : 'Log in'}
            </button>
          </form>

          <p className="footline">
            Belum punya akun? <Link to="/register" className="link">Daftar sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
