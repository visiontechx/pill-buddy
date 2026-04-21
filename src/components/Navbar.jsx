import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const { user, logout, getCartCount, unreadCount, notifications, markNotifRead, markAllRead } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setShowNotif(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/meddelivery', label: 'MedDelivery' },
    { to: '/medsupply', label: 'MedSupply' },
    { to: '/medmanagement', label: 'MedManage' },
    { to: '/pharmanotify', label: 'PharmaNotify' },
  ];

  return (
    <nav style={{
      background: scrolled ? 'rgba(15, 15, 26, 0.95)' : 'rgba(15, 15, 26, 0.7)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '42px', height: '42px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
            }}>💊</div>
            <span style={{ fontSize: '22px', fontWeight: '800', background: 'linear-gradient(135deg, #818cf8, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              PillBuddy
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden-mobile">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} style={{
                textDecoration: 'none',
                padding: '8px 14px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: isActive(link.to) ? '600' : '500',
                color: isActive(link.to) ? '#818cf8' : 'rgba(255,255,255,0.7)',
                background: isActive(link.to) ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { if (!isActive(link.to)) { e.target.style.color = '#f1f1f1'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}}
              onMouseLeave={e => { if (!isActive(link.to)) { e.target.style.color = 'rgba(255,255,255,0.7)'; e.target.style.background = 'transparent'; }}}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hidden-mobile">
            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowNotif(!showNotif)}
                style={{
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px', padding: '9px', cursor: 'pointer', color: '#f1f1f1',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                }}
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', top: '-4px', right: '-4px',
                    background: '#ef4444', color: 'white', borderRadius: '50%',
                    width: '16px', height: '16px', fontSize: '10px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{unreadCount}</span>
                )}
              </button>
              {showNotif && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 12px)', right: 0,
                  width: '340px', background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '16px', boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                  zIndex: 1001, overflow: 'hidden',
                }}>
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '700', color: '#f1f1f1', fontSize: '15px' }}>Notifications</span>
                    <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: '#818cf8', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>Mark all read</button>
                  </div>
                  {notifications.map(n => (
                    <div key={n.id} onClick={() => markNotifRead(n.id)} style={{
                      padding: '14px 20px', display: 'flex', gap: '12px', cursor: 'pointer',
                      background: n.read ? 'transparent' : 'rgba(99, 102, 241, 0.06)',
                      borderBottom: '1px solid rgba(255,255,255,0.05)',
                      transition: 'background 0.2s',
                    }}>
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                        background: n.type === 'warning' ? 'rgba(245, 158, 11, 0.2)' : n.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px',
                      }}>
                        {n.type === 'warning' ? '⚠️' : n.type === 'success' ? '✅' : 'ℹ️'}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '13px', color: '#f1f1f1', marginBottom: '3px' }}>{n.title}</div>
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.4' }}>{n.msg}</div>
                        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{n.time}</div>
                      </div>
                      {!n.read && <div style={{ width: '8px', height: '8px', background: '#6366f1', borderRadius: '50%', marginLeft: 'auto', marginTop: '4px', flexShrink: 0 }} />}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" style={{
              textDecoration: 'none', background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px',
              padding: '9px', display: 'flex', alignItems: 'center', color: '#f1f1f1',
              position: 'relative',
            }}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getCartCount() > 0 && (
                <span style={{
                  position: 'absolute', top: '-6px', right: '-6px',
                  background: '#ef4444', color: 'white', borderRadius: '50%',
                  width: '18px', height: '18px', fontSize: '11px', fontWeight: '700',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{getCartCount()}</span>
              )}
            </Link>

            {/* Auth */}
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Link to="/dashboard" style={{
                  textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px',
                  background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: '10px', padding: '7px 14px',
                }}>
                  <div style={{
                    width: '28px', height: '28px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: '700', color: 'white',
                  }}>{user.name?.[0]?.toUpperCase()}</div>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#818cf8' }}>{user.name?.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} style={{
                  background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '10px', padding: '9px 16px', cursor: 'pointer', color: '#f87171',
                  fontSize: '13px', fontWeight: '600',
                }}>Logout</button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to="/login" style={{
                  textDecoration: 'none', padding: '9px 20px', border: '1px solid rgba(99, 102, 241, 0.5)',
                  borderRadius: '10px', color: '#818cf8', fontSize: '14px', fontWeight: '600',
                }}>Login</Link>
                <Link to="/signup" style={{
                  textDecoration: 'none', padding: '9px 20px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '10px', color: 'white', fontSize: '14px', fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
                }}>Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="show-mobile">
            <Link to="/cart" style={{
              textDecoration: 'none', color: '#f1f1f1', position: 'relative', display: 'flex',
            }}>
              <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getCartCount() > 0 && (
                <span style={{
                  position: 'absolute', top: '-6px', right: '-6px', background: '#ef4444',
                  color: 'white', borderRadius: '50%', width: '16px', height: '16px',
                  fontSize: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{getCartCount()}</span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '10px', padding: '8px', cursor: 'pointer', color: '#f1f1f1',
              display: 'flex', alignItems: 'center',
            }}>
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          background: 'rgba(15, 15, 26, 0.98)', borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '16px 24px 24px',
        }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={{
              textDecoration: 'none', display: 'block', padding: '12px 0',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              color: isActive(link.to) ? '#818cf8' : 'rgba(255,255,255,0.8)',
              fontWeight: isActive(link.to) ? '600' : '500',
              fontSize: '15px',
            }}>
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {user ? (
              <>
                <Link to="/dashboard" style={{
                  textDecoration: 'none', textAlign: 'center', padding: '12px',
                  background: 'rgba(99, 102, 241, 0.15)', borderRadius: '10px',
                  color: '#818cf8', fontWeight: '600',
                }}>Dashboard</Link>
                <button onClick={handleLogout} style={{
                  background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '10px', padding: '12px', cursor: 'pointer', color: '#f87171', fontWeight: '600',
                }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" style={{
                  textDecoration: 'none', textAlign: 'center', padding: '12px',
                  border: '1px solid rgba(99, 102, 241, 0.5)', borderRadius: '10px',
                  color: '#818cf8', fontWeight: '600',
                }}>Login</Link>
                <Link to="/signup" style={{
                  textDecoration: 'none', textAlign: 'center', padding: '12px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '10px', color: 'white', fontWeight: '600',
                }}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 901px) { .show-mobile { display: none !important; } }
      `}</style>
    </nav>
  );
};

export default Navbar;
