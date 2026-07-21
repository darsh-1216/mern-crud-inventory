const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_simple_task';

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from frontend build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
}

// MongoDB Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Schema and Model
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String, default: 'General' },
  inStock: { type: Boolean, default: true }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

// CRUD Endpoints

// 1. Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Create a new product
app.post('/api/products', async (req, res) => {
  try {
    const { name, price, description, category, inStock } = req.body;
    const newProduct = new Product({ name, price, description, category, inStock });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 3. Update a product
app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, price, description, category, inStock } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, description, category, inStock },
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 4. Delete a product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Seeding endpoint to easily populate database with starter data
app.post('/api/products/seed', async (req, res) => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    
    // Seed products
    const seedProducts = [
      { name: 'iPhone 15 Pro', price: 999, description: 'Sleek titanium design, Action button, and A17 Pro chip.', category: 'Electronics', inStock: true },
      { name: 'Mechanical Keyboard', price: 129, description: 'Gateron brown switches, RGB backlit, 75% compact layout.', category: 'Accessories', inStock: true },
      { name: 'Noise-Cancelling Headphones', price: 299, description: 'Over-ear active noise-cancelling wireless headphones.', category: 'Audio', inStock: true },
      { name: 'Ergonomic Desk Chair', price: 249, description: 'High-back mesh chair with adjustable lumbar support.', category: 'Furniture', inStock: false }
    ];
    
    const createdProducts = await Product.insertMany(seedProducts);
    res.status(201).json(createdProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Catch-all route to serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
