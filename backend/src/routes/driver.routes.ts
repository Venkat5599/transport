import { Hono } from "hono";
import { driverService } from "../services/driver.service";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";
import { zValidator } from "@hono/zod-validator";
import { locationUpdateSchema } from "../validators";
import { db } from "../db";
import * as schema from "../db/schema";
import { eq } from "drizzle-orm";

const driverRoutes = new Hono();

driverRoutes.use("/*", authMiddleware);
driverRoutes.use("/*", roleMiddleware("driver"));

driverRoutes.get("/dashboard", async (c) => {
  try {
    const userId = c.get("userId");
    const dashboard = await driverService.getDashboard(userId);
    return success(c, dashboard);
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

driverRoutes.post("/start-trip", async (c) => {
  try {
    const userId = c.get("userId");
    const { busId } = await c.req.json();
    const result = await driverService.startTrip(userId, busId);
    return success(c, result, "Trip started");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/update-location", zValidator("json", locationUpdateSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    const result = await driverService.updateLocation(data.busId, {
      lat: data.lat,
      lng: data.lng,
      speed: data.speed,
    });
    return success(c, result, "Location updated");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/mark-next-stop", async (c) => {
  try {
    const { busId } = await c.req.json();
    const result = await driverService.markNextStop(busId);
    return success(c, result, "Next stop marked");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/mark-checkpoint", async (c) => {
  try {
    const userId = c.get("userId");
    const { busId, checkpointName, lat, lng, nextStopName } = await c.req.json();
    
    if (!busId || !checkpointName) {
      return error(c, "Bus ID and checkpoint name are required", 400);
    }

    // Update bus location to the checkpoint with enhanced data
    const existing = await db.select().from(schema.liveLocations).where(eq(schema.liveLocations.busId, busId));
    
    console.log('Marking checkpoint:', {
      busId,
      checkpointName,
      nextStopName,
      lat,
      lng,
      existingLocation: existing[0]
    });
    
    const updateData = {
      lat: lat ? lat.toString() : undefined,
      lng: lng ? lng.toString() : undefined,
      currentStop: checkpointName,
      nextStop: nextStopName || null, // Update next stop
      speed: "0", // Bus is stopped at checkpoint
      updatedAt: new Date(),
    };

    if (existing.length > 0) {
      await db.update(schema.liveLocations)
        .set(updateData)
        .where(eq(schema.liveLocations.busId, busId));
      console.log('Updated existing live location for bus', busId);
    } else {
      await db.insert(schema.liveLocations).values({
        busId,
        lat: lat?.toString() || "0",
        lng: lng?.toString() || "0",
        speed: "0",
        currentStop: checkpointName,
        nextStop: nextStopName || null,
        updatedAt: new Date(),
      });
      console.log('Created new live location for bus', busId);
    }
    
    // Verify the update
    const updated = await db.select().from(schema.liveLocations).where(eq(schema.liveLocations.busId, busId));
    console.log('Live location after update:', updated[0]);

    // Simulate bus starting to move after 3 seconds (for realistic effect)
    setTimeout(async () => {
      try {
        await db.update(schema.liveLocations)
          .set({ 
            speed: "25", // Resume normal speed
            updatedAt: new Date() 
          })
          .where(eq(schema.liveLocations.busId, busId));
      } catch (err) {
        console.error("Failed to update speed after checkpoint:", err);
      }
    }, 3000);

    return success(c, { 
      checkpointName,
      nextStopName,
      timestamp: new Date().toISOString(),
      coordinates: lat && lng ? { lat, lng } : null,
      message: "Checkpoint marked - bus location updated for live tracking"
    }, "Checkpoint marked successfully");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/create-and-start-trip", async (c) => {
  try {
    const userId = c.get("userId");
    const { tripName, destinations } = await c.req.json();
    
    if (!tripName || !destinations || destinations.length < 2) {
      return error(c, "Trip name and at least 2 destinations required", 400);
    }

    // Validate that all destinations have GPS coordinates
    const validDestinations = destinations.filter((d: any) => d.lat && d.lng);
    if (validDestinations.length < 2) {
      return error(c, "All destinations must have GPS coordinates", 400);
    }

    // Create route
    const routeResult = await db.insert(schema.routes).values({
      routeName: tripName,
      startLocation: validDestinations[0].name,
      endLocation: validDestinations[validDestinations.length - 1].name,
      distanceKm: "10.0", // Calculate based on coordinates if needed
      durationMin: Math.max(...validDestinations.map((d: any) => d.estimatedTime || 0)),
    });

    const routeId = routeResult[0].insertId;

    // Create route stops with real GPS coordinates
    for (const dest of validDestinations) {
      await db.insert(schema.routeStops).values({
        routeId: Number(routeId),
        stopName: dest.name,
        stopOrder: dest.order,
        lat: dest.lat.toString(),
        lng: dest.lng.toString(),
        etaMinutes: dest.estimatedTime || 0,
      });
    }

    // Auto-create and assign bus for this driver (no admin needed)
    let bus;
    const existingBuses = await db.select().from(schema.buses).where(eq(schema.buses.driverId, userId));
    
    if (existingBuses.length > 0) {
      // Update existing bus with new route
      bus = existingBuses[0];
      await db.update(schema.buses).set({ 
        routeId: Number(routeId),
        status: "on_trip" 
      }).where(eq(schema.buses.id, bus.id));
    } else {
      // Create new bus for this driver
      const busResult = await db.insert(schema.buses).values({
        busNumber: `DRV-${userId}-${Date.now()}`,
        busName: `${tripName} Express`,
        capacity: 40,
        routeId: Number(routeId),
        driverId: userId,
        status: "on_trip",
      });
      
      const [newBus] = await db.select().from(schema.buses).where(eq(schema.buses.id, busResult[0].insertId));
      bus = newBus;
    }

    // Create initial live location with real GPS coordinates
    const firstStop = validDestinations[0];
    const secondStop = validDestinations[1] || null;
    
    // Delete existing location if any
    await db.delete(schema.liveLocations).where(eq(schema.liveLocations.busId, bus.id));
    
    // Create new location
    await db.insert(schema.liveLocations).values({
      busId: bus.id,
      lat: firstStop.lat.toString(),
      lng: firstStop.lng.toString(),
      speed: "0",
      currentStop: firstStop.name,
      nextStop: secondStop?.name || null,
      updatedAt: new Date(),
    });

    return success(c, { 
      routeId: Number(routeId),
      busId: bus.id,
      tripName,
      destinations: validDestinations.length,
      coordinates: validDestinations.map((d: any) => ({ name: d.name, lat: d.lat, lng: d.lng })),
      autoAssigned: true
    }, "Trip created and started with auto-assigned bus");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/end-trip", async (c) => {
  try {
    const { busId } = await c.req.json();
    const result = await driverService.endTrip(busId);
    return success(c, result, "Trip ended");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

export { driverRoutes };