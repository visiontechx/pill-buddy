import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQty, getCartTotal, clearCart, placeOrder, user } = useApp();
  const [step, setStep] = useState('cart'); // cart | address | success
  const [address, setAddress] = useState({ name: '', phone: '', address: '', city: '', pincode: '' });
  const [lastOrder, setLastOrder] = useState(null);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
        <Navbar />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '20px' }}>
          <div style={{ fontSize: '64px' }}>🔐</div>
          <h2 style={{ color: '#f1f1f1', fontSize: '24px', fontWeight: '700' }}>Login to view your cart</h2>
          <Link to="/login" style={{
            textDecoration: 'none', padding: '12px 32px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '15px',
          }}>Sign In</Link>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
        <Navbar />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '100px 24px 60px', textAlign: 'center' }}>
          <div style={{ fontSize: '80px', marginBottom: '24px', animation: 'bounce 0.6s ease' }}>🎉</div>
          <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#f1f1f1', fontFamily: "'Outfit', sans-serif", marginBottom: '12px' }}>Order Placed!</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontSize: '16px' }}>Your order has been confirmed successfully.</p>
          <div style={{
            background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)',
            borderRadius: '12px', padding: '16px 24px', marginBottom: '32px', marginTop: '16px',
          }}>
            <span style={{ color: '#818cf8', fontWeight: '700', fontSize: '18px' }}>Order ID: {lastOrder?.id}</span>
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={() => navigate('/dashboard')} style={{
              padding: '12px 28px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '15px',
            }}>View Orders</button>
            <button onClick={() => navigate('/meddelivery')} style={{
              padding: '12px 28px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '12px', color: '#f1f1f1', fontWeight: '600', cursor: 'pointer', fontSize: '15px',
            }}>Continue Shopping</button>
          </div>
          <style>{`@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      <Navbar />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 24px 80px' }}>
        <h1 style={{
          fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: '800', fontFamily: "'Outfit', sans-serif",
          background: 'linear-gradient(135deg, #f1f1f1, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: '32px',
        }}>
          {step === 'cart' ? '🛒 Your Cart' : '📍 Delivery Address'}
        </h1>

        {step === 'cart' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '32px', alignItems: 'start' }} className="cart-grid">
            {/* Cart Items */}
            <div>
              {cart.length === 0 ? (
                <div style={{
                  textAlign: 'center', padding: '80px', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px',
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', marginBottom: '24px' }}>Your cart is empty</p>
                  <Link to="/meddelivery" style={{
                    textDecoration: 'none', padding: '12px 28px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '15px',
                  }}>Browse Medicines</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
                      borderRadius: '16px', padding: '20px', display: 'flex', gap: '16px', alignItems: 'center',
                    }}>
                      <div style={{
                        width: '60px', height: '60px', background: 'rgba(99, 102, 241, 0.12)',
                        borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '30px', flexShrink: 0,
                      }}>{item.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '16px', marginBottom: '4px' }}>{item.name}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>{item.category}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', overflow: 'hidden' }}>
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.06)', border: 'none', color: '#f1f1f1', fontSize: '16px', cursor: 'pointer' }}>−</button>
                          <span style={{ width: '28px', textAlign: 'center', color: '#f1f1f1', fontWeight: '600', fontSize: '14px' }}>{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.06)', border: 'none', color: '#f1f1f1', fontSize: '16px', cursor: 'pointer' }}>+</button>
                        </div>
                        <span style={{ color: '#818cf8', fontWeight: '800', fontSize: '18px', minWidth: '60px', textAlign: 'right' }}>₹{item.price * item.quantity}</span>
                        <button onClick={() => removeFromCart(item.id)} style={{
                          background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', color: '#f87171', fontSize: '13px',
                        }}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            {cart.length > 0 && (
              <div style={{ width: '300px' }} className="cart-summary">
                <div style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
                  borderRadius: '20px', padding: '28px', position: 'sticky', top: '90px',
                }}>
                  <h2 style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '20px', marginBottom: '24px' }}>Order Summary</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
                      <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                      <span>₹{getCartTotal()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
                      <span>Delivery Fee</span>
                      <span style={{ color: '#10b981', fontWeight: '600' }}>Free</span>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#f1f1f1', fontWeight: '700', fontSize: '16px' }}>Total</span>
                      <span style={{ color: '#818cf8', fontWeight: '800', fontSize: '22px' }}>₹{getCartTotal()}</span>
                    </div>
                  </div>
                  <button onClick={() => setStep('address')} style={{
                    width: '100%', padding: '14px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '16px',
                    cursor: 'pointer', boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)', marginBottom: '12px',
                  }}>Proceed to Checkout →</button>
                  <button onClick={clearCart} style={{
                    width: '100%', padding: '10px', background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px',
                    color: 'rgba(255,255,255,0.4)', fontWeight: '600', fontSize: '13px', cursor: 'pointer',
                  }}>Clear Cart</button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'address' && (
          <div style={{ maxWidth: '560px', margin: '0 auto' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '24px', padding: '36px',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {[
                  { name: 'name', label: 'Full Name', placeholder: 'Receiver\'s full name', type: 'text' },
                  { name: 'phone', label: 'Phone Number', placeholder: '+91 XXXXX XXXXX', type: 'tel' },
                  { name: 'address', label: 'Full Address', placeholder: 'House/Flat No., Street, Area', type: 'text' },
                  { name: 'city', label: 'City', placeholder: 'City name', type: 'text' },
                  { name: 'pincode', label: 'Pincode', placeholder: '6-digit pincode', type: 'text' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>{f.label}</label>
                    <input
                      type={f.type}
                      value={address[f.name]}
                      onChange={e => setAddress({ ...address, [f.name]: e.target.value })}
                      className="pill-input"
                      placeholder={f.placeholder}
                      required
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#818cf8', fontWeight: '800', fontSize: '20px' }}>Total: ₹{getCartTotal()}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button onClick={() => setStep('cart')} style={{
                  flex: 1, padding: '13px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', cursor: 'pointer',
                }}>← Back</button>
                <button
                  onClick={() => {
                    if (!address.name || !address.phone || !address.address || !address.city || !address.pincode) return;
                    const order = placeOrder(address);
                    setLastOrder(order);
                    setStep('success');
                  }}
                  style={{
                    flex: 2, padding: '13px', background: 'linear-gradient(135deg, #059669, #10b981)',
                    border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '16px',
                    cursor: 'pointer', boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                  }}
                >✅ Place Order</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .cart-grid { grid-template-columns: 1fr !important; }
          .cart-summary { width: 100% !important; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
