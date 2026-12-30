const { clientUrl, adminUrl } = require("./env");

module.exports = {
  origin: [clientUrl, adminUrl],
  credentials: true,
};
