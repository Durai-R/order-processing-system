const cron = require('node-cron');
const orderRepository = require('../repositories/orderRepository');
const logger = require('../utils/logger');
const { ORDER_STATUS } = require('../utils/constants');

let isRunning = false;

const processPendingOrders = async () => {
  if (isRunning) {
    logger.warn('Order status job is already running. Skipping this cycle.');
    return;
  }

  isRunning = true;

  try {
    const result = await orderRepository.bulkUpdateStatus(
      ORDER_STATUS.PENDING,
      ORDER_STATUS.PROCESSING
    );

    logger.info(
      `Order status job completed. Updated ${result.modifiedCount} orders.`
    );
  } catch (error) {
    logger.error('Order status job failed', error);
  } finally {
    isRunning = false;
  }
};

const startOrderStatusJob = () => {
  cron.schedule('*/5 * * * *', async () => {
    logger.info('Executing order status cron job');
    await processPendingOrders();
  });

  logger.info('Order status cron job scheduled (runs every 5 minutes)');
};

module.exports = { startOrderStatusJob };