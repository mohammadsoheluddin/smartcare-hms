import app from "./app";
import config from "./app/config";

const server = app.listen(config.port, () => {
  console.log(`SmartCare HMS server is running on port ${config.port}`);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection detected:", reason);
  server.close(() => {
    process.exit(1);
  });
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception detected:", error);
  process.exit(1);
});
