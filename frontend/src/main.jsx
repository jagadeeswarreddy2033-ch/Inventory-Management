/**
 * Main Entry Point
 * Mounts the App component to the DOM.
 * Imports the global style.css file.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './css/style.css'; // Import professional plain CSS styling

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
