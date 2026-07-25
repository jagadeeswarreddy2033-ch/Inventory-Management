/**
 * ProductList Component
 * Displays a table of all products with search functionality.
 * Features:
 * - Local search filtering by product name.
 * - Alerts/labels when quantity drops below 5 (Low Stock).
 * - Action buttons to trigger parent edit and delete events.
 */

import React, { useState } from 'react';

function ProductList({ products, onEdit, onDelete }) {
  // Local state to store search text
  const [searchTerm, setSearchTerm] = useState('');

  // Dynamically filter products list based on the search query
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card list-card">
      <div className="list-header">
        <h2 className="card-title">📦 Inventory Status</h2>
        
        {/* Search Box - matches products by name */}
        <div className="search-box">
          
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="btn-clear-search"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Product Table */}
      <div className="table-responsive">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">📂</span>
            <p>No products found. {searchTerm ? 'Try a different search term.' : 'Start by adding a product!'}</p>
          </div>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Status</th>
                <th className="actions-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                // Check if stock quantity is low (less than 5)
                const isLowStock = product.quantity < 5;

                return (
                  <tr key={product._id} className={isLowStock ? 'row-low-stock' : ''}>
                    <td className="product-name-cell">
                      <strong>{product.name}</strong>
                    </td>
                    <td>
                      <span className="category-tag">{product.category}</span>
                    </td>
                    <td className="price-cell">
                      ${Number(product.price).toFixed(2)}
                    </td>
                    <td className="quantity-cell">
                      {product.quantity}
                    </td>
                    <td>
                      {isLowStock ? (
                        <span className="stock-status low">
                          ⚠️ Low Stock ({product.quantity})
                        </span>
                      ) : (
                        <span className="stock-status ok">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="actions-cell">
                      <button
                        onClick={() => onEdit(product)}
                        className="btn-action btn-edit"
                        title="Edit product details"
                      >
                         Edit
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
                            onDelete(product._id);
                          }
                        }}
                        className="btn-action btn-delete"
                        title="Delete product"
                      >
                         Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      
      {/* Footer statistics showing summary */}
      <div className="list-footer">
        <p>Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> total products</p>
      </div>
    </div>
  );
}

export default ProductList;
