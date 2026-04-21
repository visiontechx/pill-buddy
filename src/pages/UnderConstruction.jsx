import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const UnderConstruction = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', padding: '100px 24px 60px', textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 60%), #0f0f1a',
      }}>
        <div style={{ fontSize: '80px', marginBottom: '24px', animation: 'float 3s ease-in-out infinite' }}>🚧</div>
        <div style={{
          display: 'inline-block', background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: '50px', padding: '6px 20px', marginBottom: '24px',
        }}>
          <span style={{ color: '#fbbf24', fontSize: '13px', fontWeight: '700' }}>Coming Soon</span>
        </div>
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: '900', fontFamily: "'Outfit', sans-serif",
          background: 'linear-gradient(135deg, #f1f1f1, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: '16px',
        }}>Under Construction</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', maxWidth: '460px', lineHeight: '1.6', marginBottom: '40px' }}>
          We're building something amazing! This feature will be available very soon. Stay tuned for updates.
        </p>
        <Link to="/" style={{
          textDecoration: 'none', padding: '14px 36px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: '14px', color: 'white', fontWeight: '700', fontSize: '16px',
          boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
        }}>← Back to Home</Link>
      </div>
      <style>{`@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }`}</style>
    </div>
  );
};

export default UnderConstruction;
