const express = require('express');
const router = express.Router();
const { getPriceHistory } = require('../services/priceHistory');
const { getAmazonReviews } = require('../services/amazonService');
const { summarizeReviews } = require('../services/reviewSummariser');

// @route   GET /api/product/:id/history
// @desc    Get price history for a product
router.get('/:id/history', async (req, res) => {
  const { id } = req.params;
  const { platform } = req.query;

  if (!platform) {
    return res.status(400).json({ error: 'Platform is required' });
  }

  try {
    const history = await getPriceHistory(id, platform);
    res.json(history);
  } catch (error) {
    console.error('History Fetch Error:', error.message);
    res.status(500).json({ error: 'An error occurred while fetching price history' });
  }
});

// @route   GET /api/product/:id/reviews/summary
// @desc    Get AI summarized reviews for a product
router.get('/:id/reviews/summary', async (req, res) => {
  const { id } = req.params;
  const { platform } = req.query;

  if (platform !== 'amazon') {
    return res.status(400).json({ error: 'Review summary is currently only supported for Amazon products.' });
  }

  try {
    const reviews = await getAmazonReviews(id);
    const summary = await summarizeReviews(reviews);
    
    if (!summary) {
      return res.status(404).json({ error: 'Could not generate review summary' });
    }
    
    res.json(summary);
  } catch (error) {
    console.error('Review Summary Error:', error.message);
    res.status(500).json({ error: 'An error occurred while summarizing reviews' });
  }
});

module.exports = router;
