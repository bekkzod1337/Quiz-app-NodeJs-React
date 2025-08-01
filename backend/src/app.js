import express from 'express';
import userRouter from './controller/user.controller.js';
import getConfig from "./common/config/config.service.js";
import { accessLogger, errorLogger } from "./common/service/logger.service.js";
import { initDatabase } from './common/database/database.service.js';
import notFoundRoutes from "./common/middleware/notFoundRoutes.js"
import expressErrorHandling from "./common/middleware/express.errorHandling.js"
import categoryRouter from './controller/category.controller.js';
import testRouter from './controller/test.controller.js';
import cors from "cors";
import { setupSwagger } from './swagger.js';

const app = express();
const PORT = getConfig("EXPRESS_PORT") || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger Middleware
app.use((req, res, next) => {
  const { url, method } = req;
  accessLogger.info({ url, method });
  next();
});

// Error Handlers
process.on("uncaughtException", (err) => {
  errorLogger.error({ type: "uncaughtException", message: err.message });
});
process.on("unhandledRejection", (err) => {
  errorLogger.error({ type: "unhandledRejection", message: err.message });
});
setupSwagger(app);
// Initialize Routes
function initRoutes() {
  app.use('/users', userRouter);
  app.use('/tests', testRouter);
  app.use('/categories', categoryRouter);
}

// Initialize App
async function init() {
  try {
    initRoutes();
    app.use(notFoundRoutes);
    app.use(expressErrorHandling);

    await initDatabase();
    app.listen(PORT, () => console.log(`Server ${PORT} ishladi`));
  } catch (err) {
    errorLogger.error({ type: "Server Initialization Error", message: err.message });
  }
}

init();
