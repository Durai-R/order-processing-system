const Order = require('../models/order');

const createOrder = async (orderData) => {
  const order = new Order(orderData);
  return await order.save();
};

const getOrderById = async (orderId) => {
  return await Order.findOne({ orderId });
};

const listOrders = async (filter = {}, page = 1, limit = 10) => {
  const query = filter.status ? { status: filter.status } : {};
  const orders = await Order.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });
  const total = await Order.countDocuments(query);
  return { orders, total };
};

const updateOrderStatus = async (orderId, status) => {
  return await Order.findOneAndUpdate(
    { orderId },
    { status, updatedAt: new Date() },
    { new: true }
  );
};

const bulkUpdateStatus = async (fromStatus, toStatus) => {
  return await Order.updateMany(
    { status: fromStatus },
    { status: toStatus, updatedAt: new Date() }
  );
};

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrderStatus,
  bulkUpdateStatus,
};
