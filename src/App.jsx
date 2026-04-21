import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MedDelivery from './pages/MedDelivery';
import MedSupply from './pages/MedSupply';
import MedManagement from './pages/MedManagement';
import PharmaNotify from './pages/PharmaNotify';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import UnderConstruction from './pages/UnderConstruction';

const App = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/meddelivery" element={<MedDelivery />} />
          <Route path="/medsupply" element={<MedSupply />} />
          <Route path="/medmanagement" element={<MedManagement />} />
          <Route path="/pharmanotify" element={<PharmaNotify />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/under-construction" element={<UnderConstruction />} />
          <Route path="*" element={<UnderConstruction />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;