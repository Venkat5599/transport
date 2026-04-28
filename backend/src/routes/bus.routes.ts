import { Hono } from "hono";
import { busService } from "../services/bus.service";
import { routeService } from "../services/route.service";
import { authMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";

const busRoutes = new Hono();

busRoutes.get("/", async (c) => {
  try {
    const buses = await busService.getAll();
    return success(c, buses);
  } catch (err: any) {
    return error(c, err.message);
  }
});

busRoutes.get("/search", async (c) => {
  try {
    const from = c.req.query("from") || "";
    const to = c.req.query("to") || "";
    if (!from || !to) return error(c, "From and To locations are required", 400);
    const results = await busService.search(from, to);
    return success(c, results);
  } catch (err: any) {
    return error(c, err.message);
  }
});

busRoutes.get("/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const bus = await busService.getById(id);
    return success(c, bus);
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

busRoutes.get("/:id/live", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const location = await busService.getLiveLocation(id);
    
    // Add debug logging
    console.log('Live location request for bus', id, ':', location);
    
    return success(c, location);
  } catch (err: any) {
    console.log('Live location error for bus', id, ':', err.message);
    return error(c, err.message, 404);
  }
});

export { busRoutes };