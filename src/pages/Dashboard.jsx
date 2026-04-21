import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, orders, cart, getCartTotal, logout } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
        <Navbar />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '20px' }}>
          <div style={{ fontSize: '64px' }}>🔐</div>
          <h2 style={{ color: '#f1f1f1', fontSize: '24px', fontWeight: '700' }}>Please login to access dashboard</h2>
          <Link to="/login" style={{
            textDecoration: 'none', padding: '12px 32px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '15px',
          }}>Sign In</Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return { bg: 'rgba(99, 102, 241, 0.15)', border: 'rgba(99, 102, 241, 0.3)', color: '#818cf8' };
      case 'Processing': return { bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.3)', color: '#fbbf24' };
      case 'Delivered': return { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.3)', color: '#34d399' };
      case 'Cancelled': return { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.3)', color: '#f87171' };
      default: return { bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)', color: '#f1f1f1' };
    }
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'orders', label: '📦 My Orders' },
    { id: 'profile', label: '👤 Profile' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 24px 80px' }}>
        {/* Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.15))',
          border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: '24px', padding: '36px',
          marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap',
        }}>
          <div style={{
            width: '72px', height: '72px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: '700', color: 'white', fontSize: '32px', flexShrink: 0,
          }}>{user.name?.[0]?.toUpperCase()}</div>
          <div style={{ flex: 1 }}>
            <h1 style={{
              fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: '800', color: '#f1f1f1',
              fontFamily: "'Outfit', sans-serif", marginBottom: '6px',
            }}>Welcome back, {user.name?.split(' ')[0]}! 👋</h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
              {user.email} · Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} style={{
            padding: '10px 20px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '10px', color: '#f87171', fontWeight: '600', cursor: 'pointer', fontSize: '14px',
          }}>Logout</button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '10px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer',
              fontSize: '14px', fontWeight: '600', transition: 'all 0.2s ease',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
              color: activeTab === tab.id ? 'white' : 'rgba(255,255,255,0.6)',
              boxShadow: activeTab === tab.id ? '0 4px 15px rgba(99, 102, 241, 0.3)' : 'none',
            }}>{tab.label}</button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
              {[
                { label: 'Total Orders', value: orders.length, icon: '📦', color: '#6366f1' },
                { label: 'Total Spent', value: `₹${orders.reduce((s, o) => s + o.total, 0).toLocaleString()}`, icon: '💰', color: '#10b981' },
                { label: 'Cart Items', value: cart.reduce((s, i) => s + i.quantity, 0), icon: '🛒', color: '#f59e0b' },
                { label: 'Cart Value', value: `₹${getCartTotal()}`, icon: '💳', color: '#8b5cf6' },
              ].map((s, i) => (
                <div key={i} className="stat-card">
                  <div style={{
                    width: '44px', height: '44px', background: `${s.color}20`,
                    border: `1px solid ${s.color}40`, borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px', marginBottom: '16px',
                  }}>{s.icon}</div>
                  <div style={{ fontSize: '28px', fontWeight: '800', color: s.color, fontFamily: "'Outfit', sans-serif", marginBottom: '4px' }}>{s.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <h2 style={{ color: '#f1f1f1', fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Quick Actions</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              {[
                { label: 'Order Medicines', icon: '🚚', link: '/meddelivery', color: '#6366f1' },
                { label: 'View Cart', icon: '🛒', link: '/cart', color: '#8b5cf6' },
                { label: 'Med Supply', icon: '📦', link: '/medsupply', color: '#ec4899' },
                { label: 'Notifications', icon: '🔔', link: '/pharmanotify', color: '#f59e0b' },
              ].map((a, i) => (
                <Link key={i} to={a.link} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.04)', border: `1px solid ${a.color}30`,
                    borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px',
                    transition: 'all 0.3s ease', cursor: 'pointer',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${a.color}15`; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    <span style={{ fontSize: '28px' }}>{a.icon}</span>
                    <span style={{ color: '#f1f1f1', fontWeight: '600', fontSize: '15px' }}>{a.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 style={{ color: '#f1f1f1', fontSize: '22px', fontWeight: '700', marginBottom: '24px' }}>My Orders</h2>
            {orders.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '60px', background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', marginBottom: '24px' }}>No orders yet</p>
                <Link to="/meddelivery" style={{
                  textDecoration: 'none', padding: '12px 28px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '12px', color: 'white', fontWeight: '700',
                }}>Start Shopping</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orders.map(order => {
                  const sc = getStatusColor(order.status);
                  return (
                    <div key={order.id} style={{
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
                      borderRadius: '20px', padding: '24px',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                        <div>
                          <div style={{ color: '#818cf8', fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>{order.id}</div>
                          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
                            {new Date(order.placedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '20px', fontWeight: '800', color: '#818cf8' }}>₹{order.total}</span>
                          <span style={{
                            background: sc.bg, border: `1px solid ${sc.border}`,
                            color: sc.color, borderRadius: '50px', padding: '4px 14px', fontSize: '12px', fontWeight: '700',
                          }}>{order.status}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {order.items.map((item, i) => (
                          <span key={i} style={{
                            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px', padding: '4px 10px', fontSize: '12px', color: 'rgba(255,255,255,0.6)',
                          }}>{item.emoji} {item.name} ×{item.quantity}</span>
                        ))}
                      </div>
                      {order.address && (
                        <div style={{ marginTop: '12px', color: 'rgba(255,255,255,0.35)', fontSize: '12px' }}>
                          📍 {order.address.address}, {order.address.city} - {order.address.pincode}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div style={{ maxWidth: '500px' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '24px', padding: '36px',
            }}>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div style={{
                  width: '88px', height: '88px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '36px', fontWeight: '700', color: 'white', margin: '0 auto 16px',
                  boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)',
                }}>{user.name?.[0]?.toUpperCase()}</div>
                <h2 style={{ color: '#f1f1f1', fontSize: '22px', fontWeight: '700' }}>{user.name}</h2>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', marginTop: '4px' }}>PillBuddy Member</p>
              </div>
              {[
                { label: 'Full Name', value: user.name, icon: '👤' },
                { label: 'Email Address', value: user.email, icon: '📧' },
                { label: 'Phone Number', value: user.phone || 'Not provided', icon: '📱' },
                { label: 'Member Since', value: new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), icon: '📅' },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: '14px', padding: '16px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                  <span style={{ fontSize: '20px', marginTop: '2px' }}>{f.icon}</span>
                  <div>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginBottom: '4px' }}>{f.label}</div>
                    <div style={{ color: '#f1f1f1', fontWeight: '600', fontSize: '15px' }}>{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
