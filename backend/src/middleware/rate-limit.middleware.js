const { rateLimit } = require("express-rate-limit");

const options = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, try again later." },
};

const apiLimiter = rateLimit({ ...options, limit: 1000 });

const authLimiter = rateLimit({
  ...options,
  limit: 10,
  skipSuccessfulRequests: true,
});

module.exports = { apiLimiter, authLimiter };
