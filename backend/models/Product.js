/**
 * Product Model
 * Defines the MongoDB schema for a Product.
 * Included fields: name, category, price, quantity.
 */

const mongoose = require('mongoose');

// Define the Schema for Product
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true, // Removes extra spaces from beginning/end
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'], // Ensures price is non-negative
    },
    quantity: {
      type: Number,
      required: [true, 'Product quantity is required'],
      min: [0, 'Quantity cannot be negative'], // Ensures quantity is non-negative
    },
  },
  {
    // Automatically creates 'createdAt' and 'updatedAt' timestamps
    timestamps: true,
  }
);

// Create the Product Model based on the Schema
// MongoDB will automatically create a collection named 'products' (plural)
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
