/**
 * Home Page Component
 * Serves as the central state manager for the frontend application.
 * Handles fetching, creating, updating, and deleting products using Axios.
 * Computes live dashboard metrics (Total Value, Total Quantity, Low Stock counts).
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';

// Backend API Endpoint base URL
const API_URL = 'http://localhost:5000/products';

function Home({ setLowStockCount }) {
  // State variables
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Status message states
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch products on page mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch all products from the backend API
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      const fetchedProducts = response.data;
      setProducts(fetchedProducts);

      // Count products with quantity less than 5
      const lowStockItems = fetchedProducts.filter(item => item.quantity < 5);
      // Update parent state (App -> Navbar)
      setLowStockCount(lowStockItems.length);
      
      setErrorMessage('');
    } catch (error) {
      console.error('Error fetching products:', error);
      setErrorMessage('Could not connect to the backend server. Make sure MongoDB and backend are running.');
    } finally {
      setLoading(false);
    }
  };

  // Triggered when form is submitted (handles both Add and Edit)
  const handleFormSubmit = async (id, productData) => {
    try {
      if (id) {
        // Edit mode: PUT /products/:id
        const response = await axios.put(`${API_URL}/${id}`, productData);
        setSuccessMessage(`Product "${response.data.name}" updated successfully!`);
        setEditingProduct(null); // Exit edit mode
      } else {
        // Add mode: POST /products
        const response = await axios.post(API_URL, productData);
        setSuccessMessage(`Product "${response.data.name}" added successfully!`);
      }
      
      // Refresh list
      fetchProducts();
      // Clear alert after 4 seconds
      clearMessagesWithTimeout();
    } catch (error) {
      console.error('Form submit error:', error);
      const serverMsg = error.response?.data?.message || 'Failed to save product.';
      setErrorMessage(serverMsg);
      clearMessagesWithTimeout();
    }
  };

  // Triggered when clicking Delete in ProductList
  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      setSuccessMessage(response.data.message || 'Product deleted successfully!');
      
      // If we are currently editing the deleted product, clear edit mode
      if (editingProduct && editingProduct._id === id) {
        setEditingProduct(null);
      }
      
      fetchProducts();
      clearMessagesWithTimeout();
    } catch (error) {
      console.error('Delete error:', error);
      const serverMsg = error.response?.data?.message || 'Failed to delete product.';
      setErrorMessage(serverMsg);
      clearMessagesWithTimeout();
    }
  };

  // Set the product to be edited (passed down to Form)
  const handleEditSelect = (product) => {
    setEditingProduct(product);
    // Smooth scroll to form on mobile devices when clicking edit
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Exit edit mode without saving changes
  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  // Helper utility to automatically clear banners after a delay
  const clearMessagesWithTimeout = () => {
    setTimeout(() => {
      setSuccessMessage('');
      setErrorMessage('');
    }, 4000);
  };

  // Dashboard Stats Calculations
  const totalProducts = products.length;
  
  const totalQuantity = products.reduce((acc, curr) => acc + curr.quantity, 0);
  
  const totalInventoryValue = products.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  );

  const lowStockCountLocal = products.filter(item => item.quantity < 5).length;

  return (
    <div className="dashboard">
      {/* Banner / Header */}
      <header className="dashboard-header">
        <h1>📊 Management Dashboard</h1>
        <p className="subtitle">Real-time status overview of products and stock holdings.</p>
      </header>

      {/* Success and Error Alerts */}
      {successMessage && (
        <div className="alert alert-success animate-fade-in">
          <span className="alert-icon">✅</span>
          <span className="alert-text">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-error animate-fade-in">
          <span className="alert-icon">❌</span>
          <span className="alert-text">{errorMessage}</span>
        </div>
      )}

      {/* Stats Cards Section */}
      <section className="stats-grid">
        <div className="card stats-card">
          <div className="stats-icon text-indigo">📦</div>
          <div className="stats-content">
            <h3>Total Products</h3>
            <p className="stats-number">{totalProducts}</p>
          </div>
        </div>

        <div className="card stats-card">
          <div className="stats-icon text-emerald">💵</div>
          <div className="stats-content">
            <h3>Inventory Value</h3>
            <p className="stats-number">${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>

        <div className="card stats-card">
          <div className="stats-icon text-blue">📈</div>
          <div className="stats-content">
            <h3>Total Quantity</h3>
            <p className="stats-number">{totalQuantity}</p>
          </div>
        </div>

        <div className="card stats-card highlight-warning">
          <div className="stats-icon text-amber">⚠️</div>
          <div className="stats-content">
            <h3>Low Stock Alert</h3>
            <p className="stats-number">{lowStockCountLocal}</p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form on the left, Table/List on the right */}
      <div className="main-grid">
        <section className="grid-form">
          <ProductForm
            onSubmit={handleFormSubmit}
            editingProduct={editingProduct}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        <section className="grid-list">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Fetching inventory records...</p>
            </div>
          ) : (
            <ProductList
              products={products}
              onEdit={handleEditSelect}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}

export default Home;
