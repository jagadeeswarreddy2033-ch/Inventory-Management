/**
 * Navbar Component
 * Renders the top navigation header of the application.
 * Displays a live warning badge if products are low on stock (< 5 units).
 */

import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ lowStockCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          {/* Unicode box/inventory icon for aesthetics */}
          <span className="navbar-icon">📦</span>
          <span className="navbar-title">StockFlow</span>
        </Link>
        <span className="navbar-subtitle">Inventory Management</span>
      </div>
      
      <div className="navbar-links">
        <Link to="/" className="nav-link active">Dashboard</Link>
        
        {/* Dynamic Low Stock Warning Badge */}
        {lowStockCount > 0 && (
          <div className="low-stock-badge animate-pulse">
            ⚠️ {lowStockCount} Low Stock Item{lowStockCount > 1 ? 's' : ''}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
