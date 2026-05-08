const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

// @route   POST /api/alerts
// @desc    Create a new price alert
router.post('/', async (req, res) => {
  const { email, asin_or_id, productName, platform, targetPrice, currentPrice } = req.body;

  if (!email || !asin_or_id || !targetPrice) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const alert = await Alert.create({
      email,
      asin_or_id,
      productName,
      platform,
      targetPrice,
      currentPrice
    });
    res.status(201).json(alert);
  } catch (error) {
    console.error('Alert Creation Error:', error.message);
    res.status(500).json({ error: 'An error occurred while creating the alert' });
  }
});

module.exports = router;
