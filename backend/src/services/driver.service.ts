import { db } from "../db";
import { drivers, buses, liveLocations, routes, routeStops } from "../db/schema";
import { eq } from "drizzle-orm";
import { demoService } from "./demo.service";

export const driverService = {
  async getDashboard(driverId: number) {
    // Handle test driver (ID 888) - assign a mock bus
    if (driverId === 888) {
      // Get or create demo bus
      const demoBus = await demoService.getDemoBus();
      
      let currentRoute = null;
      if (demoBus?.routeId) {
        const [route] = await db.select().from(routes).where(eq(routes.id, demoBus.routeId));
        currentRoute = route || null;
      }

      return {
        driver: {
          id: 888,
          name: "Test Driver",
          email: "driver@srm.edu.in",
          phone: "9876543211",
          role: "driver",
        },
        assignedBus: demoBus,
        currentRoute,
        tripStatus: demoBus?.status === "on_trip" ? "on_trip" : "idle",
        passengers: 0,
      };
    }

    const [driver] = await db.select().from(drivers).where(eq(drivers.id, driverId));
    if (!driver) throw new Error("Driver not found");

    // Get assigned bus (auto-created when trip is created)
    const assignedBuses = await db.select().from(buses).where(eq(buses.driverId, driverId));
    let assignedBus = assignedBuses[0] || null;

    // If no bus exists, create one for this driver (auto-assignment)
    if (!assignedBus) {
      const busResult = await db.insert(buses).values({
        busNumber: `AUTO-${driverId}-${Date.now()}`,
        busName: `Driver ${driverId} Bus`,
        capacity: 40,
        driverId: driverId,
        status: "active",
      });
      
      const [newBus] = await db.select().from(buses).where(eq(buses.id, busResult[0].insertId));
      assignedBus = newBus;
    }

    let currentRoute = null;
    if (assignedBus?.routeId) {
      const [route] = await db.select().from(routes).where(eq(routes.id, assignedBus.routeId));
      currentRoute = route || null;
    }

    const tripStatus = assignedBus?.status === "on_trip" ? "on_trip" : "idle";

    return {
      driver: {
        id: driver.id,
        name: driver.name,
        email: driver.email,
        phone: driver.phone,
        role: "driver",
      },
      assignedBus,
      currentRoute,
      tripStatus,
      passengers: 0,
      autoAssigned: !assignedBuses[0], // Indicate if bus was auto-created
    };
  },

  async startTrip(driverId: number, busId: number) {
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
    if (!bus) throw new Error("Bus not found");
    if (!bus.routeId) throw new Error("Bus has no route assigned");

    // Update bus status
    await db.update(buses).set({ status: "on_trip" }).where(eq(buses.id, busId));

    // Get route stops
    const stops = await db.select().from(routes).where(eq(routes.id, bus.routeId));
    
    // Initialize location at first stop if route exists
    if (stops.length > 0) {
      const routeStops = await db.query.routeStops.findMany({
        where: (routeStops, { eq }) => eq(routeStops.routeId, bus.routeId!),
        orderBy: (routeStops, { asc }) => [asc(routeStops.stopOrder)],
      });

      if (routeStops.length > 0) {
        const firstStop = routeStops[0];
        const secondStop = routeStops[1] || null;

        // Create or update live location
        const existing = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
        
        if (existing.length > 0) {
          await db.update(liveLocations).set({
            lat: String(firstStop.lat),
            lng: String(firstStop.lng),
            speed: "0",
            currentStop: firstStop.stopName,
            nextStop: secondStop?.stopName || null,
            updatedAt: new Date(),
          }).where(eq(liveLocations.busId, busId));
        } else {
          await db.insert(liveLocations).values({
            busId,
            lat: String(firstStop.lat),
            lng: String(firstStop.lng),
            speed: "0",
            currentStop: firstStop.stopName,
            nextStop: secondStop?.stopName || null,
            updatedAt: new Date(),
          });
        }
      }
    }

    return { success: true, message: "Trip started" };
  },

  async updateLocation(busId: number, data: { lat: number; lng: number; speed?: number; currentStop?: string; nextStop?: string }) {
    const existing = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));

    if (existing.length > 0) {
      await db.update(liveLocations).set({
        lat: String(data.lat),
        lng: String(data.lng),
        speed: String(data.speed ?? 0),
        currentStop: data.currentStop ?? null,
        nextStop: data.nextStop ?? null,
        updatedAt: new Date(),
      }).where(eq(liveLocations.busId, busId));
    } else {
      await db.insert(liveLocations).values({
        busId,
        lat: String(data.lat),
        lng: String(data.lng),
        speed: String(data.speed ?? 0),
        currentStop: data.currentStop ?? null,
        nextStop: data.nextStop ?? null,
        updatedAt: new Date(),
      });
    }

    return { success: true };
  },

  async markNextStop(busId: number) {
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
    if (!bus || !bus.routeId) throw new Error("Bus or route not found");

    const [location] = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
    if (!location) throw new Error("No live location found");

    // Get all stops for the route
    const stops = await db.query.routeStops.findMany({
      where: (routeStops, { eq }) => eq(routeStops.routeId, bus.routeId!),
      orderBy: (routeStops, { asc }) => [asc(routeStops.stopOrder)],
    });

    // Find current stop index
    const currentIndex = stops.findIndex(s => s.stopName === location.currentStop);
    
    if (currentIndex >= 0 && currentIndex < stops.length - 1) {
      const nextStop = stops[currentIndex + 1];
      const afterNext = stops[currentIndex + 2] || null;

      // Update location to next stop
      await db.update(liveLocations).set({
        lat: String(nextStop.lat),
        lng: String(nextStop.lng),
        currentStop: nextStop.stopName,
        nextStop: afterNext?.stopName || null,
        updatedAt: new Date(),
      }).where(eq(liveLocations.busId, busId));

      return { 
        success: true, 
        currentStop: nextStop.stopName,
        nextStop: afterNext?.stopName || null,
        isLastStop: currentIndex + 1 === stops.length - 1
      };
    }

    return { success: true, message: "Already at last stop" };
  },

  async endTrip(busId: number) {
    await db.update(buses).set({ status: "active" }).where(eq(buses.id, busId));

    try {
      await db.delete(liveLocations).where(eq(liveLocations.busId, busId));
    } catch {
      // Location may not exist
    }

    return { success: true, message: "Trip ended" };
  },
};