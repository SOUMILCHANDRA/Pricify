const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    index: true
  },
  asin_or_id: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    required: true,
    enum: ['amazon', 'flipkart']
  },
  targetPrice: {
    type: Number,
    required: true
  },
  currentPrice: {
    type: Number
  },
  triggered: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Alert', alertSchema);
