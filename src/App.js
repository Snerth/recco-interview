import React from 'react';
import { Routes, Route, NavLink  } from 'react-router-dom';
import Discovery from './pages/Discovery';
import Inventory from './pages/Inventory';
import Settings from './pages/Settings';
import './App.css';

export default function App() {
  return (
    <div className='app-container'>
      <nav className='app-nav'>
        <img src='./assets/recco.js' alt='Recco.js Logo' className='app-logo' />
        <NavLink className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')} to="/">DISCOVERY</NavLink >
        <NavLink className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')} to="/inventory">INVENTORY</NavLink >
        <NavLink className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')} to="/settings">SETTINGS</NavLink >
      </nav>

      <Routes>
        <Route path="/" element={<Discovery />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </div>
  );
}
