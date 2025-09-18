const Queue = require('bull');
const redisConfig = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379
};
const queue = new Queue('deliver-queue', { redis: redisConfig });
module.exports = queue;
