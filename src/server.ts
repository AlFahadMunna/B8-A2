import app from "./app";
import config from "./config";
import { initDB } from "./config/initDb";

const startServer = async () => {
  try {
    initDB();
    app.listen(config.port, () => {
      console.log(`Server is listening on port: ${config.port}`);
    });
  } catch (error) {
    console.error("Failed to connect server", error);
  }
};

startServer();
