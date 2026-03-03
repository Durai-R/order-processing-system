const app = require('./app');
const { connectDB } = require('./config/database');
const logger = require('./utils/logger');
const { startOrderStatusJob } = require('./jobs/orderStatusJob');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });

    startOrderStatusJob();

    // Graceful shutdown
    process.on('SIGINT', () => {
      logger.info('Shutting down server...');
      server.close(() => {
        logger.info('Server closed');
        process.exit(0);
      });
    });

  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();