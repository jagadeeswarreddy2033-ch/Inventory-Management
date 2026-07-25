/**
 * Main Backend Server
 * Initializes Express, connects to MongoDB, sets up middleware,
 * and mounts CRUD routes.
 */

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Loads variables from .env file

// Initialize Express app
const app = express();

// Define Port (default to 5000 if not in .env)
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(cors()); // Allow cross-origin requests (so frontend React app can communicate with backend)
app.use(express.json()); // Allow express to parse incoming JSON request bodies

// Mount Product routes on '/products' path
const productRoutes = require('./routes/productRoutes');
app.use('/products', productRoutes);

// Root route for simple server check
app.get('/', (req, res) => {
  res.send('Inventory Management System Backend is running.');
});

// Connect to MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/inventory_db';

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log('Successfully connected to MongoDB database');
    // Start listening for client requests only after database connection is successful
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`API URL: http://localhost:${PORT}/products`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1); // Stop server execution if database connection fails
  });
