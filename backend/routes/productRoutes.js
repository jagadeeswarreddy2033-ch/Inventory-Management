/**
 * Product Routes
 * Defines CRUD Express routes for managing products.
 * Mount location in server.js: /products
 */

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// 1. GET /products - Fetch all products (optional query parameter: ?search=name)
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    // If search term is provided, filter by name (case-insensitive regex)
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Fetch products from database, sorted by latest created first
    const products = await Product.find(query).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching products', error: error.message });
  }
});

// 2. POST /products - Create a new product
router.post('/', async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;

    // Basic server-side validation
    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (price < 0 || quantity < 0) {
      return res.status(400).json({ message: 'Price and quantity must be non-negative numbers' });
    }

    // Create a new product document
    const newProduct = new Product({
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    });

    // Save product to database
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error adding product', error: error.message });
  }
});

// 3. PUT /products/:id - Edit/Update an existing product by ID
router.put('/:id', async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const { id } = req.params;

    // Validate inputs
    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({ message: 'All fields are required for update' });
    }

    if (price < 0 || quantity < 0) {
      return res.status(400).json({ message: 'Price and quantity must be non-negative numbers' });
    }

    // Find product and update it in-place
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
      },
      { new: true, runValidators: true } // new: true returns updated doc, runValidators triggers schema validations
    );

    // If product doesn't exist
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error updating product', error: error.message });
  }
});

// 4. DELETE /products/:id - Remove a product by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete product
    const deletedProduct = await Product.findByIdAndDelete(id);

    // If product doesn't exist
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

module.exports = router;
