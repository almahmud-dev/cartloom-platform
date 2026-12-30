const { nodeEnv } = require("../config/env");

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);

  res.status(status).json({
    success: false,
    message: status >= 500 ? "Internal server error" : err.message,
    stack: nodeEnv === "development" ? err.stack : undefined,
  });
};

module.exports = errorHandler;
