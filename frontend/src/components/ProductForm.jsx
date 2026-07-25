/**
 * ProductForm Component
 * Used for both adding a new product and editing an existing one.
 * Includes local state validation (preventing empty values and negative numbers).
 */

import React, { useState, useEffect } from 'react';

function ProductForm({ onSubmit, editingProduct, onCancelEdit }) {
  // Local state for form fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  
  // Local state for validation error message
  const [validationError, setValidationError] = useState('');

  // Sync form inputs with editingProduct whenever it changes
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setPrice(editingProduct.price);
      setQuantity(editingProduct.quantity);
      setValidationError('');
    } else {
      // If we are not editing, reset/clear the fields
      resetForm();
    }
  }, [editingProduct]);

  // Reset form inputs to blank state
  const resetForm = () => {
    setName('');
    setCategory('');
    setPrice('');
    setQuantity('');
    setValidationError('');
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side validations
    if (!name.trim() || !category.trim()) {
      setValidationError('Product Name and Category are required.');
      return;
    }

    if (price === '' || quantity === '') {
      setValidationError('Price and Quantity cannot be empty.');
      return;
    }

    const priceNum = Number(price);
    const quantityNum = Number(quantity);

    if (isNaN(priceNum) || priceNum < 0) {
      setValidationError('Price must be a valid non-negative number.');
      return;
    }

    if (isNaN(quantityNum) || quantityNum < 0) {
      setValidationError('Quantity must be a valid non-negative number.');
      return;
    }

    // Prepare product payload
    const productData = {
      name: name.trim(),
      category: category.trim(),
      price: priceNum,
      quantity: Math.floor(quantityNum), // Ensures quantity is an integer
    };

    // If editing, pass the ID back along with the data
    if (editingProduct) {
      onSubmit(editingProduct._id, productData);
    } else {
      onSubmit(null, productData);
      resetForm(); // Clear inputs after adding successfully
    }
  };

  return (
    <div className="card form-card">
      <h2 className="card-title">
        {editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}
      </h2>
      
      {/* Show local form validation warnings */}
      {validationError && (
        <div className="alert alert-error">
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name</label>
          <input
            type="text"
            id="productName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Wireless Mouse"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="productCategory">Category</label>
          <input
            type="text"
            id="productCategory"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Electronics"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="productPrice">Price ($)</label>
            <input
              type="number"
              id="productPrice"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="productQuantity">Quantity</label>
            <input
              type="number"
              id="productQuantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0"
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
          
          {/* Show Cancel button only during Edit mode */}
          {editingProduct && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="btn btn-secondary"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
