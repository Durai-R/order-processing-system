const { ORDER_STATUS } = require('../utils/constants');

const validateCreateOrder = (req, res, next) => {
  const { customerName, items } = req.body;

  if (!customerName || typeof customerName !== 'string') {
    return res.status(400).json({ success: false, error: 'Invalid customerName' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, error: 'Items must be a non-empty array' });
  }

  for (const item of items) {
    if (
      !item.productName ||
      typeof item.productName !== 'string' ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0 ||
      typeof item.price !== 'number' ||
      item.price <= 0
    ) {
      return res.status(400).json({ success: false, error: 'Invalid item data' });
    }
  }

  next();
};

const validateStatusUpdate = (req, res, next) => {
  const { status } = req.body;

  if (!Object.values(ORDER_STATUS).includes(status)) {
    return res.status(400).json({ success: false, error: 'Invalid status value' });
  }

  next();
};

const validateOrderId = (req, res, next) => {
  if (!req.params.id || typeof req.params.id !== 'string') {
    return res.status(400).json({ success: false, error: 'Invalid order ID' });
  }
  next();
};

module.exports = {
  validateCreateOrder,
  validateStatusUpdate,
  validateOrderId
};