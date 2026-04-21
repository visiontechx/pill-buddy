import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Auth state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pillbuddy_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('pillbuddy_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('pillbuddy_orders');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Notifications/alerts
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('pillbuddy_notifications');
      return saved ? JSON.parse(saved) : [
        { id: 1, type: 'warning', title: 'Low Stock Alert', msg: 'Paracetamol 500mg is running low (15 units left)', time: '2 hours ago', read: false },
        { id: 2, type: 'info', title: 'Order Delivered', msg: 'Your order #PB-1234 has been delivered successfully', time: '5 hours ago', read: false },
        { id: 3, type: 'success', title: 'New Medicine Added', msg: 'Vitamin D3 1000IU is now available in MedDelivery', time: '1 day ago', read: true },
      ];
    } catch { return []; }
  });

  // Toast
  const [toast, setToast] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    if (user) localStorage.setItem('pillbuddy_user', JSON.stringify(user));
    else localStorage.removeItem('pillbuddy_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('pillbuddy_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('pillbuddy_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('pillbuddy_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Auth functions
  const signup = (data) => {
    const users = JSON.parse(localStorage.getItem('pillbuddy_users') || '[]');
    const exists = users.find(u => u.email === data.email);
    if (exists) return { success: false, error: 'Email already registered' };
    
    const newUser = { ...data, id: Date.now(), createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('pillbuddy_users', JSON.stringify(users));
    setUser(newUser);
    showToast('Account created successfully! Welcome to PillBuddy 🎉', 'success');
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('pillbuddy_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'Invalid email or password' };
    setUser(found);
    showToast(`Welcome back, ${found.name}! 👋`, 'success');
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out successfully', 'success');
  };

  // Cart functions
  const addToCart = (medicine, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === medicine.id);
      if (existing) {
        return prev.map(item =>
          item.id === medicine.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...medicine, quantity: qty }];
    });
    showToast(`${medicine.name} added to cart 🛒`, 'success');
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const getCartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  // Order functions
  const placeOrder = (address) => {
    const order = {
      id: `PB-${Date.now()}`,
      items: [...cart],
      total: getCartTotal(),
      address,
      status: 'Confirmed',
      placedAt: new Date().toISOString(),
      userId: user?.id,
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    showToast('Order placed successfully! 🎉', 'success');
    return order;
  };

  // Toast functions
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  };

  // Notification functions
  const markNotifRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };
  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      user, signup, login, logout,
      cart, addToCart, removeFromCart, updateQty, clearCart, getCartTotal, getCartCount,
      orders, placeOrder,
      notifications, markNotifRead, markAllRead, unreadCount,
      toast, showToast,
    }}>
      {children}
      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}>
          {toast.msg}
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
export default AppContext;
