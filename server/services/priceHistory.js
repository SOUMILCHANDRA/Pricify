const PriceHistory = require('../models/PriceHistory');

/**
 * Saves a price snapshot for a product.
 */
const savePriceSnapshot = async (product, platform) => {
  try {
    const asin_or_id = platform === 'amazon' ? product.asin : product.id;
    const price = product.price?.value || product.price;
    const mrp = product.mrp;

    await PriceHistory.create({
      asin_or_id,
      platform,
      price,
      mrp,
      productName: product.title,
      imageUrl: product.image || product.thumbnail
    });
  } catch (error) {
    console.error('Save Price Snapshot Error:', error.message);
  }
};

/**
 * Retrieves price history for a specific product.
 */
const getPriceHistory = async (asin_or_id, platform, days = 90) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return await PriceHistory.find({
      asin_or_id,
      platform,
      timestamp: { $gte: startDate }
    }).sort({ timestamp: 1 });
  } catch (error) {
    console.error('Get Price History Error:', error.message);
    return [];
  }
};

module.exports = {
  savePriceSnapshot,
  getPriceHistory
};
