const { ZodError } = require("zod");
const { nodeEnv } = require("../config/env");

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof ZodError) {
    return res
      .status(400)
      .json({ success: false, message: err.issues[0].message });
  }

  // duplicate email
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "Already exists" });
  }

  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);

  res.status(status).json({
    success: false,
    message: status >= 500 ? "Internal server error" : err.message,
    stack: nodeEnv === "development" ? err.stack : undefined,
  });
};

module.exports = errorHandler;
