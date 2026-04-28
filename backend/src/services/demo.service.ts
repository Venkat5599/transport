import { db } from "../db";
import { buses, routes, routeStops, liveLocations } from "../db/schema";
import { eq } from "drizzle-orm";

export const demoService = {
  async createDemoData() {
    // Check if demo route already exists
    const existingRoutes = await db.select().from(routes).limit(1);
    
    if (existingRoutes.length > 0) {
      // Return existing data
      const existingBuses = await db.select().from(buses).limit(1);
      return {
        route: existingRoutes[0],
        bus: existingBuses[0] || null,
      };
    }

    // Create demo route
    const routeResult = await db.insert(routes).values({
      routeName: "Demo Campus Route",
      startLocation: "Main Gate",
      endLocation: "Library",
      distanceKm: "5.5",
      durationMin: 20,
    });

    const routeId = routeResult[0].insertId;

    // Create demo stops
    const demoStops = [
      { stopName: "Main Gate", lat: "12.9716", lng: "77.5946", stopOrder: 1, etaMinutes: 0 },
      { stopName: "Academic Block A", lat: "12.9726", lng: "77.5956", stopOrder: 2, etaMinutes: 5 },
      { stopName: "Cafeteria", lat: "12.9736", lng: "77.5966", stopOrder: 3, etaMinutes: 10 },
      { stopName: "Hostel Block", lat: "12.9746", lng: "77.5976", stopOrder: 4, etaMinutes: 15 },
      { stopName: "Library", lat: "12.9756", lng: "77.5986", stopOrder: 5, etaMinutes: 20 },
    ];

    for (const stop of demoStops) {
      await db.insert(routeStops).values({
        routeId,
        ...stop,
      });
    }

    // Create demo bus
    const busResult = await db.insert(buses).values({
      busNumber: "DEMO-001",
      busName: "Demo Campus Express",
      capacity: 40,
      routeId,
      driverId: 888, // Test driver
      status: "active",
    });

    const busId = busResult[0].insertId;

    const [route] = await db.select().from(routes).where(eq(routes.id, routeId));
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));

    return { route, bus };
  },

  async startDemoTrip(busId: number) {
    // Get bus and route
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
    if (!bus || !bus.routeId) throw new Error("Bus or route not found");

    // Update bus status
    await db.update(buses).set({ status: "on_trip" }).where(eq(buses.id, busId));

    // Get first stop
    const stops = await db.select().from(routeStops)
      .where(eq(routeStops.routeId, bus.routeId))
      .orderBy(routeStops.stopOrder)
      .limit(2);

    if (stops.length > 0) {
      const firstStop = stops[0];
      const secondStop = stops[1] || null;

      // Initialize location
      const existing = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
      
      if (existing.length > 0) {
        await db.update(liveLocations).set({
          lat: firstStop.lat,
          lng: firstStop.lng,
          speed: "0",
          currentStop: firstStop.stopName,
          nextStop: secondStop?.stopName || null,
          updatedAt: new Date(),
        }).where(eq(liveLocations.busId, busId));
      } else {
        await db.insert(liveLocations).values({
          busId,
          lat: firstStop.lat,
          lng: firstStop.lng,
          speed: "0",
          currentStop: firstStop.stopName,
          nextStop: secondStop?.stopName || null,
          updatedAt: new Date(),
        });
      }
    }

    return { success: true, busId, message: "Demo trip started" };
  },

  async getDemoBus() {
    // Get or create demo data
    const demo = await this.createDemoData();
    return demo.bus;
  },
};
