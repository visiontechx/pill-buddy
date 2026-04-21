import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const initialInventory = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Pain Relief', stock: 500, threshold: 50, price: 45, supplier: 'MedCorp Ltd', expiry: '2026-12-31', emoji: '💊' },
  { id: 2, name: 'Ibuprofen 200mg', category: 'Pain Relief', stock: 280, threshold: 40, price: 55, supplier: 'PharmaCo', expiry: '2027-06-30', emoji: '🔴' },
  { id: 3, name: 'Vitamin C 500mg', category: 'Vitamins', stock: 850, threshold: 100, price: 70, supplier: 'NutriPharm', expiry: '2026-09-15', emoji: '🟡' },
  { id: 4, name: 'Amoxicillin 250mg', category: 'Antibiotics', stock: 45, threshold: 50, price: 110, supplier: 'AntiBio Labs', expiry: '2026-03-20', emoji: '🟢' },
  { id: 5, name: 'Cetirizine 10mg', category: 'Allergy', stock: 320, threshold: 60, price: 40, supplier: 'AllergyCare', expiry: '2027-01-10', emoji: '🔵' },
  { id: 6, name: 'Omeprazole 20mg', category: 'Digestive', stock: 180, threshold: 30, price: 85, supplier: 'GastroMed', expiry: '2026-11-25', emoji: '🟣' },
];

const MedSupply = () => {
  const [inventory, setInventory] = useState(JSON.parse(localStorage.getItem('pillbuddy_inventory') || JSON.stringify(initialInventory)));
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', stock: '', threshold: '', price: '', supplier: '', expiry: '', emoji: '💊' });
  const { showToast, user } = useApp();

  const saveInventory = (data) => {
    setInventory(data);
    localStorage.setItem('pillbuddy_inventory', JSON.stringify(data));
  };

  const handleSave = () => {
    if (!form.name || !form.stock) { showToast('Please fill required fields', 'error'); return; }
    if (editItem) {
      const updated = inventory.map(i => i.id === editItem.id ? { ...editItem, ...form, stock: +form.stock, threshold: +form.threshold, price: +form.price } : i);
      saveInventory(updated);
      showToast('Medicine updated successfully', 'success');
    } else {
      const newItem = { ...form, id: Date.now(), stock: +form.stock, threshold: +form.threshold, price: +form.price };
      saveInventory([...inventory, newItem]);
      showToast('Medicine added to inventory', 'success');
    }
    setShowAddModal(false); setEditItem(null);
    setForm({ name: '', category: '', stock: '', threshold: '', price: '', supplier: '', expiry: '', emoji: '💊' });
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setForm({ ...item, stock: String(item.stock), threshold: String(item.threshold), price: String(item.price) });
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    saveInventory(inventory.filter(i => i.id !== id));
    showToast('Medicine removed', 'success');
  };

  const filtered = inventory.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.category?.toLowerCase().includes(search.toLowerCase()));
  const lowStock = inventory.filter(i => i.stock <= i.threshold).length;
  const totalValue = inventory.reduce((s, i) => s + i.stock * i.price, 0);

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />

      {/* Header */}
      <section style={{ paddingTop: '100px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px', background: 'radial-gradient(ellipse at 60% 0%, rgba(236, 72, 153, 0.2) 0%, transparent 50%), #0f0f1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800', fontFamily: "'Outfit', sans-serif",
                background: 'linear-gradient(135deg, #f1f1f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>MedSupply 📦</h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontSize: '15px' }}>Manage your pharmacy inventory</p>
            </div>
            <button onClick={() => { setEditItem(null); setForm({ name: '', category: '', stock: '', threshold: '', price: '', supplier: '', expiry: '', emoji: '💊' }); setShowAddModal(true); }} style={{
              padding: '12px 24px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none', borderRadius: '14px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '15px',
              boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)',
            }}>+ Add Medicine</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {[
              { label: 'Total Items', value: inventory.length, icon: '📦', color: '#6366f1' },
              { label: 'Low Stock', value: lowStock, icon: '⚠️', color: lowStock > 0 ? '#ef4444' : '#10b981' },
              { label: 'Total Value', value: `₹${totalValue.toLocaleString()}`, icon: '💰', color: '#f59e0b' },
              { label: 'Categories', value: [...new Set(inventory.map(i => i.category))].length, icon: '🏷️', color: '#8b5cf6' },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '24px' }}>{s.icon}</span>
                  <span style={{ fontSize: '24px', fontWeight: '800', color: s.color, fontFamily: "'Outfit', sans-serif" }}>{s.value}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', marginTop: '12px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} className="pill-input" placeholder="Search medicines..." style={{ paddingLeft: '44px' }} />
          </div>
        </div>
      </section>

      {/* Table */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    {['Medicine', 'Category', 'Stock', 'Price', 'Supplier', 'Expiry', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '16px 20px', textAlign: 'left', color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(item => {
                    const isLow = item.stock <= item.threshold;
                    return (
                      <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '24px' }}>{item.emoji}</span>
                            <span style={{ color: '#f1f1f1', fontWeight: '600', fontSize: '14px' }}>{item.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '16px 20px', color: 'rgba(255,255,255,0.5)', fontSize: '13px', whiteSpace: 'nowrap' }}>{item.category}</td>
                        <td style={{ padding: '16px 20px' }}>
                          <span style={{ color: isLow ? '#f87171' : '#f1f1f1', fontWeight: '700', fontSize: '15px' }}>{item.stock}</span>
                          <div style={{ marginTop: '4px' }}>
                            <div className="progress-bar" style={{ width: '80px' }}>
                              <div className="progress-fill" style={{
                                width: `${Math.min(100, (item.stock / (item.threshold * 3)) * 100)}%`,
                                background: isLow ? 'linear-gradient(90deg, #dc2626, #ef4444)' : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                              }} />
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '16px 20px', color: '#818cf8', fontWeight: '700', fontSize: '15px' }}>₹{item.price}</td>
                        <td style={{ padding: '16px 20px', color: 'rgba(255,255,255,0.5)', fontSize: '13px', whiteSpace: 'nowrap' }}>{item.supplier}</td>
                        <td style={{ padding: '16px 20px', color: 'rgba(255,255,255,0.5)', fontSize: '13px', whiteSpace: 'nowrap' }}>{item.expiry}</td>
                        <td style={{ padding: '16px 20px' }}>
                          <span style={{
                            background: isLow ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                            border: `1px solid ${isLow ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                            color: isLow ? '#f87171' : '#34d399',
                            borderRadius: '50px', padding: '3px 12px', fontSize: '12px', fontWeight: '700', whiteSpace: 'nowrap',
                          }}>{isLow ? '⚠️ Low Stock' : '✅ In Stock'}</span>
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEdit(item)} style={{
                              padding: '6px 12px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)',
                              borderRadius: '8px', color: '#818cf8', cursor: 'pointer', fontSize: '12px', fontWeight: '600',
                            }}>Edit</button>
                            <button onClick={() => handleDelete(item.id)} style={{
                              padding: '6px 12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)',
                              borderRadius: '8px', color: '#f87171', cursor: 'pointer', fontSize: '12px', fontWeight: '600',
                            }}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.4)' }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>📦</div>
                  <p>No medicines found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '24px',
        }} onClick={e => { if (e.target === e.currentTarget) setShowAddModal(false); }}>
          <div style={{
            background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px',
            padding: '36px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto',
          }}>
            <h2 style={{ color: '#f1f1f1', fontSize: '22px', fontWeight: '700', marginBottom: '28px' }}>
              {editItem ? '✏️ Edit Medicine' : '➕ Add New Medicine'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { key: 'name', label: 'Medicine Name *', placeholder: 'e.g. Paracetamol 500mg', type: 'text' },
                { key: 'category', label: 'Category', placeholder: 'e.g. Pain Relief', type: 'text' },
                { key: 'stock', label: 'Stock Quantity *', placeholder: 'Number of units', type: 'number' },
                { key: 'threshold', label: 'Low Stock Threshold', placeholder: 'Alert when below this', type: 'number' },
                { key: 'price', label: 'Price (₹)', placeholder: 'Price per unit', type: 'number' },
                { key: 'supplier', label: 'Supplier Name', placeholder: 'Supplier company name', type: 'text' },
                { key: 'expiry', label: 'Expiry Date', placeholder: '', type: 'date' },
                { key: 'emoji', label: 'Icon (emoji)', placeholder: '💊', type: 'text' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '13px', fontWeight: '500', marginBottom: '6px' }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    className="pill-input"
                    placeholder={f.placeholder}
                  />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
              <button onClick={() => setShowAddModal(false)} style={{
                flex: 1, padding: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', cursor: 'pointer',
              }}>Cancel</button>
              <button onClick={handleSave} style={{
                flex: 2, padding: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '15px',
              }}>{editItem ? 'Save Changes' : 'Add Medicine'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedSupply;
