const Order = require('../models/Order');
const Product = require('../models/Product');
const mongoose = require('mongoose');

const checkDbConnection = () => {
  if (mongoose.connection.readyState !== 1) {
    const error = new Error('Database connection is not active. Please ensure MongoDB is running.');
    error.statusCode = 503;
    throw error;
  }
};

const createOrder = async (userId, items) => {
  checkDbConnection();

  if (!items || !Array.isArray(items) || items.length === 0) {
    const error = new Error('Cart is empty. Please add items before checkout');
    error.statusCode = 400;
    throw error;
  }

  let totalAmount = 0;
  const orderItems = [];
  const productsToUpdate = [];

  // Phase 1: Verification & Server-Side Calculation
  for (const item of items) {
    const { productId, quantity } = item;
    const numQty = Number(quantity);

    if (!productId || isNaN(numQty) || numQty <= 0) {
      const error = new Error('Invalid product ID or quantity in cart');
      error.statusCode = 400;
      throw error;
    }

    const product = await Product.findById(productId);
    if (!product) {
      const error = new Error(`Product not found (ID: ${productId})`);
      error.statusCode = 404;
      throw error;
    }

    if (product.stock < numQty) {
      const error = new Error(
        `Insufficient stock for "${product.name}". Available: ${product.stock}, Requested: ${numQty}`
      );
      error.statusCode = 400;
      throw error;
    }

    const itemTotal = product.price * numQty;
    totalAmount += itemTotal;

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price, // Server price snapshot
      quantity: numQty,
    });

    productsToUpdate.push({
      productDoc: product,
      quantityToDeduct: numQty,
    });
  }

  // Phase 2: Deduct Stock
  for (const update of productsToUpdate) {
    update.productDoc.stock -= update.quantityToDeduct;
    await update.productDoc.save();
  }

  // Phase 3: Create Order Record
  const order = new Order({
    user: userId,
    items: orderItems,
    totalAmount,
    status: 'pending',
  });

  return await order.save();
};

const getMyOrders = async (userId) => {
  checkDbConnection();
  return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

const getOrderById = async (orderId, userId, userRole) => {
  checkDbConnection();
  const order = await Order.findById(orderId).populate('user', 'name email');
  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  // Authorization check: Customer can only view own order
  if (userRole !== 'admin' && order.user._id.toString() !== userId.toString()) {
    const error = new Error('Not authorized to access this order');
    error.statusCode = 403;
    throw error;
  }

  return order;
};

const getAllOrders = async () => {
  checkDbConnection();
  return await Order.find()
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
};

const updateOrderStatus = async (orderId, status) => {
  checkDbConnection();
  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!status || !validStatuses.includes(status)) {
    const error = new Error(
      `Invalid status. Valid options are: ${validStatuses.join(', ')}`
    );
    error.statusCode = 400;
    throw error;
  }

  const order = await Order.findById(orderId);
  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  // Optional: If status is set to cancelled and was previously not cancelled, we can restock
  if (status === 'cancelled' && order.status !== 'cancelled') {
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }
  }

  order.status = status;
  return await order.save();
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
