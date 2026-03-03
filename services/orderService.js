const { v4: uuidv4 } = require('uuid');
const orderRepository = require('../repositories/orderRepository');
const { ORDER_STATUS, STATUS_TRANSITIONS } = require('../utils/constants');

const calculateTotalAmount = (items) => {
  return items.reduce((sum, item) => sum + item.quantity * item.price, 0);
};

const createOrder = async (data) => {
  const { customerName, items } = data;
  if (!customerName || !Array.isArray(items) || items.length === 0) {
    throw { status: 400, message: 'Invalid order data' };
  }
  for (const item of items) {
    if (!item.productName || typeof item.quantity !== 'number' || typeof item.price !== 'number') {
      throw { status: 400, message: 'Invalid item data' };
    }
  }
  const totalAmount = calculateTotalAmount(items);
  const orderId = uuidv4();
  const order = await orderRepository.createOrder({
    orderId,
    customerName,
    items,
    totalAmount,
    status: ORDER_STATUS.PENDING,
  });
  return order;
};

const getOrderById = async (orderId) => {
  const order = await orderRepository.getOrderById(orderId);
  if (!order) throw { status: 404, message: 'Order not found' };
  return order;
};

const listOrders = async (status, page = 1, limit = 10) => {
  const filter = {};
  if (status) filter.status = status;
  return await orderRepository.listOrders(filter, page, limit);
};

const updateOrderStatus = async (orderId, newStatus) => {
  const order = await orderRepository.getOrderById(orderId);
  if (!order) throw { status: 404, message: 'Order not found' };
  const currentStatus = order.status;
  if (!STATUS_TRANSITIONS[currentStatus] || !STATUS_TRANSITIONS[currentStatus].includes(newStatus)) {
    throw { status: 400, message: `Invalid status transition from ${currentStatus} to ${newStatus}` };
  }
  return await orderRepository.updateOrderStatus(orderId, newStatus);
};

const cancelOrder = async (orderId) => {
  const order = await orderRepository.getOrderById(orderId);
  if (!order) throw { status: 404, message: 'Order not found' };
  if (order.status !== ORDER_STATUS.PENDING) {
    throw { status: 400, message: 'Only PENDING orders can be cancelled' };
  }
  return await orderRepository.updateOrderStatus(orderId, ORDER_STATUS.CANCELLED);
};

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrderStatus,
  cancelOrder,
};
