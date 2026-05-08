const express = require('express');
const router = express.Router();
const { searchAmazon } = require('../services/amazonService');
const { searchFlipkart } = require('../services/flipkartService');
const { matchProducts } = require('../services/matchingEngine');
const { getCache, setCache } = require('../utils/cache');
const { savePriceSnapshot } = require('../services/priceHistory');

// @route   GET /api/search
// @desc    Search products on Amazon and Flipkart
router.get('/', async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Search query is required' });
  }

  try {
    // Check Cache
    const cacheKey = `search:${q}`;
    const cachedData = await getCache(cacheKey);
    if (cachedData) {
      return res.json({ ...cachedData, cached: true });
    }

    // Run searches simultaneously
    const [amazonResults, flipkartResults] = await Promise.all([
      searchAmazon(q),
      searchFlipkart(q)
    ]);

    // Use matching engine to find pairs
    const matchedPairs = matchProducts(amazonResults, flipkartResults);

    const result = {
      matches: matchedPairs,
      unmatchedAmazon: amazonResults.filter(a => !matchedPairs.some(p => p.amazon.asin === a.asin)),
      unmatchedFlipkart: flipkartResults.filter(f => !matchedPairs.some(p => p.flipkart.id === f.id)),
      disclaimer: 'Data may be delayed up to 2 hours'
    };

    // Save to Cache
    await setCache(cacheKey, result);

    // Save Price History asynchronously
    amazonResults.forEach(p => savePriceSnapshot(p, 'amazon'));
    flipkartResults.forEach(p => savePriceSnapshot(p, 'flipkart'));

    res.json(result);
  } catch (error) {
    console.error('Search Error:', error.message);
    res.status(500).json({ error: 'An error occurred while fetching results' });
  }
});

module.exports = router;
