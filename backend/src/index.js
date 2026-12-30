const { port } = require("./config/env");

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = require("./app");
const connectDB = require("./config/database");

const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, (error) => {
      if (error) throw error;
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
