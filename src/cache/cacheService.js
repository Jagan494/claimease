
import { client } from "./redisConnection.js";
// await initiateRedis()
const cacheService = {
    async get(key) {
        try {
            return await client.get(key);
        } catch (error) {
            console.error(`Redis GET error for key ${key}:`, error);
            return null;
        }
    },
    async set(key, value, ttlSeconds = 0) {
        try {
            if (ttlSeconds > 0) {
                await client.set(key, value, { EX: ttlSeconds });
            } else {
                await client.set(key, value);
            }
        } catch (error) {
            console.error(`Redis SET error for key ${key}:`, error);
        }
    },

  async del(key) {
    try {
      await client.del(key);
    } catch (error) {
      console.error(`Redis DEL error for key ${key}:`, error);
    }
  }
};


export default cacheService;