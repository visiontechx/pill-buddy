import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const sampleMeds = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Pain Relief', currentStock: 45, minStock: 100, dailyUsage: 12, supplier: 'MedCorp Ltd', lastOrdered: '2025-04-10', emoji: '💊' },
  { id: 2, name: 'Amoxicillin 250mg', category: 'Antibiotics', currentStock: 18, minStock: 50, dailyUsage: 8, supplier: 'AntiBio Labs', lastOrdered: '2025-04-05', emoji: '🟢' },
  { id: 3, name: 'Vitamin C 500mg', category: 'Vitamins', currentStock: 320, minStock: 100, dailyUsage: 20, supplier: 'NutriPharm', lastOrdered: '2025-04-15', emoji: '🟡' },
  { id: 4, name: 'Cetirizine 10mg', category: 'Allergy', currentStock: 55, minStock: 60, dailyUsage: 6, supplier: 'AllergyCare', lastOrdered: '2025-04-12', emoji: '🔵' },
  { id: 5, name: 'Ibuprofen 200mg', category: 'Pain Relief', currentStock: 8, minStock: 40, dailyUsage: 10, supplier: 'PharmaCo', lastOrdered: '2025-04-01', emoji: '🔴' },
];

const usageLog = [
  { date: 'Apr 21', paracetamol: 15, ibuprofen: 8, vitaminC: 22 },
  { date: 'Apr 20', paracetamol: 12, ibuprofen: 10, vitaminC: 18 },
  { date: 'Apr 19', paracetamol: 18, ibuprofen: 6, vitaminC: 25 },
  { date: 'Apr 18', paracetamol: 10, ibuprofen: 12, vitaminC: 20 },
  { date: 'Apr 17', paracetamol: 14, ibuprofen: 9, vitaminC: 17 },
];

const MedManagement = () => {
  const [meds, setMeds] = useState(() => JSON.parse(localStorage.getItem('pillbuddy_medmanage') || JSON.stringify(sampleMeds)));
  const [activeTab, setActiveTab] = useState('overview');
  const [showDispense, setShowDispense] = useState(null);
  const [dispenseQty, setDispenseQty] = useState('');
  const { showToast } = useApp();

  const saveMeds = (data) => { setMeds(data); localStorage.setItem('pillbuddy_medmanage', JSON.stringify(data)); };

  const handleDispense = () => {
    const qty = parseInt(dispenseQty);
    if (!qty || qty <= 0) { showToast('Enter valid quantity', 'error'); return; }
    if (qty > showDispense.currentStock) { showToast('Not enough stock!', 'error'); return; }
    const updated = meds.map(m => m.id === showDispense.id ? { ...m, currentStock: m.currentStock - qty } : m);
    saveMeds(updated);
    showToast(`Dispensed ${qty} units of ${showDispense.name}`, 'success');
    setShowDispense(null); setDispenseQty('');
  };

  const criticalMeds = meds.filter(m => m.currentStock <= m.minStock * 0.3);
  const lowMeds = meds.filter(m => m.currentStock <= m.minStock && m.currentStock > m.minStock * 0.3);

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'dispense', label: '💊 Dispense' },
    { id: 'usage', label: '📈 Usage Log' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />

      <section style={{ paddingTop: '100px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px', background: 'radial-gradient(ellipse at 30% 0%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), #0f0f1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', marginBottom: '28px' }}>
          <h1 style={{
            fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800', fontFamily: "'Outfit', sans-serif",
            background: 'linear-gradient(135deg, #f1f1f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: '6px',
          }}>MedManagement 📊</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px' }}>Track medicine usage, dispense, and manage your formulary</p>
        </div>

        {/* Alert Banners */}
        {criticalMeds.length > 0 && (
          <div style={{ maxWidth: '1200px', margin: '0 auto 16px' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '14px', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '20px' }}>🚨</span>
              <span style={{ color: '#f87171', fontWeight: '600', fontSize: '14px' }}>
                Critical: {criticalMeds.map(m => m.name).join(', ')} are critically low!
              </span>
            </div>
          </div>
        )}
        {lowMeds.length > 0 && (
          <div style={{ maxWidth: '1200px', margin: '0 auto 16px' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '14px', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '20px' }}>⚠️</span>
              <span style={{ color: '#fbbf24', fontWeight: '600', fontSize: '14px' }}>
                Low Stock: {lowMeds.map(m => m.name).join(', ')} need reordering
              </span>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                padding: '10px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                fontSize: '14px', fontWeight: '600', transition: 'all 0.2s ease',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                color: activeTab === tab.id ? 'white' : 'rgba(255,255,255,0.6)',
              }}>{tab.label}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {activeTab === 'overview' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                {[
                  { label: 'Total Medicines', value: meds.length, icon: '💊', color: '#6366f1' },
                  { label: 'Critical Stock', value: criticalMeds.length, icon: '🚨', color: criticalMeds.length > 0 ? '#ef4444' : '#10b981' },
                  { label: 'Low Stock', value: lowMeds.length, icon: '⚠️', color: lowMeds.length > 0 ? '#f59e0b' : '#10b981' },
                  { label: 'Well Stocked', value: meds.filter(m => m.currentStock > m.minStock).length, icon: '✅', color: '#10b981' },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '24px' }}>{s.icon}</span>
                      <span style={{ fontSize: '32px', fontWeight: '800', color: s.color, fontFamily: "'Outfit', sans-serif" }}>{s.value}</span>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '16px' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {meds.map(med => {
                  const pct = Math.min(100, (med.currentStock / (med.minStock * 3)) * 100);
                  const isCritical = med.currentStock <= med.minStock * 0.3;
                  const isLow = med.currentStock <= med.minStock;
                  const daysLeft = Math.floor(med.currentStock / med.dailyUsage);
                  return (
                    <div key={med.id} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${isCritical ? 'rgba(239,68,68,0.3)' : isLow ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '20px', padding: '24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <span style={{ fontSize: '32px' }}>{med.emoji}</span>
                          <div>
                            <div style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '16px' }}>{med.name}</div>
                            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>{med.category} · {med.supplier}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ color: isCritical ? '#f87171' : isLow ? '#fbbf24' : '#34d399', fontWeight: '800', fontSize: '22px' }}>{med.currentStock}</div>
                            <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px' }}>/ {med.minStock} min</div>
                          </div>
                          <span style={{
                            background: isCritical ? 'rgba(239,68,68,0.15)' : isLow ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)',
                            border: `1px solid ${isCritical ? 'rgba(239,68,68,0.3)' : isLow ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)'}`,
                            color: isCritical ? '#f87171' : isLow ? '#fbbf24' : '#34d399',
                            borderRadius: '50px', padding: '4px 14px', fontSize: '12px', fontWeight: '700',
                          }}>{isCritical ? '🚨 Critical' : isLow ? '⚠️ Low' : '✅ Good'}</span>
                        </div>
                      </div>
                      <div className="progress-bar" style={{ marginBottom: '10px' }}>
                        <div className="progress-fill" style={{
                          width: `${pct}%`,
                          background: isCritical ? 'linear-gradient(90deg, #dc2626, #ef4444)' : isLow ? 'linear-gradient(90deg, #d97706, #f59e0b)' : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                        }} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
                        <span>~{daysLeft} days left at current usage ({med.dailyUsage}/day)</span>
                        <span>Last ordered: {med.lastOrdered}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'dispense' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
              {meds.map(med => (
                <div key={med.id} className="med-card">
                  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '40px' }}>{med.emoji}</span>
                    <h3 style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '16px', marginTop: '10px' }}>{med.name}</h3>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{med.category}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>Available</span>
                    <span style={{ color: med.currentStock <= med.minStock ? '#f87171' : '#34d399', fontWeight: '700', fontSize: '16px' }}>{med.currentStock} units</span>
                  </div>
                  <button onClick={() => { setShowDispense(med); setDispenseQty(''); }} style={{
                    width: '100%', padding: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    border: 'none', borderRadius: '10px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '14px',
                  }}>Dispense</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'usage' && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '28px' }}>
              <h2 style={{ color: '#f1f1f1', fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>📈 Daily Usage Log (Last 5 Days)</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 1fr', gap: '16px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  {['Date', 'Paracetamol', 'Ibuprofen', 'Vitamin C'].map(h => (
                    <span key={h} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {usageLog.map((log, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 1fr', gap: '16px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: '600', fontSize: '14px' }}>{log.date}</span>
                    {[{ val: log.paracetamol, color: '#818cf8' }, { val: log.ibuprofen, color: '#f87171' }, { val: log.vitaminC, color: '#fbbf24' }].map((d, j) => (
                      <div key={j}>
                        <span style={{ color: d.color, fontWeight: '700', fontSize: '15px' }}>{d.val}</span>
                        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}> units</span>
                        <div className="progress-bar" style={{ width: '80px', marginTop: '4px' }}>
                          <div style={{ height: '4px', background: d.color, borderRadius: '2px', width: `${(d.val / 30) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Dispense Modal */}
      {showDispense && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '24px',
        }}>
          <div style={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '36px', width: '100%', maxWidth: '420px' }}>
            <h2 style={{ color: '#f1f1f1', fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>Dispense Medicine</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '28px' }}>{showDispense.emoji} {showDispense.name}</p>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                Quantity to Dispense (Max: {showDispense.currentStock})
              </label>
              <input value={dispenseQty} onChange={e => setDispenseQty(e.target.value)} type="number" className="pill-input" placeholder="Enter quantity" min="1" max={showDispense.currentStock} />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setShowDispense(null)} style={{
                flex: 1, padding: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', cursor: 'pointer',
              }}>Cancel</button>
              <button onClick={handleDispense} style={{
                flex: 2, padding: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '15px',
              }}>✅ Confirm Dispense</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedManagement;
