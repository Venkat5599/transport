import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { authMiddleware } from "./middleware/auth";
import { rateLimiter } from "./middleware/rateLimiter";
import { authRoutes } from "./routes/auth.routes";
import { busRoutes } from "./routes/bus.routes";
import { routeRoutes } from "./routes/route.routes";
import { studentRoutes } from "./routes/student.routes";
import { driverRoutes } from "./routes/driver.routes";
import { adminRoutes } from "./routes/admin.routes";
import { feedbackRoutes } from "./routes/feedback.routes";
import simulationRoutes from "./routes/simulation.routes";
import { demoRoutes } from "./routes/demo.routes";
import { success } from "./utils/response";

const app = new Hono();

app.use("*", cors({
  origin: [process.env.FRONTEND_URL || "http://localhost:5173"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

app.use("*", logger());

app.use("/api/*", rateLimiter);

app.get("/", (c) => {
  return success(c, {
    name: "SRM Drives API",
    version: "1.0.0",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (c) => {
  return success(c, { status: "ok" });
});

app.route("/api/auth", authRoutes);
app.route("/api/buses", busRoutes);
app.route("/api/routes", routeRoutes);
app.route("/api/student", studentRoutes);
app.route("/api/driver", driverRoutes);
app.route("/api/admin", adminRoutes);
app.route("/api/feedback", feedbackRoutes);
app.route("/api/simulation", simulationRoutes);
app.route("/api/demo", demoRoutes);

app.notFound((c) => {
  return c.json({ success: false, message: "Route not found" }, 404);
});

app.onError((err, c) => {
  console.error("Server error:", err);
  return c.json({ success: false, message: "Internal server error" }, 500);
});

const port = parseInt(process.env.PORT || "3000");

console.log(`🚌 SRM Drives API starting on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};