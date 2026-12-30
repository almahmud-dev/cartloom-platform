const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const { nodeEnv } = require("./config/env");
const corsOptions = require("./config/cors");
const { apiLimiter } = require("./middleware/rate-limit.middleware");
const notFound = require("./middleware/not-found.middleware");
const errorHandler = require("./middleware/error.middleware");
const routes = require("./routes");

const app = express();
const isProduction = nodeEnv === "production";

// hosting e reverse proxy thakle real IP pawar jonno
if (isProduction) app.set("trust proxy", 1);

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan(isProduction ? "combined" : "dev"));
app.use("/api", apiLimiter);
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

app.use("/api/v1", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
