/**
 * Main Application Component
 * Sets up routing with react-router-dom and links the Navbar and Home page.
 * Manages the lowStockCount state at the top level to share it with the Navbar.
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  // State to track count of products that are running low on stock
  const [lowStockCount, setLowStockCount] = useState(0);

  return (
    <Router>
      {/* Navbar receives lowStockCount as a prop to display the alert badge */}
      <Navbar lowStockCount={lowStockCount} />
      
      {/* Main app container */}
      <main className="app-container">
        <Routes>
          {/* Home page receives the state updater to recalculate low stock items on change */}
          <Route path="/" element={<Home setLowStockCount={setLowStockCount} />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
