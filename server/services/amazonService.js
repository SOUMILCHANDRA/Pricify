const axios = require('axios');

const searchAmazon = async (query) => {
  const params = {
    api_key: process.env.RAINFOREST_API_KEY,
    type: 'search',
    amazon_domain: 'amazon.in',
    q: query
  };

  try {
    const response = await axios.get('https://api.rainforestapi.com/request', { params });
    return response.data.search_results || [];
  } catch (error) {
    console.error('Amazon Search Error:', error.message);
    return [];
  }
};

const getAmazonProductDetails = async (asin) => {
  const params = {
    api_key: process.env.RAINFOREST_API_KEY,
    type: 'product',
    amazon_domain: 'amazon.in',
    asin: asin
  };

  try {
    const response = await axios.get('https://api.rainforestapi.com/request', { params });
    return response.data.product || null;
  } catch (error) {
    console.error('Amazon Product Detail Error:', error.message);
    return null;
  }
};

const getAmazonReviews = async (asin) => {
  let allReviews = [];
  let page = 1;
  const maxPages = 10; // 10 reviews per page usually = 100 reviews

  try {
    while (page <= maxPages) {
      const params = {
        api_key: process.env.RAINFOREST_API_KEY,
        type: 'reviews',
        amazon_domain: 'amazon.in',
        asin: asin,
        page: page
      };

      const response = await axios.get('https://api.rainforestapi.com/request', { params });
      const pageReviews = response.data.reviews || [];
      
      if (pageReviews.length === 0) break;
      
      allReviews = [...allReviews, ...pageReviews];
      
      // If we have 100 or more, we can stop
      if (allReviews.length >= 100) break;
      
      page++;
    }
    return allReviews;
  } catch (error) {
    console.error('Amazon Reviews Error:', error.message);
    return allReviews; // Return what we have so far
  }
};

module.exports = {
  searchAmazon,
  getAmazonProductDetails,
  getAmazonReviews
};
