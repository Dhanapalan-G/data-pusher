const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 1000,
  max: 5,
  keyGenerator: (req) => {
    return req.header('CL-X-TOKEN') || req.ip;
  },
  handler: (req, res) => {
    res.status(429).json({ success: false, message: 'Too many requests' });
  }
});
module.exports = limiter;
