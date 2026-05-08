const { createClient } = require('redis');

let client;

const connectRedis = async () => {
  if (!process.env.REDIS_URL) return null;
  
  try {
    client = createClient({ url: process.env.REDIS_URL });
    client.on('error', (err) => console.error('Redis Client Error', err));
    await client.connect();
    console.log('✅ Connected to Redis');
    return client;
  } catch (error) {
    console.error('❌ Redis Connection Error:', error.message);
    return null;
  }
};

const getCache = async (key) => {
  if (!client) return null;
  try {
    const data = await client.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    return null;
  }
};

const setCache = async (key, value, expirySeconds = 7200) => {
  if (!client) return;
  try {
    await client.set(key, JSON.stringify(value), {
      EX: expirySeconds
    });
  } catch (error) {
    console.error('Redis Set Cache Error:', error.message);
  }
};

module.exports = {
  connectRedis,
  getCache,
  setCache
};
