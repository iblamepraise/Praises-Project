const express = require('express');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, orderController.createOrder);
router.get('/', authMiddleware, orderController.getOrders);
router.get('/:id', authMiddleware, orderController.getOrder);
router.put('/:id/status', authMiddleware, orderController.updateOrderStatus);
router.post('/payment/stripe', authMiddleware, orderController.processStripePayment);
router.delete('/:id', authMiddleware, orderController.cancelOrder);

module.exports = router;
