const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const orderRoutes = require('./routes/orderRoutes');
const { errorHandler } = require('./middlewares/errorHandler.js');
const logger = require('./utils/logger');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.use(helmet());

// rate limiting to prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// Pipe HTTP logs into Winston
const stream = {
  write: (message) => logger.info(message.trim()),
};

app.use(morgan('combined', { stream }));

// Health check for monitoring systems
app.get('/health', async (req, res) => {
  const dbState = mongoose.connection.readyState;

  if (dbState !== 1) {
    return res.status(500).json({
      status: 'DOWN',
      database: 'Disconnected',
    });
  }
  res.status(200).json({
    status: 'OK',
    database: 'Connected',
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});
app.use(errorHandler);

// Routess handling
app.use('/api/orders', orderRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

module.exports = app;