import { createClient } from "redis";

const client = createClient({ url: 'redis://localhost:6379' });

client.on('error', (err) => console.error('Redis Client Error', err));

async function initiateRedis() {
  await client.connect();
  console.log('Redis connected successfully');
}

export { client, initiateRedis };


