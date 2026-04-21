import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const result = login(email, password);
      setLoading(false);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    }, 800);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '100px 24px 60px',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 80% 30%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), #0f0f1a',
      }}>
        <div style={{
          width: '100%', maxWidth: '440px',
          background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '28px',
          padding: '48px 40px', animation: 'fadeInUp 0.6s ease-out',
          boxShadow: '0 25px 80px rgba(0,0,0,0.4)',
        }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              width: '72px', height: '72px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '36px', margin: '0 auto 20px', boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)',
            }}>💊</div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#f1f1f1', marginBottom: '6px', fontFamily: "'Outfit', sans-serif" }}>
              Welcome Back
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px' }}>Sign in to your PillBuddy account</p>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.25)',
              borderRadius: '10px', padding: '12px 16px', marginBottom: '20px',
              color: '#f87171', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pill-input"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pill-input"
                  placeholder="••••••••"
                  required
                  style={{ paddingRight: '60px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer',
                    fontSize: '13px', fontWeight: '600',
                  }}
                >{showPassword ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginTop: '-10px' }}>
              <Link to="/forgot-password" style={{ color: '#818cf8', fontSize: '13px', fontWeight: '500', textDecoration: 'none' }}>
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '14px', background: loading ? 'rgba(99, 102, 241, 0.5)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontSize: '16px', fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 8px 25px rgba(99, 102, 241, 0.4)',
              }}
            >
              {loading ? '⏳ Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '28px', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color: '#818cf8', fontWeight: '600', textDecoration: 'none' }}>
              Create one free
            </Link>
          </div>

          {/* Demo creds hint */}
          <div style={{
            marginTop: '24px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.2)',
            borderRadius: '10px', padding: '12px 16px', textAlign: 'center',
          }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginBottom: '6px' }}>New here? Create an account to get started.</p>
            <p style={{ color: '#818cf8', fontSize: '12px', fontWeight: '500' }}>Or <Link to="/signup" style={{ color: '#818cf8', textDecoration: 'underline' }}>sign up</Link> in seconds.</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

export default Login;
