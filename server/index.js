const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { connectRedis } = require('./utils/cache');
const { startAlertWorker } = require('./services/alertWorker');

// Load environment variables
dotenv.config();

// Connect to Redis
connectRedis();

// Start Background Jobs
startAlertWorker();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // Max 10 searches per minute per IP
  message: { error: 'Too many requests, please try again after a minute.' }
});

// Apply rate limit to search routes
app.use('/api/search', limiter);

// Routes
app.use('/api/search', require('./routes/search'));
app.use('/api/product', require('./routes/product'));
app.use('/api/alerts', require('./routes/alerts'));

app.get('/api/ping', (req, res) => {
  res.json({ status: 'ok', message: 'Pricify Backend is live!' });
});

// Database Connection
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Rate limit set to 10 requests/min per IP`);
});
