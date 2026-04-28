import { Hono } from "hono";
import { demoService } from "../services/demo.service";
import { success, error } from "../utils/response";

const demoRoutes = new Hono();

// Create demo data and start trip
demoRoutes.post("/start-demo-trip", async (c) => {
  try {
    // Create demo data if not exists
    const demo = await demoService.createDemoData();
    
    if (!demo.bus) {
      return error(c, "Failed to create demo bus", 500);
    }

    // Start the trip
    const result = await demoService.startDemoTrip(demo.bus.id);
    
    return success(c, {
      ...result,
      bus: demo.bus,
      route: demo.route,
    }, "Demo trip started successfully");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

// Get demo bus info
demoRoutes.get("/demo-bus", async (c) => {
  try {
    const demo = await demoService.createDemoData();
    return success(c, demo);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

export { demoRoutes };
