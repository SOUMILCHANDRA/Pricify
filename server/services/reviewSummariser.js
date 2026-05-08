const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Summarizes product reviews into pros and cons using OpenAI.
 */
const summarizeReviews = async (reviews) => {
  if (!reviews || reviews.length === 0) return null;

  // Extract text from reviews (taking top 100, truncating each for token safety)
  const reviewText = reviews.slice(0, 100).map(r => {
    const text = r.body || r.text || "";
    return text.length > 150 ? text.substring(0, 150) + "..." : text;
  }).join('\n---\n');

  const prompt = `
    Analyze the following ${reviews.length > 100 ? '100' : reviews.length} product reviews and provide a summary:
    1. A list of exactly 3 key positives (pros).
    2. A list of exactly 3 key negatives (cons).
    3. An overall sentiment (Positive, Mixed, or Negative).
    
    Format the response as a JSON object:
    {
      "pros": ["pros1", "pros2", "pros3"],
      "cons": ["cons1", "cons2", "cons3"],
      "sentiment": "Positive" | "Mixed" | "Negative"
    }

    Reviews:
    ${reviewText}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Review Summarization Error:', error.message);
    return null;
  }
};

module.exports = {
  summarizeReviews
};
