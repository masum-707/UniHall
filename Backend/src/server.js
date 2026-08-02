require("dotenv").config();

const createApp = require("./app");
const { testConnection, isDbConfigured, allowStartWithoutDb } = require("../config/db");
const {
  startAllocationExpiryScheduler,
} = require("./services/allocationExpiryService");
const { startFormExpiryScheduler } = require("./services/formExpiryService");

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

async function start() {
  let dbReady = false;

  try {
    if (isDbConfigured()) {
      await testConnection();
      dbReady = true;
      console.log("MySQL connection established");
    } else {
      const message =
        "MySQL is not configured (missing DB_HOST/DB_USER/DB_NAME).";
      if (allowStartWithoutDb()) {
        console.warn(message, "Starting API without database.");
      } else {
        console.error(message);
        process.exit(1);
      }
    }
  } catch (err) {
    if (allowStartWithoutDb()) {
      console.warn(
        "Unable to connect to MySQL:",
        err.message,
        "Starting API without database."
      );
    } else {
      console.error("Unable to connect to MySQL:", err.message);
      process.exit(1);
    }
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
    if (dbReady) {
      startAllocationExpiryScheduler();
      startFormExpiryScheduler();
    } else {
      console.warn(
        "DB schedulers are disabled because the database is unavailable."
      );
    }
  });
}

start();

process.on("unhandledRejection", (err) => {
  console.error("Unhandled promise rejection:", err);
  process.exit(1);
});
