import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const medicines = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Pain Relief', stock: 50, price: 50, emoji: '💊', rating: 4.8, reviews: 1240 },
  { id: 2, name: 'Ibuprofen 200mg', category: 'Pain Relief', stock: 30, price: 60, emoji: '🔴', rating: 4.6, reviews: 890 },
  { id: 3, name: 'Vitamin C 500mg', category: 'Vitamins', stock: 100, price: 80, emoji: '🟡', rating: 4.9, reviews: 2100 },
  { id: 4, name: 'Amoxicillin 250mg', category: 'Antibiotics', stock: 20, price: 120, emoji: '🟢', rating: 4.7, reviews: 560 },
  { id: 5, name: 'Cetirizine 10mg', category: 'Allergy', stock: 60, price: 45, emoji: '🔵', rating: 4.5, reviews: 780 },
  { id: 6, name: 'Omeprazole 20mg', category: 'Digestive', stock: 40, price: 90, emoji: '🟣', rating: 4.7, reviews: 430 },
  { id: 7, name: 'Vitamin D3 1000IU', category: 'Vitamins', stock: 80, price: 150, emoji: '☀️', rating: 4.9, reviews: 1500 },
  { id: 8, name: 'Metformin 500mg', category: 'Diabetes', stock: 35, price: 70, emoji: '💉', rating: 4.6, reviews: 320 },
];

const categories = ['All', 'Pain Relief', 'Vitamins', 'Antibiotics', 'Allergy', 'Digestive', 'Diabetes'];

const MedDelivery = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');
  const [quantities, setQuantities] = useState({});
  const { addToCart, getCartCount, user } = useApp();
  const navigate = useNavigate();

  const filtered = medicines.filter(m => {
    const matchCat = selectedCat === 'All' || m.category === selectedCat;
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const getQty = (id) => quantities[id] || 1;
  const setQty = (id, val) => setQuantities(prev => ({ ...prev, [id]: Math.max(1, val) }));

  const handleAdd = (medicine) => {
    if (!user) { navigate('/login'); return; }
    addToCart(medicine, getQty(medicine.id));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />

      {/* Header */}
      <section style={{
        paddingTop: '100px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px',
        background: 'radial-gradient(ellipse at 30% 0%, rgba(99, 102, 241, 0.2) 0%, transparent 50%), #0f0f1a',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: '800', fontFamily: "'Outfit', sans-serif",
                background: 'linear-gradient(135deg, #f1f1f1, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>MedDelivery 🚚</h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', fontSize: '15px' }}>
                Order medicines and get them delivered to your door
              </p>
            </div>
            <button
              onClick={() => navigate('/cart')}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none', borderRadius: '14px', padding: '12px 24px',
                color: 'white', fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)',
              }}
            >
              🛒 Cart ({getCartCount()})
            </button>
          </div>

          {/* Search + Filter */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1', minWidth: '240px' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔍</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pill-input"
                placeholder="Search medicines..."
                style={{ paddingLeft: '44px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setSelectedCat(cat)} style={{
                  padding: '8px 16px', borderRadius: '50px', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                  border: selectedCat === cat ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  background: selectedCat === cat ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                  color: selectedCat === cat ? 'white' : 'rgba(255,255,255,0.6)',
                  transition: 'all 0.2s ease',
                }}>{cat}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Medicine Grid */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'rgba(255,255,255,0.4)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <p style={{ fontSize: '18px' }}>No medicines found for "{search}"</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
              {filtered.map(med => (
                <div key={med.id} className="med-card">
                  {/* Badge */}
                  {med.stock < 25 && (
                    <div style={{
                      position: 'absolute', top: '16px', right: '16px',
                      background: med.stock < 10 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      border: `1px solid ${med.stock < 10 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
                      borderRadius: '50px', padding: '3px 10px', fontSize: '11px', fontWeight: '700',
                      color: med.stock < 10 ? '#f87171' : '#fbbf24',
                    }}>{med.stock < 10 ? '⚠️ Low Stock' : '📦 Limited'}</div>
                  )}

                  {/* Icon */}
                  <div style={{
                    width: '80px', height: '80px', background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '40px', margin: '0 auto 20px',
                  }}>{med.emoji}</div>

                  {/* Category */}
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                    <span style={{
                      background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.2)',
                      borderRadius: '50px', padding: '3px 12px', fontSize: '11px', color: '#818cf8', fontWeight: '600',
                    }}>{med.category}</span>
                  </div>

                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#f1f1f1', textAlign: 'center', marginBottom: '8px' }}>{med.name}</h3>

                  {/* Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '16px' }}>
                    <span style={{ color: '#f59e0b', fontSize: '14px' }}>⭐ {med.rating}</span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>({med.reviews.toLocaleString()} reviews)</span>
                  </div>

                  {/* Price & Stock */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <span style={{ fontSize: '24px', fontWeight: '800', color: '#818cf8' }}>₹{med.price}</span>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{med.stock} in stock</span>
                  </div>

                  {/* Quantity + Add */}
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', overflow: 'hidden' }}>
                      <button onClick={() => setQty(med.id, getQty(med.id) - 1)} style={{
                        width: '36px', height: '36px', background: 'rgba(255,255,255,0.06)',
                        border: 'none', color: '#f1f1f1', fontSize: '18px', cursor: 'pointer',
                      }}>−</button>
                      <span style={{ width: '32px', textAlign: 'center', color: '#f1f1f1', fontWeight: '600', fontSize: '14px' }}>{getQty(med.id)}</span>
                      <button onClick={() => setQty(med.id, getQty(med.id) + 1)} style={{
                        width: '36px', height: '36px', background: 'rgba(255,255,255,0.06)',
                        border: 'none', color: '#f1f1f1', fontSize: '18px', cursor: 'pointer',
                      }}>+</button>
                    </div>
                    <button
                      onClick={() => handleAdd(med)}
                      style={{
                        flex: 1, padding: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        border: 'none', borderRadius: '10px', color: 'white', fontSize: '14px', fontWeight: '700',
                        cursor: 'pointer', transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 8px 20px rgba(99, 102, 241, 0.4)'; }}
                      onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MedDelivery;
