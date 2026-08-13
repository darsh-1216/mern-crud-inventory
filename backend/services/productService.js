const Product = require('../models/Product');
const { ensureAdminExists } = require('./authService');
const mongoose = require('mongoose');

const checkDbConnection = () => {
  if (mongoose.connection.readyState !== 1) {
    const error = new Error('Database connection is not active. Please ensure MongoDB is running.');
    error.statusCode = 503;
    throw error;
  }
};

const getAllProducts = async () => {
  checkDbConnection();
  return await Product.find().sort({ createdAt: -1 });
};

const getProductById = async (id) => {
  checkDbConnection();
  const product = await Product.findById(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  return product;
};

const createProduct = async ({ name, price, description, category, stock, image }) => {
  checkDbConnection();
  if (!name || price === undefined || price < 0) {
    const error = new Error('Product name and valid non-negative price are required');
    error.statusCode = 400;
    throw error;
  }

  if (stock !== undefined && stock < 0) {
    const error = new Error('Stock quantity cannot be negative');
    error.statusCode = 400;
    throw error;
  }

  const product = new Product({
    name,
    price: Number(price),
    description: description || '',
    category: category || 'General',
    stock: stock !== undefined ? Number(stock) : 10,
    image: image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  });

  return await product.save();
};

const updateProduct = async (id, { name, price, description, category, stock, image }) => {
  checkDbConnection();
  if (price !== undefined && price < 0) {
    const error = new Error('Price cannot be negative');
    error.statusCode = 400;
    throw error;
  }

  if (stock !== undefined && stock < 0) {
    const error = new Error('Stock cannot be negative');
    error.statusCode = 400;
    throw error;
  }

  const updateFields = {};
  if (name !== undefined) updateFields.name = name;
  if (price !== undefined) updateFields.price = Number(price);
  if (description !== undefined) updateFields.description = description;
  if (category !== undefined) updateFields.category = category;
  if (stock !== undefined) updateFields.stock = Number(stock);
  if (image !== undefined) updateFields.image = image;

  const product = await Product.findByIdAndUpdate(id, updateFields, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  return product;
};

const deleteProduct = async (id) => {
  checkDbConnection();
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  return { message: 'Product deleted successfully' };
};

const restockProduct = async (id, amount) => {
  checkDbConnection();
  const numAmount = Number(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    const error = new Error('Restock amount must be a positive number');
    error.statusCode = 400;
    throw error;
  }

  const product = await Product.findById(id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  product.stock += numAmount;
  return await product.save();
};

const seedProducts = async () => {
  checkDbConnection();

  // Ensure default admin user exists
  await ensureAdminExists();

  // Clear existing products
  await Product.deleteMany({});

  const sampleProducts = [
    {
      name: 'iPhone 15 Pro',
      price: 999,
      description: 'Sleek titanium design, Action button, and A17 Pro chip with Pro camera system.',
      category: 'Electronics',
      stock: 15,
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'MacBook Pro 16" M3 Max',
      price: 2499,
      description: 'Liquid Retina XDR display, 36GB unified memory, and extreme performance.',
      category: 'Electronics',
      stock: 8,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Sony WH-1000XM5 Headphones',
      price: 399,
      description: 'Industry-leading noise canceling with dual processors and 8 microphones.',
      category: 'Audio',
      stock: 12,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Keychron Q1 Mechanical Keyboard',
      price: 169,
      description: 'Full aluminum CNC body, hot-swappable switches, and QMK/VIA software support.',
      category: 'Accessories',
      stock: 25,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'UltraWide Gaming Monitor 34"',
      price: 699,
      description: '144Hz 1ms Curved QHD Display with HDR400 and AMD FreeSync Premium.',
      category: 'Electronics',
      stock: 5,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Ergonomic Desk Chair',
      price: 249,
      description: 'High-back mesh chair with adjustable lumbar support and 3D armrests.',
      category: 'Furniture',
      stock: 0,
      image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Logitech MX Master 3S Mouse',
      price: 99,
      description: 'Quiet clicks, 8K DPI track-anywhere sensor, and MagSpeed electromagnetic scrolling.',
      category: 'Accessories',
      stock: 30,
      image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Bose QuietComfort Earbuds II',
      price: 279,
      description: 'CustomTune technology offers personalized noise cancellation and sound.',
      category: 'Audio',
      stock: 18,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Modern Minimalist Standing Desk',
      price: 499,
      description: 'Dual-motor electric height adjustable desk with memory presets.',
      category: 'Furniture',
      stock: 7,
      image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Apple iPad Pro 12.9" M2',
      price: 1099,
      description: 'Mini-LED Liquid Retina XDR display, Apple Pencil hover feature, and ProMotion.',
      category: 'Electronics',
      stock: 10,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Anker 737 Power Bank 24,000mAh',
      price: 149,
      description: '140W fast charging power bank with smart digital display.',
      category: 'Accessories',
      stock: 40,
      image: 'https://images.unsplash.com/photo-1609592424009-2811b3381a4c?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Samsung Odyssey G9 49"',
      price: 1299,
      description: 'Dual QHD 1000R curved gaming monitor with 240Hz refresh rate.',
      category: 'Electronics',
      stock: 4,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Studio Monitor Speakers Pair',
      price: 349,
      description: 'Active 2-way 5" studio monitors for precise audio mixing and music production.',
      category: 'Audio',
      stock: 9,
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Aluminum Laptop Stand',
      price: 39,
      description: 'Ergonomic foldable aluminum riser compatible with all laptops 10-17".',
      category: 'Accessories',
      stock: 50,
      image: 'https://images.unsplash.com/photo-1616440342232-017fb7c4283a?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Leather Executive Office Chair',
      price: 329,
      description: 'Top-grain genuine leather executive swivel chair with padded armrests.',
      category: 'Furniture',
      stock: 6,
      image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Smart Fitness Watch Series 9',
      price: 199,
      description: 'GPS, Heart rate monitoring, Sleep tracking, and 50m water resistance.',
      category: 'Electronics',
      stock: 22,
      image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'USB-C 10-in-1 Hub Docking Station',
      price: 89,
      description: 'Dual HDMI 4K, 100W Power Delivery, Ethernet, SD/TF card readers.',
      category: 'Accessories',
      stock: 14,
      image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Wireless Charging Station 3-in-1',
      price: 59,
      description: 'Fast wireless charger stand for phone, smartwatch, and wireless earbuds.',
      category: 'Accessories',
      stock: 35,
      image: 'https://images.unsplash.com/photo-1622445268465-843d61463a73?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Cardioid USB Condenser Microphone',
      price: 129,
      description: 'Studio-grade USB mic with touch-mute sensor and gain control dial.',
      category: 'Audio',
      stock: 16,
      image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Solid Wood 5-Tier Bookshelf',
      price: 189,
      description: 'Industrial rustic solid wood ladder shelf unit for office and home decor.',
      category: 'Furniture',
      stock: 0,
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Ultra HD 4K Webcam',
      price: 119,
      description: 'Autofocus 4K webcam with dual noise-reducing microphones and privacy shutter.',
      category: 'Electronics',
      stock: 20,
      image: 'https://images.unsplash.com/photo-1585856539203-1c796d4ab36d?w=600&auto=format&fit=crop&q=80',
    },
    {
      name: 'Waterproof Portable Bluetooth Speaker',
      price: 79,
      description: 'IPX7 waterproof wireless speaker with 20-hour playtime and deep bass.',
      category: 'Audio',
      stock: 28,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80',
    }
  ];

  return await Product.insertMany(sampleProducts);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  restockProduct,
  seedProducts,
};
