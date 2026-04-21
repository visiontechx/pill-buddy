import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const features = [
  { icon: '🚚', title: 'MedDelivery', desc: 'Order medicines online and get them delivered to your doorstep within hours.', link: '/meddelivery', color: '#6366f1' },
  { icon: '📦', title: 'MedSupply', desc: 'Manage your pharmacy\'s supply chain efficiently with real-time inventory tracking.', link: '/medsupply', color: '#8b5cf6' },
  { icon: '📊', title: 'MedManagement', desc: 'Comprehensive medicine management system for hospitals and pharmacies.', link: '/medmanagement', color: '#ec4899' },
  { icon: '🔔', title: 'PharmaNotify', desc: 'Get instant alerts for low stock, expiry dates, and important pharmacy updates.', link: '/pharmanotify', color: '#f59e0b' },
];

const stats = [
  { value: '50K+', label: 'Medicines Available' },
  { value: '1.2M+', label: 'Orders Delivered' },
  { value: '99.8%', label: 'Customer Satisfaction' },
  { value: '500+', label: 'Partner Pharmacies' },
];

const testimonials = [
  { name: 'Dr. Priya Sharma', role: 'Hospital Pharmacist', text: 'PillBuddy has completely transformed how we manage our pharmacy inventory. The real-time tracking is a game changer!', avatar: 'P' },
  { name: 'Rahul Mehta', role: 'Regular Customer', text: 'I love the MedDelivery feature. My medicines arrive within the hour and the app is so easy to use.', avatar: 'R' },
  { name: 'Aisha Khan', role: 'Medical Store Owner', text: 'The supply chain management tools have saved us thousands of rupees in waste reduction alone.', avatar: 'A' },
];

const Home = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139, 92, 246, 0.25) 0%, transparent 50%), #0f0f1a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '100px 24px 60px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '10%', right: '10%', width: '300px', height: '300px',
          borderRadius: '50%', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.15)',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', left: '5%', width: '200px', height: '200px',
          borderRadius: '50%', background: 'rgba(139, 92, 246, 0.06)', border: '1px solid rgba(139, 92, 246, 0.12)',
        }} />

        <div style={{ maxWidth: '900px', textAlign: 'center', animation: 'fadeInUp 0.8s ease-out' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: '50px', padding: '8px 20px', marginBottom: '32px',
          }}>
            <span style={{ fontSize: '14px', color: '#818cf8', fontWeight: '500' }}>🎉 India's #1 Medicine Management Platform</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: '900', lineHeight: '1.1', marginBottom: '24px',
            background: 'linear-gradient(135deg, #f1f1f1 0%, #818cf8 50%, #c4b5fd 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            fontFamily: "'Outfit', sans-serif",
          }}>
            Your Complete<br />Medicine Ecosystem
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2.5vw, 20px)', color: 'rgba(255,255,255,0.6)',
            lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px',
          }}>
            From ordering medicines to managing pharmacy inventory — PillBuddy is your all-in-one solution for healthcare supply chain management.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate(user ? '/dashboard' : '/signup')}
              style={{
                padding: '16px 36px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '14px', color: 'white', fontSize: '16px', fontWeight: '700',
                cursor: 'pointer', boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = '0 15px 40px rgba(99, 102, 241, 0.6)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.5)'; }}
            >
              {user ? '🚀 Go to Dashboard' : '🚀 Get Started Free'}
            </button>
            <button
              onClick={() => navigate('/meddelivery')}
              style={{
                padding: '16px 36px', background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)', borderRadius: '14px',
                color: '#f1f1f1', fontSize: '16px', fontWeight: '600',
                cursor: 'pointer', transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.06)'; e.target.style.borderColor = 'rgba(255,255,255,0.3)'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            >
              💊 Order Medicines
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px',
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px', padding: '40px',
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '16px' }}>
                <div style={{
                  fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '900', fontFamily: "'Outfit', sans-serif",
                  background: 'linear-gradient(135deg, #818cf8, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  marginBottom: '8px',
                }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', fontWeight: '500' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{
              display: 'inline-block', background: 'rgba(99, 102, 241, 0.12)',
              border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: '50px',
              padding: '6px 18px', fontSize: '13px', color: '#818cf8', fontWeight: '600', marginBottom: '16px',
            }}>Features</span>
            <h2 style={{
              fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800', color: '#f1f1f1',
              fontFamily: "'Outfit', sans-serif",
            }}>Everything You Need</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '12px', fontSize: '16px', maxWidth: '500px', margin: '12px auto 0' }}>
              A complete suite of tools to manage all aspects of your pharmaceutical operations
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {features.map((f, i) => (
              <Link key={i} to={f.link} style={{ textDecoration: 'none' }}>
                <div
                  className="feature-card"
                  style={{ cursor: 'pointer', height: '100%' }}
                >
                  <div style={{
                    width: '56px', height: '56px', background: `${f.color}20`,
                    border: `1px solid ${f.color}40`, borderRadius: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '28px', marginBottom: '20px',
                  }}>{f.icon}</div>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#f1f1f1', marginBottom: '12px' }}>{f.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '1.6', fontSize: '14px' }}>{f.desc}</p>
                  <div style={{ marginTop: '20px', color: f.color, fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Explore →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '800', color: '#f1f1f1',
            fontFamily: "'Outfit', sans-serif", marginBottom: '12px',
          }}>Loved by Healthcare Professionals</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '48px', fontSize: '15px' }}>Trusted by thousands of pharmacists and medical professionals across India</p>

          <div style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px', padding: '40px', marginBottom: '32px',
            transition: 'all 0.4s ease',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>⭐⭐⭐⭐⭐</div>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.7', fontStyle: 'italic', marginBottom: '28px' }}>
              "{testimonials[activeTestimonial].text}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <div style={{
                width: '48px', height: '48px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '700', color: 'white', fontSize: '18px',
              }}>{testimonials[activeTestimonial].avatar}</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: '700', color: '#f1f1f1' }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{testimonials[activeTestimonial].role}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? '24px' : '8px', height: '8px',
                borderRadius: '4px', border: 'none', cursor: 'pointer',
                background: i === activeTestimonial ? '#6366f1' : 'rgba(255,255,255,0.2)',
                transition: 'all 0.3s ease',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '40px 24px 100px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))',
            border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '28px',
            padding: '60px 40px', textAlign: 'center',
            boxShadow: '0 0 80px rgba(99, 102, 241, 0.15)',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>💊</div>
            <h2 style={{
              fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: '800', color: '#f1f1f1',
              fontFamily: "'Outfit', sans-serif", marginBottom: '16px',
            }}>Start Your Journey Today</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '36px', fontSize: '16px', maxWidth: '400px', margin: '0 auto 36px' }}>
              Join thousands of healthcare professionals who trust PillBuddy for their pharmaceutical operations
            </p>
            <button
              onClick={() => navigate(user ? '/meddelivery' : '/signup')}
              style={{
                padding: '16px 48px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '14px', color: 'white', fontSize: '17px', fontWeight: '700',
                cursor: 'pointer', boxShadow: '0 10px 35px rgba(99, 102, 241, 0.4)', transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = '0 20px 50px rgba(99, 102, 241, 0.5)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 10px 35px rgba(99, 102, 241, 0.4)'; }}
            >
              {user ? 'Order Medicines Now' : 'Sign Up — It\'s Free'}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontSize: '24px' }}>💊</span>
          <span style={{ fontSize: '20px', fontWeight: '800', background: 'linear-gradient(135deg, #818cf8, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>PillBuddy</span>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>© 2025 PillBuddy. Revolutionizing pharmaceutical management.</p>
      </footer>

      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

export default Home;
