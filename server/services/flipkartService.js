const axios = require('axios');

const searchFlipkart = async (query) => {
  const config = {
    headers: {
      'Fk-Affiliate-Id': process.env.FLIPKART_AFFILIATE_ID,
      'Fk-Affiliate-Token': process.env.FLIPKART_AFFILIATE_TOKEN
    }
  };

  try {
    // Note: The Flipkart Affiliate API URL for search can vary depending on their latest documentation.
    // This follows the structure provided in the prompt.
    const url = `https://affiliate-api.flipkart.net/affiliate/search/json?query=${encodeURIComponent(query)}&resultCount=10`;
    const response = await axios.get(url, config);
    
    // Mapping structure depends on actual API response, which often comes as { products: [...] }
    return response.data.products || [];
  } catch (error) {
    console.error('Flipkart Search Error:', error.message);
    // If API fails (e.g. not approved yet), we could implement a fallback scraper or mock data
    return [];
  }
};

module.exports = {
  searchFlipkart
};
