import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const defaultAlerts = [
  { id: 1, type: 'expiry', medicine: 'Amoxicillin 250mg', message: 'Expires in 30 days (Mar 20, 2026)', severity: 'warning', read: false, time: '2 hours ago' },
  { id: 2, type: 'stock', medicine: 'Ibuprofen 200mg', message: 'Stock critically low — only 8 units remaining', severity: 'critical', read: false, time: '5 hours ago' },
  { id: 3, type: 'order', medicine: 'Paracetamol 500mg', message: 'Restock order #ORD-5891 delivered successfully', severity: 'success', read: false, time: '1 day ago' },
  { id: 4, type: 'recall', medicine: 'Cetirizine 10mg', message: 'Batch BT-2204 under quality review', severity: 'warning', read: true, time: '2 days ago' },
  { id: 5, type: 'stock', medicine: 'Amoxicillin 250mg', message: 'Stock below threshold (45/50 minimum)', severity: 'warning', read: true, time: '3 days ago' },
  { id: 6, type: 'order', medicine: 'Vitamin C 500mg', message: 'Auto-reorder placed with NutriPharm', severity: 'info', read: true, time: '4 days ago' },
];

const PharmaNotify = () => {
  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem('pillbuddy_pharma_alerts');
    return saved ? JSON.parse(saved) : defaultAlerts;
  });
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ medicine: '', message: '', type: 'stock', severity: 'warning' });
  const { showToast } = useApp();

  const save = (data) => { setAlerts(data); localStorage.setItem('pillbuddy_pharma_alerts', JSON.stringify(data)); };

  const markRead = (id) => save(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  const markAllRead = () => save(alerts.map(a => ({ ...a, read: true })));
  const deleteAlert = (id) => { save(alerts.filter(a => a.id !== id)); showToast('Alert removed', 'success'); };

  const handleAdd = () => {
    if (!form.medicine || !form.message) { showToast('Fill all fields', 'error'); return; }
    const newAlert = { id: Date.now(), ...form, read: false, time: 'Just now' };
    save([newAlert, ...alerts]);
    showToast('Alert created', 'success');
    setShowAdd(false);
    setForm({ medicine: '', message: '', type: 'stock', severity: 'warning' });
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical': return { bg: 'rgba(239, 68, 68, 0.12)', border: 'rgba(239, 68, 68, 0.3)', color: '#f87171', icon: '🚨', badge: 'rgba(239, 68, 68, 0.2)', badgeBorder: 'rgba(239, 68, 68, 0.4)' };
      case 'warning': return { bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.25)', color: '#fbbf24', icon: '⚠️', badge: 'rgba(245, 158, 11, 0.2)', badgeBorder: 'rgba(245, 158, 11, 0.4)' };
      case 'success': return { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.25)', color: '#34d399', icon: '✅', badge: 'rgba(16, 185, 129, 0.2)', badgeBorder: 'rgba(16, 185, 129, 0.4)' };
      default: return { bg: 'rgba(99, 102, 241, 0.08)', border: 'rgba(99, 102, 241, 0.25)', color: '#818cf8', icon: 'ℹ️', badge: 'rgba(99, 102, 241, 0.2)', badgeBorder: 'rgba(99, 102, 241, 0.4)' };
    }
  };

  const getTypeLabel = (type) => ({ stock: '📦 Stock', expiry: '📅 Expiry', order: '🚚 Order', recall: '⚕️ Recall' }[type] || type);

  const filtered = alerts.filter(a => filter === 'all' ? true : filter === 'unread' ? !a.read : a.severity === filter);
  const unread = alerts.filter(a => !a.read).length;

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />

      <section style={{ paddingTop: '100px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px', background: 'radial-gradient(ellipse at 70% 0%, rgba(245, 158, 11, 0.15) 0%, transparent 50%), #0f0f1a' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800', fontFamily: "'Outfit', sans-serif",
                background: 'linear-gradient(135deg, #f1f1f1, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>PharmaNotify 🔔</h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontSize: '15px' }}>
                Real-time alerts for stock, expiry, and pharmacy updates
                {unread > 0 && <span style={{ marginLeft: '10px', background: '#ef4444', color: 'white', borderRadius: '50px', padding: '2px 10px', fontSize: '12px', fontWeight: '700' }}>{unread} new</span>}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {unread > 0 && (
                <button onClick={markAllRead} style={{
                  padding: '10px 18px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px', color: 'rgba(255,255,255,0.7)', fontWeight: '600', cursor: 'pointer', fontSize: '13px',
                }}>Mark all read</button>
              )}
              <button onClick={() => setShowAdd(true)} style={{
                padding: '10px 24px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '14px',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)',
              }}>+ Add Alert</button>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {[
              { label: 'Unread', value: unread, icon: '🔔', color: '#ef4444' },
              { label: 'Critical', value: alerts.filter(a => a.severity === 'critical').length, icon: '🚨', color: '#f87171' },
              { label: 'Warnings', value: alerts.filter(a => a.severity === 'warning').length, icon: '⚠️', color: '#fbbf24' },
              { label: 'All Alerts', value: alerts.length, icon: '📋', color: '#818cf8' },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '22px' }}>{s.icon}</span>
                  <span style={{ fontSize: '28px', fontWeight: '800', color: s.color, fontFamily: "'Outfit', sans-serif" }}>{s.value}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginTop: '12px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filter */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['all', 'unread', 'critical', 'warning', 'success', 'info'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '7px 14px', borderRadius: '50px', border: filter === f ? 'none' : '1px solid rgba(255,255,255,0.12)',
                background: filter === f ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                color: filter === f ? 'white' : 'rgba(255,255,255,0.5)',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer', textTransform: 'capitalize',
              }}>{f}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'rgba(255,255,255,0.4)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
              <p style={{ fontSize: '18px' }}>No alerts to show</p>
            </div>
          ) : filtered.map(alert => {
            const style = getSeverityStyle(alert.severity);
            return (
              <div key={alert.id} style={{
                background: alert.read ? 'rgba(255,255,255,0.03)' : style.bg,
                border: `1px solid ${alert.read ? 'rgba(255,255,255,0.07)' : style.border}`,
                borderRadius: '16px', padding: '20px 24px', display: 'flex', gap: '16px', alignItems: 'flex-start',
                transition: 'all 0.2s ease',
              }}>
                <div style={{ fontSize: '24px', marginTop: '2px', flexShrink: 0 }}>{style.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '6px', alignItems: 'center' }}>
                    <span style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '15px' }}>{alert.medicine}</span>
                    <span style={{ background: style.badge, border: `1px solid ${style.badgeBorder}`, color: style.color, borderRadius: '50px', padding: '1px 10px', fontSize: '11px', fontWeight: '700' }}>{alert.severity}</span>
                    <span style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', borderRadius: '50px', padding: '1px 10px', fontSize: '11px' }}>{getTypeLabel(alert.type)}</span>
                    {!alert.read && <span style={{ width: '8px', height: '8px', background: '#6366f1', borderRadius: '50%', display: 'inline-block' }} />}
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginBottom: '8px', lineHeight: '1.5' }}>{alert.message}</p>
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>{alert.time}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
                  {!alert.read && (
                    <button onClick={() => markRead(alert.id)} style={{
                      padding: '5px 12px', background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)',
                      borderRadius: '8px', color: '#818cf8', cursor: 'pointer', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap',
                    }}>Mark read</button>
                  )}
                  <button onClick={() => deleteAlert(alert.id)} style={{
                    padding: '5px 12px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)',
                    borderRadius: '8px', color: '#f87171', cursor: 'pointer', fontSize: '12px', fontWeight: '600',
                  }}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add Alert Modal */}
      {showAdd && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '24px',
        }}>
          <div style={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '36px', width: '100%', maxWidth: '460px' }}>
            <h2 style={{ color: '#f1f1f1', fontSize: '22px', fontWeight: '700', marginBottom: '28px' }}>🔔 Create Alert</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '13px', fontWeight: '500', marginBottom: '6px' }}>Medicine Name</label>
                <input value={form.medicine} onChange={e => setForm({ ...form, medicine: e.target.value })} className="pill-input" placeholder="e.g. Paracetamol 500mg" />
              </div>
              <div>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '13px', fontWeight: '500', marginBottom: '6px' }}>Alert Message</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="pill-input" placeholder="Describe the alert..." rows={3} style={{ resize: 'vertical', fontFamily: 'inherit' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '13px', fontWeight: '500', marginBottom: '6px' }}>Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="pill-input" style={{ cursor: 'pointer' }}>
                    {['stock', 'expiry', 'order', 'recall'].map(t => <option key={t} value={t} style={{ background: '#1a1a2e' }}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '13px', fontWeight: '500', marginBottom: '6px' }}>Severity</label>
                  <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })} className="pill-input" style={{ cursor: 'pointer' }}>
                    {['info', 'warning', 'critical', 'success'].map(s => <option key={s} value={s} style={{ background: '#1a1a2e' }}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
              <button onClick={() => setShowAdd(false)} style={{
                flex: 1, padding: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', cursor: 'pointer',
              }}>Cancel</button>
              <button onClick={handleAdd} style={{
                flex: 2, padding: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '15px',
              }}>Create Alert</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmaNotify;
