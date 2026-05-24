import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { errorHandler } from "./common/middleware/errorHandler.js";
import { config } from "./common/utils/config.js";
import { authRouter } from "./modules/auth/authRoutes.js";
import { permissionRouter } from "./modules/auth/permissionRoutes.js";
import { roleRouter } from "./modules/auth/roleRoutes.js";
import { userRouter } from "./modules/auth/userRoutes.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: config.frontendOrigin,
      credentials: true
    })
  );
  app.use(express.json());
  app.use(cookieParser());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "autonexus-backend" });
  });

  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/roles", roleRouter);
  app.use("/permissions", permissionRouter);
  app.use(errorHandler);

  return app;
}
