const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const {
  validateCreateOrder,
  validateStatusUpdate,
  validateOrderId,
} = require('../middlewares/validateOrder.js');

router.get('/', orderController.listOrders);
router.post('/create', validateCreateOrder, orderController.createOrder);
router.get('/:id', validateOrderId, orderController.getOrderById);
router.patch('/:id/status', validateOrderId, validateStatusUpdate, orderController.updateOrderStatus);
router.patch('/:id/cancel', orderController.cancelOrder);

module.exports = router;