const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema({
  asin_or_id: {
    type: String,
    required: true,
    index: true
  },
  platform: {
    type: String,
    required: true,
    enum: ['amazon', 'flipkart']
  },
  price: {
    type: Number,
    required: true
  },
  mrp: {
    type: Number
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  productName: {
    type: String
  },
  imageUrl: {
    type: String
  }
});

// Compound index for efficient searching of historical data per product
priceHistorySchema.index({ asin_or_id: 1, platform: 1, timestamp: -1 });

module.exports = mongoose.model('PriceHistory', priceHistorySchema);
