import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signup } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match'); return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters'); return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = signup(formData);
      setLoading(false);
      if (result.success) navigate('/dashboard');
      else setError(result.error);
    }, 800);
  };

  const fields = [
    { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name', icon: '👤' },
    { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@example.com', icon: '📧' },
    { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX', icon: '📱' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '100px 24px 60px',
        background: 'radial-gradient(ellipse at 70% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 20% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), #0f0f1a',
      }}>
        <div style={{
          width: '100%', maxWidth: '480px',
          background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '28px',
          padding: '48px 40px', animation: 'fadeInUp 0.6s ease-out',
          boxShadow: '0 25px 80px rgba(0,0,0,0.4)',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              width: '72px', height: '72px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '36px', margin: '0 auto 20px', boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)',
            }}>💊</div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#f1f1f1', marginBottom: '6px', fontFamily: "'Outfit', sans-serif" }}>
              Create Account
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px' }}>Join thousands of healthcare professionals</p>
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

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {fields.map(f => (
              <div key={f.name}>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  {f.label}
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>{f.icon}</span>
                  <input
                    type={f.type}
                    name={f.name}
                    value={formData[f.name]}
                    onChange={handleChange}
                    className="pill-input"
                    placeholder={f.placeholder}
                    required
                    style={{ paddingLeft: '44px' }}
                  />
                </div>
              </div>
            ))}

            {/* Password */}
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="pill-input"
                  placeholder="Min 6 characters"
                  required
                  style={{ paddingLeft: '44px', paddingRight: '60px' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                }}>{showPassword ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>✅</span>
                <input
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="pill-input"
                  placeholder="Repeat your password"
                  required
                  style={{ paddingLeft: '44px', paddingRight: '60px' }}
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{
                  position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                }}>{showConfirm ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            {/* Password strength */}
            {formData.password && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Password strength</span>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: formData.password.length >= 10 ? '#10b981' : formData.password.length >= 6 ? '#f59e0b' : '#ef4444' }}>
                    {formData.password.length >= 10 ? 'Strong' : formData.password.length >= 6 ? 'Medium' : 'Weak'}
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${Math.min(100, formData.password.length * 8)}%`,
                    background: formData.password.length >= 10 ? 'linear-gradient(90deg, #059669, #10b981)' : formData.password.length >= 6 ? 'linear-gradient(90deg, #d97706, #f59e0b)' : 'linear-gradient(90deg, #dc2626, #ef4444)',
                  }} />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '8px', padding: '14px',
                background: loading ? 'rgba(99, 102, 241, 0.5)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontSize: '16px', fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 8px 25px rgba(99, 102, 241, 0.4)',
              }}
            >
              {loading ? '⏳ Creating account...' : '✨ Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '28px', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#818cf8', fontWeight: '600', textDecoration: 'none' }}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

export default Signup;
