  import "dotenv/config";
  import express from "express";
  import cors from "cors";
  import path from "path";
  import helmet from "helmet";
  import { connectDB } from "./config/db.js";
  import { connectRedis } from "./config/redis.js";

  import authRoutes from "./routes/auth.routes.js";
  import adminRoutes from "./routes/admin.routes.js";
  import tradeRoutes from "./routes/trade.routes.js";

  import { errorHandler } from "./middlewares/error.middleware.js";

  const app = express();
  app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);
  const PORT = Number(process.env.PORT) || 3000;
  const allowedOrigins = (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        return callback(null, false);
      },
    }),
  );
  app.use(express.json({ limit: "100kb" }));

  app.use(express.static(path.join(process.cwd(), "public")));

  app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
    next();
  });

  app.use("/auth", authRoutes);
  app.use("/admin", adminRoutes);
  app.use("/", tradeRoutes);

  app.use(errorHandler);

  const startServer = async (): Promise<void> => {
    try {
      await connectDB();
      await connectRedis();

      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    } catch (error) {
      console.error("Application startup failed:", error);
      process.exit(1);
    }
  };

  void startServer();