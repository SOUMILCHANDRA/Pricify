const levenshtein = require('levenshtein-edit-distance');

/**
 * Normalizes a string by converting to lowercase, removing punctuation, 
 * and expanding common abbreviations.
 */
const normalize = (str) => {
  if (!str) return '';
  return str.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\b128gb\b/g, '128 gb')
    .replace(/\b256gb\b/g, '256 gb')
    .replace(/\b512gb\b/g, '512 gb')
    .replace(/\b1tb\b/g, '1 tb')
    .replace(/\bram\b/g, ' ram ')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Extracts potential brand and model numbers using regex patterns.
 */
const extractFeatures = (title) => {
  const brandKeywords = ['apple', 'samsung', 'sony', 'oneplus', 'google', 'xiaomi', 'dell', 'hp', 'asus', 'boat', 'noise'];
  const brand = brandKeywords.find(b => title.toLowerCase().includes(b)) || '';
  
  // Model number regex (common patterns like S24, iPhone 15, WH-1000XM5)
  const modelRegex = /([a-zA-Z]{1,3}\d{1,4}[a-zA-Z]{0,2}|[a-zA-Z]+\s\d{1,2}[a-zA-Z]*)/gi;
  const models = title.match(modelRegex) || [];
  
  return { brand, models: models.map(m => m.toLowerCase()) };
};

/**
 * Computes a matching confidence score between two product objects.
 */
const computeSimilarity = (prodA, prodB) => {
  const titleA = normalize(prodA.title);
  const titleB = normalize(prodB.title);
  
  // Base similarity using Levenshtein distance on cleaned titles
  const maxLen = Math.max(titleA.length, titleB.length);
  const distance = levenshtein(titleA, titleB);
  let score = ((maxLen - distance) / maxLen) * 100;

  const featA = extractFeatures(prodA.title);
  const featB = extractFeatures(prodB.title);

  // Boost for exact brand match
  if (featA.brand && featB.brand && featA.brand === featB.brand) {
    score += 20;
  }

  // Boost for model number match
  const hasModelMatch = featA.models.some(mA => featB.models.includes(mA));
  if (hasModelMatch) {
    score += 30;
  }

  // Cap score at 100
  score = Math.min(score, 100);

  let status = 'different product';
  if (score >= 85) status = 'confirmed match';
  else if (score >= 60) status = 'possible match';

  return { score: Math.round(score), status };
};

/**
 * Matches a list of products from platform A with platform B.
 */
const matchProducts = (listA, listB) => {
  const matchedPairs = [];
  const usedB = new Set();

  listA.forEach(itemA => {
    let bestMatch = null;
    let bestScore = -1;

    listB.forEach((itemB, indexB) => {
      if (usedB.has(indexB)) return;

      const { score, status } = computeSimilarity(itemA, itemB);
      if (score > bestScore && status !== 'different product') {
        bestScore = score;
        bestMatch = { item: itemB, score, status, index: indexB };
      }
    });

    if (bestMatch) {
      matchedPairs.push({
        amazon: itemA,
        flipkart: bestMatch.item,
        confidence: bestMatch.score,
        matchStatus: bestMatch.status
      });
      usedB.add(bestMatch.index);
    }
  });

  return matchedPairs;
};

module.exports = {
  computeSimilarity,
  matchProducts
};
