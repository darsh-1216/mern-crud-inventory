const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Customer routes
router.post('/', protect, orderController.createOrder);
router.get('/my-orders', protect, orderController.getMyOrders);
router.get('/:id', protect, orderController.getOrderById);

// Admin routes
router.get('/', protect, authorize('admin'), orderController.getAllOrders);
router.patch('/:id/status', protect, authorize('admin'), orderController.updateOrderStatus);

module.exports = router;
